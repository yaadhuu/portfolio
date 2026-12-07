import * as THREE from "three";

import { STRUCTURES, type StructureId } from "./structures";

const vert = /* glsl */ `
uniform float uSpacing;
uniform float uTemp;
uniform float uTime;
uniform float uMorph;
uniform float uSpan;
uniform mat3 uRot;
uniform vec2 uMouse;
uniform float uMouseOn;
uniform float uAspect;
uniform float uSize;
uniform float uPx;
uniform float uCamZ;
uniform vec3 uA;
uniform vec3 uB;
attribute float aSpecies;
attribute vec4 aRand;
varying vec3 vColor;
varying float vAlpha;

void main() {
  vec3 site = position * uSpacing;
  // thermal vibration grows with temperature; past ~0.75 the lattice melts and atoms wander
  float amp = uTemp * uTemp * 0.32 * uSpacing;
  vec3 vib = vec3(sin(uTime * 7.0 + aRand.x * 40.0), sin(uTime * 6.3 + aRand.y * 40.0), sin(uTime * 7.7 + aRand.z * 40.0)) * amp;
  float melt = smoothstep(0.75, 1.0, uTemp);
  vec3 wander = (aRand.xyz - 0.5) * uSpacing * 5.0
    + vec3(sin(uTime * 0.6 + aRand.w * 6.28), cos(uTime * 0.5 + aRand.x * 6.28), sin(uTime * 0.4 + aRand.y * 6.28)) * uSpacing * 2.0;
  vec3 p = site + vib + wander * melt;

  // chaos -> order when the structure changes
  float t = clamp((uMorph - aRand.w * 0.35) / 0.65, 0.0, 1.0);
  t = 1.0 - pow(1.0 - t, 3.0);
  vec3 chaos = (aRand.zxy - 0.5) * uSpan * 2.6;
  p = mix(chaos, p, t);

  vec4 mv = modelViewMatrix * vec4(uRot * p, 1.0);
  gl_Position = projectionMatrix * mv;

  // cursor repulsion in screen space
  vec2 ndc = gl_Position.xy / gl_Position.w;
  vec2 d = ndc - uMouse;
  d.x *= uAspect;
  float dist = length(d) + 0.0001;
  vec2 push = d / dist * uMouseOn * smoothstep(0.22, 0.0, dist) * 0.07;
  push.x /= uAspect;
  gl_Position.xy += push * gl_Position.w;

  float persp = uCamZ / -mv.z;
  vec3 species = mix(uA, uB, aSpecies);
  vColor = mix(species, vec3(1.0, 0.86, 0.7), uTemp * 0.45);
  vAlpha = 0.45 + 0.55 * clamp(persp - 0.5, 0.0, 1.0);
  gl_PointSize = uSize * uPx * persp;
}
`;

const frag = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main() {
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  gl_FragColor = vec4(vColor, vAlpha * smoothstep(0.5, 0.2, r));
  #include <colorspace_fragment>
}
`;

export class LabScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(35, 1, 1, 20_000);
  private material: THREE.ShaderMaterial;
  private points: THREE.Points;
  private m4 = new THREE.Matrix4();
  private euler = new THREE.Euler();
  private size = { w: 1, h: 1 };
  private cells = 6;
  rot = { x: 0.55, y: 0.7 };
  count = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
    this.renderer.setClearColor(0x000000, 0);
    this.material = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSpacing: { value: 40 },
        uTemp: { value: 0.1 },
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uSpan: { value: 300 },
        uRot: { value: new THREE.Matrix3() },
        uMouse: { value: new THREE.Vector2(9, 9) },
        uMouseOn: { value: 0 },
        uAspect: { value: 1 },
        uSize: { value: 5 },
        uPx: { value: 1 },
        uCamZ: { value: 1000 },
        uA: { value: new THREE.Color("#f0a23c") },
        uB: { value: new THREE.Color("#7fd4ff") },
      },
    });
    this.points = new THREE.Points(new THREE.BufferGeometry(), this.material);
    this.points.frustumCulled = false;
    this.scene.add(this.points);
  }

  get uniforms() {
    return this.material.uniforms;
  }

  build(id: StructureId, cells: number) {
    this.cells = cells;
    const basis = STRUCTURES[id].basis;
    const half = cells / 2;
    const pos: number[] = [];
    const species: number[] = [];
    for (let i = 0; i < cells; i++)
      for (let j = 0; j < cells; j++)
        for (let k = 0; k < cells; k++)
          for (const [x, y, z, s] of basis) {
            pos.push(i + x - half + 0.25, j + y - half + 0.25, k + z - half + 0.25);
            species.push(s);
          }
    const n = species.length;
    const rand = new Float32Array(n * 4);
    for (let i = 0; i < rand.length; i++) rand[i] = Math.random();
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aSpecies", new THREE.Float32BufferAttribute(species, 1));
    g.setAttribute("aRand", new THREE.BufferAttribute(rand, 4));
    this.points.geometry.dispose();
    this.points.geometry = g;
    this.count = n;
    this.fit();
  }

  private fit() {
    const { w, h } = this.size;
    const u = this.material.uniforms;
    u.uSpacing.value = (Math.min(w, h) * 0.62) / this.cells;
    u.uSpan.value = Math.min(w, h) * 0.5;
    u.uSize.value = Math.max(2.5, Math.min(9, u.uSpacing.value * 0.16));
  }

  resize(w: number, h: number, dpr: number) {
    this.size = { w, h };
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    const z = h / 2 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    this.camera.aspect = w / h;
    this.camera.position.z = z;
    this.camera.far = z * 6;
    this.camera.updateProjectionMatrix();
    const u = this.material.uniforms;
    u.uAspect.value = w / h;
    u.uPx.value = dpr;
    u.uCamZ.value = z;
    this.fit();
  }

  render(time: number) {
    const u = this.material.uniforms;
    u.uTime.value = time;
    this.euler.set(this.rot.x, this.rot.y, 0);
    u.uRot.value.setFromMatrix4(this.m4.makeRotationFromEuler(this.euler));
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.points.geometry.dispose();
    this.material.dispose();
    this.renderer.dispose();
  }
}
