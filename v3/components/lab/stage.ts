import * as THREE from "three";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

type Box={left:number;top:number;width:number;height:number};
type Surface={el:HTMLElement;kind:string;progress:{value:number};target:(v:number)=>void; trigger?:ScrollTrigger; clean:()=>void};
const vertex=`varying vec2 uvImage;void main(){uvImage=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const fragment=`uniform sampler2D photo,trail; uniform vec2 aspect;uniform float uPixel,uColor,wake;
 varying vec2 uvImage;
 void main(){vec2 uv=(uvImage-.5)*min(vec2(1.),vec2(aspect.x/aspect.y,aspect.y/aspect.x))+.5;
 // uPixel above 1 is a focus pull: a 16-tap spiral blur whose radius grows with it.
 float b=max(uPixel-1.,0.)*.0011;vec3 rgb=vec3(0.);
 for(int i=0;i<16;i++){float a=float(i)*2.39996,d=sqrt((float(i)+.5)/16.);rgb+=texture2D(photo,uv+vec2(cos(a),sin(a))*d*b).rgb;}
 rgb/=16.;float l=dot(rgb,vec3(.2126,.7152,.0722));
 vec3 ink=mix(vec3(.06,.065,.075),vec3(.933,.925,.902),l);
 gl_FragColor=vec4(mix(ink,rgb,max(uColor,wake*texture2D(trail,uvImage).r)),1.);}`;

export function createStage(canvas:HTMLCanvasElement){
 const gl=canvas.getContext("webgl2",{alpha:true,antialias:false,depth:false,powerPreference:"low-power"});
 if(!gl)return null;
 const renderer=new THREE.WebGLRenderer({canvas,context:gl,alpha:true});renderer.setClearColor(0,0);renderer.autoClear=false;
 const camera=new THREE.Camera(),scene=new THREE.Scene(),pointScene=new THREE.Scene();
 const trail=document.createElement("canvas");trail.width=256;trail.height=160;
 const ink=trail.getContext("2d")!, trailTex=new THREE.CanvasTexture(trail);
 ink.fillRect(0,0,256,160);
 const uniforms={photo:{value:null as THREE.Texture|null},trail:{value:trailTex},aspect:{value:new THREE.Vector2()},uPixel:{value:1},uColor:{value:1},wake:{value:0}};
 const material=new THREE.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment,depthTest:false,depthWrite:false});
 const geo=new THREE.PlaneGeometry(2,2),mesh=new THREE.Mesh(geo,material);mesh.frustumCulled=false;scene.add(mesh);
 const textures=new Map<string,THREE.Texture>();
 let surfaces:Surface[]=[],visible=new Set<Element>(),lost=false,live=true,draws=0,trailLeft=0,sandLeft=0;
 const pen={x:0,y:0};
 let base=new Float32Array(0),positions=new Float32Array(0),velocity=new Float32Array(0);
 const pointGeo=new THREE.BufferGeometry();
 const pointMaterial=new THREE.ShaderMaterial({uniforms:{size:{value:1.6}},vertexShader:"uniform float size;void main(){gl_PointSize=size;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"void main(){if(distance(gl_PointCoord,vec2(.5))>.5)discard;gl_FragColor=vec4(.93,.925,.902,1.);}",depthTest:false,transparent:true});
 const cloud=new THREE.Points(pointGeo,pointMaterial);cloud.frustumCulled=false;pointScene.add(cloud);
 let lastSandKey="",flight:{from:Box;to:Box;image:HTMLImageElement;t:number}|null=null;
 let flightTween:gsap.core.Tween|undefined;
 const observe=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target);}invalidate();});
 function invalidate(){if(live&&!lost)gsap.ticker.add(paint);}
 function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<701?1.5:2));renderer.setSize(innerWidth,innerHeight,false);invalidate();}
 function prepareSand(box:Box,el?:HTMLElement){
  // Letters marked data-sand are sampled where the DOM lays them out; "off" leaves a gap.
  const letters=el?Array.from(el.querySelectorAll<HTMLElement>("[data-sand]")):[];
  const key=Math.round(box.width)+"x"+Math.round(box.height)+letters.map(l=>l.dataset.sand).join("");if(lastSandKey===key)return;lastSandKey=key;
  const c=document.createElement("canvas");c.width=800;c.height=Math.max(160,Math.round(800*box.height/box.width));const ctx=c.getContext("2d")!;
  ctx.textAlign="center";ctx.textBaseline="middle";
  if(letters.length){const k=800/box.width;for(const l of letters){if(l.dataset.sand==="off")continue;const r=l.getBoundingClientRect();
   ctx.font="600 "+parseFloat(getComputedStyle(l).fontSize)*k+"px 'Barlow Condensed'";ctx.fillText(l.textContent!,(r.left-box.left+r.width/2)*k,(r.top-box.top+r.height*.53)*k);}}
  else{ctx.font="600 320px 'Barlow Condensed'";const size=Math.min(320,c.height*.76,320*720/ctx.measureText("YADHU").width);
  ctx.font="600 "+size+"px 'Barlow Condensed'";ctx.fillText("YADHU",400,c.height*.52);}
  const pixels=ctx.getImageData(0,0,c.width,c.height).data,pts:number[]=[];const step=innerWidth<701?5:3;
  for(let y=0;y<c.height;y+=step)for(let x=0;x<c.width;x+=step){if(pixels[(y*c.width+x)*4+3]>100)pts.push(((x+(y%7)*.13)/800)*2-1,1-2*y/c.height,0);}
  base=Float32Array.from(pts);positions=base.slice();velocity=new Float32Array(base.length);
  pointGeo.setAttribute("position",new THREE.BufferAttribute(positions,3).setUsage(THREE.DynamicDrawUsage));
  pointMaterial.uniforms.size.value=Math.max(1.5,box.width/800*step*.76)*renderer.getPixelRatio();
 }
 function grains(dt:number){for(let i=0;i<base.length;i+=3){for(let a=0;a<2;a++){const j=i+a;velocity[j]+=(base[j]-positions[j])*.038*dt;velocity[j]*=Math.pow(.79,dt);positions[j]+=velocity[j]*dt;}}pointGeo.attributes.position.needsUpdate=true;}
 function scatter(x:number,y:number,box:Box,el?:HTMLElement){prepareSand(box,el);const ratio=box.height/box.width;
  for(let i=0;i<base.length;i+=3){const dx=positions[i]-x,dy=(positions[i+1]-y)*ratio;const dist=Math.hypot(dx,dy),radius=.26;
   if(dist<radius){const force=(1-dist/radius)*.048;velocity[i]+=force*(dx+.001)/(dist+.002);velocity[i+1]+=force*dy/(dist+.002)/ratio;}}
  sandLeft=1.45;invalidate();
 }
 function viewport(b:Box){
  renderer.setViewport(b.left,innerHeight-b.top-b.height,b.width,b.height);
  renderer.setScissor(b.left,innerHeight-b.top-b.height,b.width,b.height);renderer.setScissorTest(true);
 }
 function drawPhoto(img:HTMLImageElement,b:Box,pixel:number,colour:number,wake:number){
  if(!img.complete||!img.naturalWidth||!b.width||!b.height)return false;
  let texture=textures.get(img.currentSrc);
  if(!texture){
   // Responsive HTML images carry density-corrected layout dimensions. Give WebGL
   // an explicit pixel backing so its storage and uploaded pixels always agree.
   const bitmap=document.createElement("canvas");
   bitmap.width=img.naturalWidth;bitmap.height=img.naturalHeight;
   const ctx=bitmap.getContext("2d");if(!ctx)return false;
   ctx.drawImage(img,0,0,bitmap.width,bitmap.height);
   texture=new THREE.CanvasTexture(bitmap);
   texture.generateMipmaps=false;texture.minFilter=THREE.LinearFilter;
   textures.set(img.currentSrc,texture);
  }
  uniforms.photo.value=texture;uniforms.aspect.value.set(b.width/b.height,img.naturalWidth/img.naturalHeight);
  uniforms.uPixel.value=pixel;uniforms.uColor.value=colour;uniforms.wake.value=wake;viewport(b);renderer.render(scene,camera);return true;
 }
 function paint(){
  if(!live||lost||document.hidden){gsap.ticker.remove(paint);return;}
  const dt=Math.min(3,gsap.ticker.deltaRatio(60));
  renderer.setScissorTest(false);renderer.clear();
  if(trailLeft>0){ink.fillStyle="rgba(0,0,0,"+(1-Math.pow(.935,dt))+")";ink.fillRect(0,0,256,160);trailTex.needsUpdate=true;trailLeft-=dt/60;}
  for(const s of surfaces){if(!visible.has(s.el))continue;const box=s.el.getBoundingClientRect();
   if(s.kind==="sand"){prepareSand(box,s.el);if(sandLeft>0){grains(dt);sandLeft-=dt/60;}viewport(box);renderer.render(pointScene,camera);s.el.dataset.painted="true";}
   else {const img=s.el.querySelector("img"),d=s.el.dataset;
    // data-colour / data-pixel let scene timelines drive the uniforms directly.
    const colour=Math.max(s.progress.value,d.colour?+d.colour:0),pixel=d.pixel?+d.pixel:s.kind==="resolve"?1+31*(1-s.progress.value):1;
    if(img && drawPhoto(img,box,pixel,colour,s.kind==="wake"?1:0))s.el.dataset.painted="true";}
  }
  if(flight){const {from,to,t,image}=flight;const mix=(a:number,b:number)=>a+(b-a)*t;drawPhoto(image,{left:mix(from.left,to.left),top:mix(from.top,to.top),width:mix(from.width,to.width),height:mix(from.height,to.height)},1,1,0);}
  draws++;if(trailLeft<=0&&sandLeft<=0&&!flight)gsap.ticker.remove(paint);
 }
 function clear(){for(const s of surfaces){s.clean();s.trigger?.kill();gsap.killTweensOf(s.progress);s.el.removeAttribute("data-painted");}surfaces=[];observe.disconnect();visible=new Set();}
 function bind(root:HTMLElement){
  clear();gsap.registerPlugin(ScrollTrigger);
  for(const el of root.querySelectorAll<HTMLElement>("[data-gpu]")){
   const kind=el.dataset.gpu!,progress={value:0},to=gsap.quickTo(progress,"value",{duration:.24,ease:"power3.out",onUpdate:invalidate});
   const move=(e:PointerEvent)=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(kind==="sand"){scatter(x*2-1,1-y*2,r,el);return;}if(kind!=="wake")return;
    const px=x*256,py=y*160;const radius=23;const g=ink.createRadialGradient(px,py,1,px,py,radius);g.addColorStop(0,"white");g.addColorStop(1,"transparent");ink.fillStyle=g;ink.fillRect(px-radius,py-radius,2*radius,2*radius);
    pen.x=x;pen.y=y;trailLeft=1.2;invalidate();};
   const button=el.querySelector("button");
   const activate=()=>{if(kind==="sand")scatter(0,.02,el.getBoundingClientRect(),el);else to(button?.getAttribute("aria-pressed")==="true"?1:0);};
   el.addEventListener("pointermove",move);button?.addEventListener("click",activate);
   const img=el.querySelector("img");img?.addEventListener("load",invalidate);
   const s:Surface={el,kind,progress,target:to,clean:()=>{el.removeEventListener("pointermove",move);button?.removeEventListener("click",activate);img?.removeEventListener("load",invalidate);}};
   if(kind==="resolve")s.trigger=ScrollTrigger.create({trigger:el,start:"top 90%",end:"center 38%",onUpdate:self=>to(gsap.utils.clamp(0,1,self.progress-Math.min(.16,Math.abs(self.getVelocity())/34000)*(1-self.progress))),onRefresh:self=>to(self.progress)});
   surfaces.push(s);observe.observe(el);
  }invalidate();
 }
 function animateLift(image:HTMLImageElement,from:Box,to:Box,done:()=>void){flightTween?.kill();flight={image,from,to,t:0};flightTween=gsap.to(flight,{t:1,duration:1,ease:"power3.inOut",onUpdate:invalidate,onComplete:()=>{flight=null;done();invalidate();}});invalidate();}
 const scroll=()=>invalidate(), loss=()=>{lost=true;clear();gsap.ticker.remove(paint);canvas.hidden=true;},vis=()=>{if(!document.hidden)invalidate();};
 window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",resize);document.addEventListener("visibilitychange",vis);canvas.addEventListener("webglcontextlost",loss);resize();
 return {bind,animateLift,invalidate,available:()=>!lost,stats:()=>({draws,lost}),dispose(){live=false;clear();flightTween?.kill();gsap.ticker.remove(paint);window.removeEventListener("scroll",scroll);window.removeEventListener("resize",resize);document.removeEventListener("visibilitychange",vis);canvas.removeEventListener("webglcontextlost",loss);textures.forEach(tx=>tx.dispose());trailTex.dispose();pointGeo.dispose();pointMaterial.dispose();geo.dispose();material.dispose();renderer.dispose();renderer.forceContextLoss();}};
}
export type LabStage=NonNullable<ReturnType<typeof createStage>>;

