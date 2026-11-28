import {materials} from './catalogo.mjs';
import {context} from './cenario.mjs';
import {importedMeshes} from './colecao/biblioteca.mjs';
import {specialMeshes} from './colecao/formas.mjs';
import {registerLoftMeshes,loftGrid} from './colecao/loft.mjs';
import {textureNames} from './colecao/biblioteca.mjs';
import {furnitureMaps,registerFurniture} from './colecao/moveis.mjs';
const shapes=['caixa','cilindro','copa'];
export const stride=24;
const glass=new Set(['vidro','vidroT','policarb','janela','claraboia']);
function mesh(shape){
 const out=[], tri=(a,b,c,n,uv)=>[a,b,c].forEach((v,i)=>out.push(...v,...n,...uv[i]));
 function quad(a,b,c,d,u0=0,v0=0,u1=1,v1=1){
  const u=b.map((v,i)=>v-a[i]),v=c.map((x,i)=>x-a[i]);
  const normal=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...normal)||1;
  const n=normal.map(x=>x/len);tri(a,b,c,n,[[u0,v0],[u1,v0],[u1,v1]]);tri(a,c,d,n,[[u0,v0],[u1,v1],[u0,v1]]);
 }
 const a=.5;
 if(shape==='caixa'){
  for(let k=0;k<3;k++)for(const s of [-1,1]){
   const point=(x,y)=>{const p=[0,0,0];p[k]=s*a;p[(k+1)%3]=s*x;p[(k+2)%3]=y;return p};
   quad(point(-a,-a),point(a,-a),point(a,a),point(-a,a));
  }
 }else{
  const bands=shape==='copa'?10:1,segments=shape==='copa'?18:28;
  const point=(i,j)=>{
   const angle=2*Math.PI*i/segments, lat=(j/bands-.5)*Math.PI;
   const lobe=shape==='copa'?1+.045*Math.sin(5*angle)*Math.cos(2*lat):1;
   const r=shape==='copa'?Math.max(.001,.5*Math.cos(lat)*lobe):.5;
   return [r*Math.cos(angle),shape==='copa'?.5*Math.sin(lat):j-.5,r*Math.sin(angle)];
  };
  for(let j=0;j<bands;j++)for(let i=0;i<segments;i++)quad(point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j),i/segments,j/bands,(i+1)/segments,(j+1)/bands);
  if(shape==='cilindro')for(const j of [0,1])for(let i=0;i<segments;i++){
   const l=point(i,j),r=point(i+1,j);tri([0,j-.5,0],j?r:l,j?l:r,[0,j?1:-1,0],[[.5,.5],[0,0],[1,1]]);
  }
 }
 return out;
}
export const meshes={...Object.fromEntries(shapes.map(s=>[s,mesh(s)])),...specialMeshes(),...importedMeshes()};
registerLoftMeshes(meshes);
registerFurniture(meshes);
const finishFor={
 linhaMadeira:'hfCedro',caibro50:'hfCedro',ripa10:'hfCedro',
 laje:'hfConcreto',radier:'hfConcreto',viga:'hfConcreto',pilar:'hfConcreto',sapata:'hfConcreto',degrau:'hfConcreto',
 alvenaria:'hfEstuque',parede:'hfEstuque',gesso:'hfEstuque',tijolo:'hfTijolo',cedro:'hfCedro',clt:'hfCarvalho',
 pilarMad:'hfCedro',vigaMad:'hfCedro',tabua:'hfIpe',deck:'hfIpe',ripa:'hfNogueira',aco:'hfAluminio',
 telha:'hfAluminio',montante:'hfAluminio',pedra:'hfPedra',porcel:'hfPorcelanato',paver:'hfPiso'
};
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);
function axes(p){
 const [a,b,c]=[p.rx,p.ry,p.rz].map(v=>v*Math.PI/180);
 const sa=Math.sin(a),ca=Math.cos(a),sb=Math.sin(b),cb=Math.cos(b),sc=Math.sin(c),cc=Math.cos(c);
 return [[cb*cc,sc,-sb*cc],[sb*sa-cb*sc*ca,cc*ca,cb*sa+sb*sc*ca],[sb*ca+cb*sc*sa,-cc*sa,cb*ca-sb*sc*sa]];
}
function details(p){
 const {mat,w,h,d}=p;
 if(mat==='arvore')return [
  [0,-h*.28,0,w*.14,h*.44,d*.14,'cilindro'],
  [0,h*.08,0,w,h*.56,d,'copa'],
  [0,h*.30,0,w*.70,h*.38,d*.70,'copa']
 ];
 if(['mesa','bancada','banco','assento'].includes(mat)){
  const thick=Math.min(85,h*.18),leg=Math.min(78,w*.11,d*.12),apron=Math.min(70,(h-thick)*.16);
  const pieces=[[0,(h-thick)/2,0,w,thick,d],[0,(h-thick)/2-apron/2,0,w*.84,apron,d*.78]];
  for(const i of [-1,1])for(const j of [-1,1])pieces.push([i*w*.39,-thick/2,j*d*.36,leg,h-thick,leg]);
  if(mat==='banco'||mat==='assento')pieces.push([0,-h*.18,0,w*.78,Math.min(45,leg),leg*.8]);
  return pieces;
 }
 if(mat==='estante'||mat==='armario'){
  const parts=[];for(let k=0;k<5;k++)parts.push([0,-h/2+30+k*(h-60)/4,0,w-48,32,d]);
  for(const s of [-1,1])parts.push([s*(w-26)/2,0,0,26,h,d]);
  parts.push([0,0,-d*.46,w-52,h-60,18]);
  if(w>850)parts.push([0,0,0,22,h-60,d-24]);
  return parts;
 }
 if(mat==='balcao'||mat==='pia'){
  const topH=Math.min(65,h*.09);
  return [[0,(h-topH)/2,0,w,topH,d],[0,-topH/2,0,w*.96,h-topH,d*.92],[0,h*.42,-d*.43,w,h*.14,Math.min(45,d*.08)]];
 }
 if(mat==='gradil'){
  const pieces=[];for(const k of [-1,1])pieces.push([0,k*(h-45)/2,0,w,45,d]);
  for(let k=0;k<15;k++)pieces.push([(k/14-.5)*(w-30),0,0,28,h-90,d*.82]);return pieces;
 }
 if(mat==='hvac'){
  return [
   [0,-h*.06,0,w,h*.82,d],
   [-w*.24,h*.41,0,Math.min(w*.38,d*.72),h*.14,Math.min(w*.38,d*.72),'cilindro'],
   [w*.24,h*.41,0,Math.min(w*.38,d*.72),h*.14,Math.min(w*.38,d*.72),'cilindro']
  ];
 }
 if(mat==='solar'){
  return [[0,0,0,w,h,d],[0,-h*.35,-d*.28,w*.82,h*.7,Math.min(80,d*.08)],[0,-h*.35,d*.28,w*.82,h*.7,Math.min(80,d*.08)]];
 }
 if(mat==='expositor'){
  return [[0,h*.12,0,w,h*.72,d*.45],[-w*.35,-h*.36,0,Math.min(90,w*.08),h*.28,d],[w*.35,-h*.36,0,Math.min(90,w*.08),h*.28,d]];
 }
 return [[0,0,0,w,h,d,p.shape??materials[mat].shape]];
}
export function sceneData(project,parts,selected='',withEnvironment=true){
 const batches=new Map();
 const bases=parts.filter(p=>p.stage===0);
 const ground=bases.length?bases.reduce((min,p)=>Math.min(min,p.y-p.h/2),Infinity):-900;
 const env=withEnvironment?context(project,ground):[],order=Array(6).fill(0),totals=Array(6).fill(0);
 parts.forEach(p=>totals[p.stage]++);
 const bounds=[Infinity,-Infinity,Infinity,-Infinity,Infinity,-Infinity];
 for(const [idx,p] of [...parts,...env].entries()){
  const m=materials[p.mat],axis=axes(p);
  const base=p.color??materials[finishFor[p.mat]]?.color??m.color,tint=rgb(base),lum=tint[0]*.25+tint[1]*.55+tint[2]*.2;
  const blue=p.env?tint:[.13+lum*.84,.32+lum*.69,.54+lum*.47];
  const progress=p.env?-1:p.stage+(order[p.stage]+++.1)/(totals[p.stage]+.2)*.94;
  const gray=selected&&selected!==p.mat?.24:1;
  for(const [ox,oy,oz,w,h,d,sh='caixa'] of details(p)){
   const xyz=[p.x,p.y,p.z].map((x,i)=>(x+axis[0][i]*ox+axis[1][i]*oy+axis[2][i]*oz)/1000);
   const vectors=axis.flatMap((ax,j)=>ax.map(v=>v*[w,h,d][j]/1000));
   const profile=p.profile??[0,0,0],flare=Math.max(Math.abs(profile[0]),Math.abs(profile[1]));
   if(!p.env)for(let i=0;i<3;i++){
    const extent=(Math.abs(vectors[i])+Math.abs(vectors[3+i])+Math.abs(vectors[6+i])+flare*Math.abs(vectors[(profile[2]===1?6:0)+i]))/2;
    bounds[2*i]=Math.min(bounds[2*i],xyz[i]-extent);bounds[2*i+1]=Math.max(bounds[2*i+1],xyz[i]+extent);
   }
   const glazed=glass.has(p.mat)||p.mat==='loft-glass';
   const texture=sh.startsWith('acervo/')?-6:sh.startsWith('loft/')?(glazed?-5:-3):glazed?-2:m.texture??(p.env?null:materials[finishFor[p.mat]]?.texture)??-1;
   const alpha=p.mat==='loft-glass'?.42:glazed?.38:1,key=sh+(glazed?'_g':'')+'/'+texture;
   if(!batches.has(key))batches.set(key,{shape:sh,texture,glass:alpha<1,instances:[],partIndices:[]});
   batches.get(key).partIndices.push(p.env?-1:idx);
   const level=p.guide?-3:p.trace?-2:p.env?-1:p.stage===5 && p.y<project.n*project.h?3.5:p.stage;
   batches.get(key).instances.push(...xyz,...vectors,...blue,...tint,progress,level,gray*alpha,...profile);
  }
 }
 return {batches:[...batches.values()].sort((a,b)=>a.glass-b.glass),bounds:parts.length?bounds:[-project.w/2000,project.w/2000,0,3,-project.d/2000,project.d/2000]};
}
export const vertex=`
precision highp float;
layout(location=0) in vec3 pos; layout(location=1) in vec3 normal; layout(location=2) in vec2 tex;
layout(location=3) in vec3 center; layout(location=4) in vec3 ex; layout(location=5) in vec3 ey; layout(location=6) in vec3 ez;
layout(location=7) in vec3 blueprint; layout(location=8) in vec3 natural; layout(location=9) in vec3 meta;
layout(location=10) in vec3 profile;
uniform vec3 rightV,upV,forwardV,target; uniform vec2 scaleV;
uniform float panoramaLens;
uniform float build,explode,cut,environment,colors;
uniform vec3 refRight,refUp,refForward,refTarget; uniform vec2 refScale;
out vec2 photoUV; out float photoFacing;
flat out vec3 natv; out vec3 wn; out vec3 vViewDir;
out vec2 uv; out vec3 base; out float opacity; out float worldY; flat out float isEnv; flat out float isMesh;
out vec2 materialUV;
out vec3 lightSpace,worldPosition;
uniform vec3 sunRight,sunUp,sunDepth,sunTarget;
out vec2 paneXY;
flat out float atlasSlot,finishSlot;
void main(){
 vec3 localPos=pos;
 vec3 localNormal=normal;
 if(profile.z==1.){
  float slope=mix(profile.x,profile.y,pos.z+.5);
  localPos.z+=pos.x*slope;localNormal.x-=normal.z*slope;
 }else if(profile.z==2.){
  float slope=mix(profile.x,profile.y,pos.x+.5);
  localPos.x+=pos.z*slope;localNormal.z-=normal.x*slope;
 }
 vec3 v=center+ex*localPos.x+ey*localPos.y+ez*localPos.z;
 isEnv=meta.y<0.0?1.0:0.0;
 isMesh=tex.x<0.0?1.0:0.0;
 float lift=meta.y>=4.0?explode:0.0;
 worldPosition=v;
 worldY=v.y;
 float enter=isEnv>0.5?1.0:clamp((build-meta.x)*14.0,0.0,1.0);
 v.y+=lift+(1.0-enter)*1.4;
 vec3 rel=v-target;
 gl_Position=vec4(dot(rel,rightV)*scaleV.x,dot(rel,upV)*scaleV.y,-dot(rel,forwardV)/(900.0+12.0/min(scaleV.x,scaleV.y)),1.0);
 if(panoramaLens>0.0){
  float depth=-dot(rel,forwardV);
  gl_Position=vec4(dot(rel,rightV)*scaleV.x,dot(rel,upV)*scaleV.y,depth*1.000002-0.02000002,depth);
 }
 if((enter<=0.0)||(isEnv>0.5&&environment<0.5)||(meta.y == -2. && build>2.15)||(meta.y == -3. && colors>.5)) gl_Position=vec4(2.,2.,2.,1.);
 vec3 pr=v-refTarget;
 photoUV=vec2(dot(pr,refRight)*refScale.x,dot(pr,refUp)*refScale.y)*.5+.5;
 photoUV.y=1.0-photoUV.y;
 atlasSlot=floor(tex.x/256.)-1.;finishSlot=tex.x< -1.5?-tex.x-1.:0.;
 uv=atlasSlot>=0.?vec2(tex.x-(atlasSlot+1.)*256.-128.,tex.y):max(tex,vec2(0.));
 if(tex.x<0.)uv=vec2(.5);
 vec3 fromSunTarget=v-sunTarget;
 lightSpace=vec3(dot(fromSunTarget,sunRight),dot(fromSunTarget,sunUp),dot(fromSunTarget,sunDepth))*.5+.5;
 vec3 dims=pos*vec3(length(ex),length(ey),length(ez));
 materialUV=abs(normal.y)>.6?dims.xz:abs(normal.z)>.6?dims.xy:dims.zy;
 vec3 n=normalize(localNormal.x*normalize(ex)/length(ex)+localNormal.y*normalize(ey)/length(ey)+localNormal.z*normalize(ez)/length(ez));
 paneXY=vec2(abs(normal.z)>.6?dims.x:dims.z,dims.y)+.5*vec2(abs(normal.z)>.6?length(ex):length(ez),length(ey));
 photoFacing=smoothstep(.02,.25,dot(n,refForward));
 natv=natural; wn=n; vViewDir=panoramaLens>0.?target-v:forwardV;
 vec3 Lkey=normalize(vec3(-.38,.88,.52));
 vec3 Lfill=normalize(vec3(.62,.40,-.48));
 vec3 Lrim=normalize(vec3(.12,.55,-.82));
 float hemi=.5+.5*n.y;
 float ao=.90+.10*clamp((v.y+.6)/6.0,0.0,1.0);
 float light=(.64+.23*max(dot(n,Lkey),0.)+.08*max(dot(n,Lfill),0.)+.04*max(dot(n,Lrim),0.)+.06*hemi)*ao;
 vec3 tint=natural;
 if(tex.x< -1.5){
  int slot=int(-tex.x-1.0);
  const vec3 finishes[11]=vec3[11](
   vec3(.69,.50,.32),vec3(.47,.32,.20),vec3(.88,.84,.76),vec3(.95,.93,.89),vec3(.74,.79,.81),
   vec3(.19,.20,.22),vec3(.86,.81,.73),vec3(.36,.55,.31),vec3(.74,.86,.90),vec3(.99,.88,.62),vec3(.93,.92,.89)
  );
  tint=finishes[clamp(slot-1,0,10)];
 }
 vec3 daylight=vec3(.49,.54,.59)+vec3(.46,.415,.345)*max(dot(n,Lkey),0.)+.11*hemi;
 base=mix(blueprint*light,tint*daylight,colors);
 opacity=meta.z;
}`;
export const fragment=`
precision highp float;
in vec2 uv; in vec3 base; in float opacity; in float worldY; flat in float isEnv; flat in float isMesh;
uniform float cut; uniform vec4 roomClip; out vec4 fragColor;
in vec2 photoUV; in float photoFacing; uniform float real; uniform sampler2D photo;
flat in vec3 natv; in vec3 wn; in vec3 vViewDir; uniform highp sampler2DArray realTex; uniform float photoMix;
// Camadas de saida/flow/texturas (00..09) e o tamanho real de cada amostra em metros.
const float TILE[10]=float[10](2.0,1.0,3.6,1.2,9.0,4.0,1.6,2.4,1.0,6.0);
uniform float layer,colors;
int realLayer(vec3 c,vec3 n){
 if(layer==-2.)return 2;
 if(isEnv>.5){if(abs(n.y)<.5)return 4;return worldY<1.5&&c.r<.72?9:5;}
 const vec3 P[6]=vec3[6](vec3(.44,.57,.66),vec3(.80,.86,.89),vec3(.51,.62,.57),vec3(.67,.57,.47),vec3(.84,.80,.73),vec3(.45,.62,.64));
 const int L[6]=int[6](1,0,3,6,7,8);
 int best=0;float d=9.;for(int i=0;i<6;i++){float e=distance(c,P[i]);if(e<d){d=e;best=i;}}
 return L[best];
}
in vec2 materialUV,paneXY; flat in float atlasSlot,finishSlot;
uniform highp sampler2DArray albedos;
uniform highp sampler2D loftAtlas,sunMap,furnitureAtlas,furnitureDetail;
uniform float hasSun,sunBias;
in vec3 lightSpace,worldPosition;
float sunlight(float incidence){
 if(hasSun<.5||any(lessThan(lightSpace,vec3(0.)))||any(greaterThan(lightSpace,vec3(1.))))return 1.;
 vec2 texel=1./vec2(textureSize(sunMap,0));
 // Compara cada texel na profundidade do plano receptor (inclusive pisos rasantes).
 vec3 dx=dFdx(lightSpace),dy=dFdy(lightSpace);
 float det=dx.x*dy.y-dx.y*dy.x;
 vec2 slope=abs(det)>1e-15?vec2(dx.z*dy.y-dy.z*dx.y,dx.x*dy.z-dy.x*dx.z)/det:vec2(0.);
 vec2 pixel=lightSpace.xy/texel-.5,origin=floor(pixel+.5);
 float lit=0.,weight=0.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
  vec2 delta=origin+vec2(i,j)-pixel;
  vec2 st=lightSpace.xy+delta*texel;
  float depth=lightSpace.z+dot(delta*texel,slope)-sunBias*(1.+2.*(1.-incidence));
  float w=max(0.,1.5-abs(delta.x))*max(0.,1.5-abs(delta.y));
  lit+=w*step(depth,texture(sunMap,st).r);weight+=w;
 }
 return lit/weight;
}
float mullion(float x,float pitch){
 float dist=abs(fract(x/pitch+.5)-.5)*pitch;
 float blur=max(.004,fwidth(x));
 return (1.-smoothstep(.021-blur*.5,.021+blur*.5,dist))*(1.-smoothstep(.06,.55,blur));
}
void main(){
 if(isEnv<0.5 && worldY>cut)discard;
 if(roomClip.y>roomClip.x && isEnv<.5 && (worldPosition.x<roomClip.x||worldPosition.x>roomClip.y||worldPosition.z<roomClip.z||worldPosition.z>roomClip.w))discard;
 vec2 tuv=min(uv,1.-uv)/max(fwidth(uv),vec2(.00001));
 float edge=isMesh>.5||atlasSlot>=0.?1.0:smoothstep(.08,.78,min(tuv.x,tuv.y));
 float strength=isEnv>.5?.14:mix(.42,.12,colors);
 vec3 shade=mix(base*(1.-strength),base,edge);
 if(layer>=0.0 && colors>.01)shade*=mix(1.0,.52+.80*texture(albedos,vec3(materialUV,layer)).r,colors);
 vec3 N=normalize(wn);
 vec3 V=normalize(vViewDir);
 vec3 Lkey=normalize(vec3(-.38,.88,.52));
 vec3 H=normalize(Lkey+V);
 float ndotv=clamp(dot(N,V),0.0,1.0);
 float fresnel=pow(1.0-ndotv,3.0);
 float spec=pow(max(dot(N,H),0.0),layer==-2.?48.0:24.0);
 float alpha=opacity;
 if(finishSlot>0. && colors>.01){
  // Veio e trama em escala métrica também nas camas, banquetas e armários do acervo inicial.
  if(finishSlot<=4.){
   float wood=step(finishSlot,2.);
   float sampleLayer=mix(${textureNames.indexOf('acTecido')}.,${textureNames.indexOf('acMadeira')}.,wood);
   float relief=texture(albedos,vec3(materialUV*mix(3.,1.6,wood),sampleLayer)).r-.61;
   shade*=1.+relief*mix(.57,.94,wood)*colors;
   shade+=vec3(.97,.91,.83)*colors*(.028*fresnel+.031*spec);
  }else if(finishSlot==5.||finishSlot==9.||finishSlot==11.){
   float gloss=pow(max(dot(N,H),0.),finishSlot==5.?34.:60.);
   shade+=colors*vec3(.87,.93,.96)*(.14*gloss+.036*fresnel);
  }
 }
 if(atlasSlot>=0.){
  vec2 grid=layer==-6.?vec2(${furnitureMaps.grid[0]}.,${furnitureMaps.grid[1]}.):vec2(${loftGrid[0]}.,${loftGrid[1]}.);
  vec2 tile=vec2(mod(atlasSlot,grid.x),floor(atlasSlot/grid.x));
  vec2 local=vec2(uv.x,-uv.y);
  vec2 st=(tile+clamp(fract(local),vec2(.001),vec2(.999)))/grid;
  vec2 dx=dFdx(local)/grid,dy=dFdy(local)/grid;
  vec4 surface;
  float roughness=.8;
  if(layer==-6.){
   surface=textureGrad(furnitureAtlas,st,dx,dy);
   vec3 detail=textureGrad(furnitureDetail,st,dx,dy).rgb;
   roughness=clamp(detail.b,.15,1.);
   // Base tangente reconstruída com as UVs da malha (antes da inversão vertical do atlas).
   vec3 qx=dFdx(worldPosition),qy=dFdy(worldPosition);
   vec2 ux=dFdx(uv),uy=dFdy(uv);
   vec3 px=cross(qy,N),py=cross(N,qx);
   vec3 T=px*ux.x+py*uy.x,B=px*ux.y+py*uy.y;
   float normScale=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12));
   vec2 bump=detail.rg*2.-1.;
   N=normalize((T*bump.x+B*bump.y)*normScale*.70+N*sqrt(max(.05,1.-dot(bump,bump))));
  }else surface=textureGrad(loftAtlas,st,dx,dy);
  if(surface.a<.4)discard;
  vec3 light=vec3(.52,.55,.58)+vec3(.45,.41,.34)*max(dot(N,Lkey),0.)+.10*(.5+.5*N.y);
  vec3 finish=surface.rgb*light;
  if(layer==-6.)finish+=vec3(.16,.15,.14)*pow(max(dot(N,H),0.),mix(90.,7.,roughness))*(1.-roughness*.85);
  shade=mix(base,finish,colors);
  if(layer==-5.)shade=mix(shade,vec3(.68,.80,.84),.32+.2*fresnel);
 }
 if(layer==-2.){
  vec3 R=reflect(-V,N);
  vec3 sky=mix(vec3(.37,.44,.42),vec3(.72,.84,.91),smoothstep(-.32,.55,R.y));
  shade=mix(shade,sky,colors*(.18+.49*fresnel));
  float frame=abs(N.y)<.4?mullion(paneXY.x,1.52):0.;
  shade=mix(shade,vec3(.23,.27,.28),frame*colors*.87);
  alpha=mix(opacity,min(1.,opacity*2.4),frame*colors);
  shade+=vec3(.86,.95,1.0)*(.20*fresnel+.32*spec);
 }else if(isEnv<.5){
  shade+=vec3(1.0,.98,.94)*(.038*spec+.022*fresnel*max(N.y,0.0));
 }
 float direct=sunlight(max(dot(N,Lkey),0.));
 vec3 shadowTint=mix(vec3(.62,.69,.77),vec3(1.),direct);
 shade*=mix(vec3(1.),shadowTint,colors);
 if(real>0.0&&atlasSlot<0.&&finishSlot==0.){
  int li=realLayer(natv,wn);
  vec3 m=texture(realTex,vec3(materialUV/TILE[li],float(li))).rgb;
  float lit=.78+.22*max(dot(N,Lkey),0.);
  vec3 rc=m*lit*(.91+.09*edge)+vec3(1.0)*(.04*spec);
  float pw=photoMix*(isEnv>.5?.85:photoFacing*.92+.08);
  if(pw>0.0)rc=mix(rc,texture(photo,clamp(photoUV,0.0,1.0)).rgb*(.88+.12*edge),pw);
  shade=mix(shade,rc*mix(shadowTint,vec3(1.),pw),real);
  fragColor=vec4(shade,li==2?mix(opacity,.86,real):max(opacity,real));return;
 }
 fragColor=vec4(shade,alpha);
}`;
export function sunCamera(bounds,lift=0){
 const area=[...bounds];area[3]+=lift;
 const cam=camera(area,Math.atan2(-.38,.52),Math.atan2(.88,Math.hypot(.38,.52)),.88,1);
 const depth=900+12/Math.min(...cam.scaleV);
 return {cam,sunTarget:cam.target,sunRight:cam.rightV.map(v=>v*cam.scaleV[0]),sunUp:cam.upV.map(v=>v*cam.scaleV[1]),sunDepth:cam.forwardV.map(v=>-v/depth),sunBias:Math.max(.002,1/cam.scaleV[0]/1536)*.5/depth};
}
export function camera(bounds,az,el,zoom,aspect,minSize=3){
 const [l,r,b,t,f,k]=bounds,W=r-l,H=t-b,D=k-f,c=Math.cos(az),s=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
 const target=[(l+r)/2,(b+t)/2,(f+k)/2];
 const size=Math.max((W*Math.abs(c)+D*Math.abs(s))/aspect, (W*Math.abs(s)+D*Math.abs(c))*Math.abs(se)+H*Math.abs(ce),minSize)*1.21/zoom;
 return {rightV:[c,0,-s],upV:[-s*se,ce,-c*se],forwardV:[s*ce,se,c*ce],target,scaleV:[2/(size*aspect),2/size]};
}
