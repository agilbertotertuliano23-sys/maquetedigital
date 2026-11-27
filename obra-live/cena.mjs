import {materials} from './catalogo.mjs';
import {context} from './cenario.mjs';
import {importedMeshes} from './colecao/biblioteca.mjs';
import {specialMeshes} from './colecao/formas.mjs';
const shapes=['caixa','cilindro','copa'];
export const stride=21;
const glass=new Set(['vidro','vidroT','policarb','janela']);
function mesh(shape){
 const out=[], tri=(a,b,c,n,uv)=>[a,b,c].forEach((v,i)=>out.push(...v,...n,...uv[i]));
 function quad(a,b,c,d){
  const u=b.map((v,i)=>v-a[i]),v=c.map((x,i)=>x-a[i]);
  const normal=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...normal)||1;
  const n=normal.map(x=>x/len);tri(a,b,c,n,[[0,0],[1,0],[1,1]]);tri(a,c,d,n,[[0,0],[1,1],[0,1]]);
 }
 const a=.5;
 if(shape==='caixa'){
  for(let k=0;k<3;k++)for(const s of [-1,1]){
   const point=(x,y)=>{const p=[0,0,0];p[k]=s*a;p[(k+1)%3]=s*x;p[(k+2)%3]=y;return p};
   quad(point(-a,-a),point(a,-a),point(a,a),point(-a,a));
  }
 }else{
  const bands=shape==='copa'?6:1,segments=shape==='copa'?10:16;
  const point=(i,j)=>{
   const angle=2*Math.PI*i/segments, lat=(j/bands-.5)*Math.PI;
   const r=shape==='copa'?Math.max(.001,.5*Math.cos(lat)):.5;
   return [r*Math.cos(angle),shape==='copa'?.5*Math.sin(lat):j-.5,r*Math.sin(angle)];
  };
  for(let j=0;j<bands;j++)for(let i=0;i<segments;i++)quad(point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j));
  if(shape==='cilindro')for(const j of [0,1])for(let i=0;i<segments;i++){
   const l=point(i,j),r=point(i+1,j);tri([0,j-.5,0],j?r:l,j?l:r,[0,j?1:-1,0],[[.5,.5],[0,0],[1,1]]);
  }
 }
 return out;
}
export const meshes={...Object.fromEntries(shapes.map(s=>[s,mesh(s)])),...specialMeshes(),...importedMeshes()};
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);
function axes(p){
 const [a,b,c]=[p.rx,p.ry,p.rz].map(v=>v*Math.PI/180);
 const sa=Math.sin(a),ca=Math.cos(a),sb=Math.sin(b),cb=Math.cos(b),sc=Math.sin(c),cc=Math.cos(c);
 return [[cb*cc,sc,-sb*cc],[sb*sa-cb*sc*ca,cc*ca,cb*sa+sb*sc*ca],[sb*ca+cb*sc*sa,-cc*sa,cb*ca-sb*sc*sa]];
}
function details(p){
 const {mat,w,h,d}=p;
 if(mat==='arvore')return [[0,-h*.3,0,w*.13,h*.4,d*.13,'cilindro'],[0,h*.16,0,w,h*.68,d,'copa']];
 if(['mesa','bancada','banco','assento'].includes(mat)){
  const thick=Math.min(95,h*.24),leg=Math.min(85,w*.12,d*.13);
  const pieces=[[0,(h-thick)/2,0,w,thick,d]];
  for(const i of [-1,1])for(const j of [-1,1])pieces.push([i*w*.39,-thick/2,j*d*.36,leg,h-thick,leg]);
  return pieces;
 }
 if(mat==='estante'){
  const parts=[];for(let k=0;k<5;k++)parts.push([0,-h/2+30+k*(h-60)/4,0,w-48,35,d]);
  for(const s of [-1,1])parts.push([s*(w-24)/2,0,0,24,h,d]);return parts;
 }
 if(mat==='gradil'){
  const pieces=[];for(const k of [-1,1])pieces.push([0,k*(h-45)/2,0,w,45,d]);
  for(let k=0;k<14;k++)pieces.push([(k/13-.5)*(w-30),0,0,30,h-90,d*.8]);return pieces;
 }
 return [[0,0,0,w,h,d,p.shape??materials[mat].shape]];
}
export function sceneData(project,parts,selected='',withEnvironment=true){
 const batches=new Map();
 const env=withEnvironment?context(project):[],order=Array(6).fill(0),totals=Array(6).fill(0);
 parts.forEach(p=>totals[p.stage]++);
 const bounds=[Infinity,-Infinity,Infinity,-Infinity,Infinity,-Infinity];
 for(const [idx,p] of [...parts,...env].entries()){
  const m=materials[p.mat],axis=axes(p);
  const base=p.color??m.color,tint=rgb(base),lum=tint[0]*.25+tint[1]*.55+tint[2]*.2;
  const blue=p.env?tint:[.13+lum*.84,.32+lum*.69,.54+lum*.47];
  const progress=p.env?-1:p.stage+(order[p.stage]+++.1)/(totals[p.stage]+.2)*.94;
  const gray=selected&&selected!==p.mat?.24:1;
  for(const [ox,oy,oz,w,h,d,sh='caixa'] of details(p)){
   const xyz=[p.x,p.y,p.z].map((x,i)=>(x+axis[0][i]*ox+axis[1][i]*oy+axis[2][i]*oz)/1000);
   const vectors=axis.flatMap((ax,j)=>ax.map(v=>v*[w,h,d][j]/1000));
   if(!p.env)for(let i=0;i<3;i++){
    const extent=(Math.abs(vectors[i])+Math.abs(vectors[3+i])+Math.abs(vectors[6+i]))/2;
    bounds[2*i]=Math.min(bounds[2*i],xyz[i]-extent);bounds[2*i+1]=Math.max(bounds[2*i+1],xyz[i]+extent);
   }
   const texture=m.texture??-1,alpha=glass.has(p.mat)?.38:1, key=sh+(alpha<1?'_g':'')+'/'+texture;
   if(!batches.has(key))batches.set(key,{shape:sh,texture,glass:alpha<1,instances:[],partIndices:[]});
   batches.get(key).partIndices.push(p.env?-1:idx);
   const level=p.trace?-2:p.env?-1:p.stage===5 && p.y<project.n*project.h?3.5:p.stage;
   batches.get(key).instances.push(...xyz,...vectors,...blue,...tint,progress,level,gray*alpha);
  }
 }
 return {batches:[...batches.values()].sort((a,b)=>a.glass-b.glass),bounds:parts.length?bounds:[-project.w/2000,project.w/2000,0,3,-project.d/2000,project.d/2000]};
}
export const vertex=`
precision highp float;
layout(location=0) in vec3 pos; layout(location=1) in vec3 normal; layout(location=2) in vec2 tex;
layout(location=3) in vec3 center; layout(location=4) in vec3 ex; layout(location=5) in vec3 ey; layout(location=6) in vec3 ez;
layout(location=7) in vec3 blueprint; layout(location=8) in vec3 natural; layout(location=9) in vec3 meta;
uniform vec3 rightV,upV,forwardV,target; uniform vec2 scaleV;
uniform float panoramaLens;
uniform float build,explode,cut,environment,colors;
uniform vec3 refRight,refUp,refForward,refTarget; uniform vec2 refScale;
out vec2 photoUV; out float photoFacing;
flat out vec3 natv; out vec3 wn;
out vec2 uv; out vec3 base; out float opacity; out float worldY; flat out float isEnv;
out vec2 materialUV;
void main(){
 vec3 v=center+ex*pos.x+ey*pos.y+ez*pos.z;
 isEnv=meta.y<0.0?1.0:0.0;
 float lift=meta.y>=4.0?explode:0.0;
 worldY=v.y;
 float enter=isEnv>0.5?1.0:clamp((build-meta.x)*14.0,0.0,1.0);
 v.y+=lift+(1.0-enter)*1.4;
 vec3 rel=v-target;
 gl_Position=vec4(dot(rel,rightV)*scaleV.x,dot(rel,upV)*scaleV.y,-dot(rel,forwardV)/(900.0+12.0/min(scaleV.x,scaleV.y)),1.0);
 if(panoramaLens>0.0){
  float depth=-dot(rel,forwardV);
  gl_Position=vec4(dot(rel,rightV)*scaleV.x,dot(rel,upV)*scaleV.y,depth*1.000002-0.02000002,depth);
 }
 if((enter<=0.0)||(isEnv>0.5&&environment<0.5)||(meta.y < -1.5 && build>2.15)) gl_Position=vec4(2.,2.,2.,1.);
 vec3 pr=v-refTarget;
 photoUV=vec2(dot(pr,refRight)*refScale.x,dot(pr,refUp)*refScale.y)*.5+.5;
 photoUV.y=1.0-photoUV.y;
 uv=tex.x<0.0?vec2(.5):tex;
 vec3 dims=pos*vec3(length(ex),length(ey),length(ez));
 materialUV=abs(normal.y)>.6?dims.xz:abs(normal.z)>.6?dims.xy:dims.zy;
 vec3 n=normalize(normal.x*normalize(ex)/length(ex)+normal.y*normalize(ey)/length(ey)+normal.z*normalize(ez)/length(ez));
 photoFacing=smoothstep(.02,.25,dot(n,refForward));
 natv=natural; wn=n;
 float light=.84+.16*max(dot(n,normalize(vec3(-.35,.92,.5))),0.);
 vec3 tint=natural;
 if(tex.x< -1.5){
  int slot=int(-tex.x-1.0);
  const vec3 finishes[6]=vec3[6](vec3(.69,.50,.32),vec3(.47,.32,.20),vec3(.85,.80,.72),vec3(.95,.93,.88),vec3(.73,.79,.80),vec3(.17,.17,.16));
  tint=finishes[slot-1];
 }
 base=mix(blueprint,tint,colors)*light;
 opacity=meta.z;
}`;
export const fragment=`
precision highp float;
in vec2 uv; in vec3 base; in float opacity; in float worldY; flat in float isEnv;
uniform float cut; out vec4 fragColor;
in vec2 photoUV; in float photoFacing; uniform float real; uniform sampler2D photo;
flat in vec3 natv; in vec3 wn; uniform highp sampler2DArray realTex; uniform float photoMix;
// Camadas de saida/flow/texturas (00..09) e o tamanho real de cada amostra em metros.
const float TILE[10]=float[10](2.0,1.0,3.6,1.2,9.0,4.0,1.6,2.4,1.0,6.0);
int realLayer(vec3 c,vec3 n){
 if(opacity<.99)return 2;
 if(isEnv>.5){if(abs(n.y)<.5)return 4;return worldY<1.5&&c.r<.72?9:5;}
 const vec3 P[6]=vec3[6](vec3(.44,.57,.66),vec3(.80,.86,.89),vec3(.51,.62,.57),vec3(.67,.57,.47),vec3(.84,.80,.73),vec3(.45,.62,.64));
 const int L[6]=int[6](1,0,3,6,7,8);
 int best=0;float d=9.;for(int i=0;i<6;i++){float e=distance(c,P[i]);if(e<d){d=e;best=i;}}
 return L[best];
}
in vec2 materialUV; uniform float layer,colors; uniform highp sampler2DArray albedos;
void main(){
 if(isEnv<0.5 && worldY>cut)discard;
 vec2 tuv=min(uv,1.-uv)/max(fwidth(uv),vec2(.00001));
 float edge=smoothstep(.10,.83,min(tuv.x,tuv.y));
 float strength=isEnv>.5?.15:.47;
 vec3 shade=mix(base*(1.-strength),base,edge);
 if(layer>=0.0 && colors>.01)shade*=mix(1.0,.50+.82*texture(albedos,vec3(materialUV,layer)).r,colors);
 if(real>0.0){
  int li=realLayer(natv,wn);
  vec3 m=texture(realTex,vec3(materialUV/TILE[li],float(li))).rgb;
  float lit=.80+.20*max(dot(normalize(wn),normalize(vec3(-.35,.92,.5))),0.);
  vec3 rc=m*lit*(.90+.10*edge);
  float pw=photoMix*(isEnv>.5?.85:photoFacing*.92+.08);
  if(pw>0.0)rc=mix(rc,texture(photo,clamp(photoUV,0.0,1.0)).rgb*(.88+.12*edge),pw);
  shade=mix(shade,rc,real);
  fragColor=vec4(shade,li==2?mix(opacity,.86,real):max(opacity,real));return;
 }
 fragColor=vec4(shade,opacity);
}`;
export function camera(bounds,az,el,zoom,aspect,minSize=3){
 const [l,r,b,t,f,k]=bounds,W=r-l,H=t-b,D=k-f,c=Math.cos(az),s=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
 const target=[(l+r)/2,(b+t)/2,(f+k)/2];
 const size=Math.max((W*Math.abs(c)+D*Math.abs(s))/aspect, (W*Math.abs(s)+D*Math.abs(c))*Math.abs(se)+H*Math.abs(ce),minSize)*1.21/zoom;
 return {rightV:[c,0,-s],upV:[-s*se,ce,-c*se],forwardV:[s*ce,se,c*ce],target,scaleV:[2/(size*aspect),2/size]};
}

