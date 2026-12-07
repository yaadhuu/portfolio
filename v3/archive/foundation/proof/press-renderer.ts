import { Camera, Mesh, NearestFilter, PlaneGeometry, Scene, ShaderMaterial, Texture, Vector2, WebGLRenderer } from "three";
import gsap from "gsap";
import pattern from "./pattern.json";

const vertexShader = `
  varying vec2 imageUv;
  void main() {
    imageUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;
const rgb = (bytes: number[]) => "vec3(" + bytes.map(n => (n / 255).toFixed(8)).join(",") + ")";
const fragmentShader = `
  uniform sampler2D source;
  uniform vec2 pixelSize;
  uniform float edge;
  varying vec2 imageUv;
  const float thresholds[16] = float[16](${pattern.thresholds.map(n => n.toFixed(1)).join(",")});
  void main() {
    vec3 colour = texture2D(source, imageUv).rgb;
    vec2 topLeft = vec2(imageUv.x, 1.0 - imageUv.y);
    ivec2 cell = ivec2(mod(floor(topLeft * pixelSize / ${pattern.cell.toFixed(1)}), 4.0));
    float threshold = (thresholds[cell.y * 4 + cell.x] + 0.5) / 16.0;
    float tone = dot(colour, vec3(0.2126, 0.7152, 0.0722));
    vec3 plate = mix(${rgb(pattern.ink)}, ${rgb(pattern.paper)}, step(threshold, tone));
    gl_FragColor = vec4(imageUv.x < edge ? colour : plate, 1.0);
  }
`;

export function createPress() {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const context = canvas.getContext("webgl2", {alpha: false, antialias: false, depth: false});
  if (!context) return null;
  const renderer = new WebGLRenderer({canvas, context});
  const uniforms = { source: {value: null as Texture | null}, pixelSize: {value: new Vector2()}, edge: {value: 0} };
  const material = new ShaderMaterial({uniforms, vertexShader, fragmentShader, depthTest: false, depthWrite: false});
  const geometry = new PlaneGeometry(2, 2);
  const scene = new Scene();
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const camera = new Camera();
  let tween: gsap.core.Tween | undefined;
  let textureUrl = "";
  let draws = 0;
  let lost = false;

  function settle() {
    tween?.kill();
    tween = undefined;
    canvas.hidden = true;
    observer.disconnect();
  }
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.target === canvas.parentElement && !entry.isIntersecting)) settle();
  });
  const onLoss = () => { lost = true; settle(); };
  canvas.addEventListener("webglcontextlost", onLoss);
  function draw() {
    renderer.render(scene, camera);
    draws++;
  }
  return {
    stats: () => ({draws, lost}),
    settle,
    reveal(host: HTMLElement, source: HTMLImageElement, from: number, to: number) {
      if (lost || !source.complete || !source.naturalWidth) { settle(); return; }
      const reverse = canvas.parentElement === host && !!tween;
      const start = reverse ? uniforms.edge.value : from;
      settle();
      if (textureUrl !== source.currentSrc) {
        uniforms.source.value?.dispose();
        textureUrl = source.currentSrc;
        const texture = new Texture(source);
        texture.generateMipmaps = false;
        texture.minFilter = texture.magFilter = NearestFilter;
        texture.needsUpdate = true;
        uniforms.source.value = texture;
        uniforms.pixelSize.value.set(source.naturalWidth, source.naturalHeight);
        renderer.setSize(source.naturalWidth, source.naturalHeight, false);
      }
      host.append(canvas);
      canvas.hidden = false;
      observer.observe(host);
      uniforms.edge.value = start;
      draw();
      tween = gsap.to(uniforms.edge, {
        value: to, duration: 0.32 * Math.abs(to - start), ease: "power1.inOut",
        onUpdate: draw, onComplete: settle,
      });
    },
    dispose() {
      settle();
      canvas.removeEventListener("webglcontextlost", onLoss);
      canvas.remove();
      uniforms.source.value?.dispose();
      material.dispose();
      geometry.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
export type Press = NonNullable<ReturnType<typeof createPress>>;

