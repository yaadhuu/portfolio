import * as THREE from "three";
import type { Tier } from "@/lib/device";

const vert = /* glsl */ `
uniform vec2 uViewport;   // css px
uniform vec4 uImg;        // cover rect of the last frame: x, y, w, h (css px)
uniform sampler2D uTex;
uniform float uProgress;  // 0 face -> scatter -> 1 lattice
uniform vec2 uMouse;      // css px, top-left origin
uniform float uMouseOn;
uniform mat3 uRot;
uniform float uSpacing;
uniform float uFaceSize;
uniform float uSiteSize;
uniform float uPx;
uniform float uCamZ;
uniform float uTime;
uniform vec3 uA;
uniform vec3 uB;

attribute vec3 aSite;
attribute vec4 aRand;
attribute float aKind;     // 1 lattice site, 0 dust
attribute float aSpecies;

varying vec3 vColor;
varying float vAlpha;

// cheap divergence-ish swirl; reads as curl noise at this scale
vec3 swirl(vec3 p, float t) {
  return vec3(
    sin(p.y * 0.011 + t) + cos(p.z * 0.013 - t * 0.7),
    sin(p.z * 0.012 - t * 0.8) + cos(p.x * 0.010 + t),
    sin(p.x * 0.009 + t * 0.6) + cos(p.y * 0.014 - t * 0.5)
  );
}

void main() {
  vec2 px = position.xy * uViewport;
  vec2 uv = (px - uImg.xy) / uImg.zw;
  vec3 face = texture2D(uTex, uv).rgb;
  vec3 facePos = vec3(px.x - uViewport.x * 0.5, uViewport.y * 0.5 - px.y, 0.0);

  float d = aRand.x * 0.25;
  float scatter = smoothstep(d * 0.4, 0.45 + d * 0.4, uProgress);
  float settle = smoothstep(0.35 + d, 0.8 + d * 0.6, uProgress) * aKind;
  float fadeDust = smoothstep(0.3, 0.9, uProgress) * (1.0 - aKind);

  vec3 n = swirl(facePos + aRand.yzw * 300.0, uTime * 0.25 + aRand.x * 6.2831);
  vec3 scattered = facePos + n * 150.0 * scatter + vec3(0.0, 0.0, (aRand.y - 0.5) * 700.0 * scatter);
  scattered += n * 220.0 * fadeDust;

  vec3 site = uRot * (aSite * uSpacing);
  vec3 pos = mix(scattered, site, settle);

  // cursor repulsion in the screen plane
  vec2 m = vec2(uMouse.x - uViewport.x * 0.5, uViewport.y * 0.5 - uMouse.y);
  vec2 dir = pos.xy - m;
  float dist = length(dir) + 0.001;
  float push = uMouseOn * smoothstep(120.0, 0.0, dist) * 38.0 * smoothstep(0.0, 0.08, uProgress);
  pos.xy += dir / dist * push;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  float persp = uCamZ / -mv.z;

  vec3 species = mix(uA, uB, aSpecies);
  vColor = mix(face, species, settle);
  vAlpha = (1.0 - fadeDust) * mix(1.0, 0.55 + 0.45 * persp, settle);
  gl_PointSize = mix(uFaceSize, uSiteSize, max(settle, scatter * 0.6)) * uPx * persp;
}
`;

const frag = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main() {
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  gl_FragColor = vec4(vColor, vAlpha * smoothstep(0.5, 0.15, r));
  #include <colorspace_fragment>
}
`;

const SIZES: Record<Tier, { points: number; side: number }> = {
  high: { points: 90_000, side: 24 },
  mid: { points: 40_000, side: 24 },
  low: { points: 16_000, side: 14 },
};

export class Lattice {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(35, 1, 1, 10_000);
  private material: THREE.ShaderMaterial;
  private geometry: THREE.BufferGeometry;
  private texture?: THREE.Texture;
  private side: number;
  private points: number;
  private rot = { x: 0.5, y: 0.6 };
  private m4 = new THREE.Matrix4();
  private euler = new THREE.Euler();
  hasTexture = false;

  constructor(canvas: HTMLCanvasElement, tier: Tier) {
    const cfg = SIZES[tier];
    this.side = cfg.side;
    const sites = cfg.side ** 3;
    this.points = cfg.points;

    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
    this.renderer.setClearColor(0x000000, 0);

    this.geometry = this.build(sites);
    this.material = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uViewport: { value: new THREE.Vector2(1, 1) },
        uImg: { value: new THREE.Vector4(0, 0, 1, 1) },
        uTex: { value: null },
        uProgress: { value: 0 },
        uMouse: { value: new THREE.Vector2(-9999, -9999) },
        uMouseOn: { value: 0 },
        uRot: { value: new THREE.Matrix3() },
        uSpacing: { value: 10 },
        uFaceSize: { value: 4 },
        uSiteSize: { value: 2.6 },
        uPx: { value: 1 },
        uCamZ: { value: 1000 },
        uTime: { value: 0 },
        uA: { value: new THREE.Color("#f0a23c") },
        uB: { value: new THREE.Color("#7fd4ff") },
      },
    });
    const mesh = new THREE.Points(this.geometry, this.material);
    mesh.frustumCulled = false;
    this.scene.add(mesh);
  }

  private build(sites: number) {
    const n = this.points;
    const grid = new Float32Array(n * 3);
    const site = new Float32Array(n * 3);
    const rand = new Float32Array(n * 4);
    const kind = new Float32Array(n);
    const species = new Float32Array(n);

    // jittered grid over the viewport (normalised 0..1)
    const cols = Math.ceil(Math.sqrt(n));
    for (let i = 0; i < n; i++) {
      grid[i * 3] = ((i % cols) + Math.random()) / cols;
      grid[i * 3 + 1] = (Math.floor(i / cols) + Math.random()) / cols;
      for (let k = 0; k < 4; k++) rand[i * 4 + k] = Math.random();
    }

    // random subset of points becomes the rock-salt lattice; species alternate by parity
    const order = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [order[i], order[j]] = [order[j], order[i]];
    }
    const s = this.side;
    const half = (s - 1) / 2;
    for (let t = 0; t < sites; t++) {
      const i = order[t];
      const x = t % s;
      const y = Math.floor(t / s) % s;
      const z = Math.floor(t / (s * s));
      site[i * 3] = x - half;
      site[i * 3 + 1] = y - half;
      site[i * 3 + 2] = z - half;
      kind[i] = 1;
      species[i] = (x + y + z) % 2;
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(grid, 3));
    g.setAttribute("aSite", new THREE.BufferAttribute(site, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(rand, 4));
    g.setAttribute("aKind", new THREE.BufferAttribute(kind, 1));
    g.setAttribute("aSpecies", new THREE.BufferAttribute(species, 1));
    return g;
  }

  setTexture(bitmap: ImageBitmap) {
    const t = new THREE.Texture(bitmap);
    t.flipY = false; // ImageBitmap ignores flipY; uv origin stays top-left
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    this.texture = t;
    this.material.uniforms.uTex.value = t;
    this.hasTexture = true;
  }

  resize(w: number, h: number, dpr: number, img: { x: number; y: number; w: number; h: number }) {
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    const z = h / 2 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    this.camera.aspect = w / h;
    this.camera.position.z = z;
    this.camera.far = z * 6;
    this.camera.updateProjectionMatrix();
    const u = this.material.uniforms;
    u.uViewport.value.set(w, h);
    u.uImg.value.set(img.x, img.y, img.w, img.h);
    u.uSpacing.value = (Math.min(w, h) * 0.5) / (this.side - 1);
    u.uFaceSize.value = Math.sqrt((w * h) / this.points) * 1.6;
    u.uSiteSize.value = Math.max(2, Math.min(w, h) / 320);
    u.uPx.value = dpr;
    u.uCamZ.value = z;
  }

  render(progress: number, time: number, mouse: { x: number; y: number; on: boolean; nx: number; ny: number }) {
    const u = this.material.uniforms;
    u.uProgress.value = progress;
    u.uTime.value = time;
    u.uMouse.value.set(mouse.x, mouse.y);
    u.uMouseOn.value += ((mouse.on ? 1 : 0) - u.uMouseOn.value) * 0.1;
    // slow spin plus a lean toward the cursor
    this.rot.y += (time * 0.12 + mouse.nx * 0.7 - this.rot.y) * 0.06;
    this.rot.x += (0.5 + mouse.ny * 0.45 - this.rot.x) * 0.06;
    this.euler.set(this.rot.x, this.rot.y, 0);
    u.uRot.value.setFromMatrix4(this.m4.makeRotationFromEuler(this.euler));
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
    this.texture?.dispose();
    this.renderer.dispose();
  }
}
