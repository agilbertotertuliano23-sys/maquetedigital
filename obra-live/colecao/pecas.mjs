import {materials} from '../catalogo.mjs';
export const tau=Math.PI*2;
export function kit(b){
 const {add,bar}=b;
 const box=(m,s,l,x,y,z,w,h,d,opts={})=>add(m,s,l,x,y,z,w,h,d,opts);
 const slab=(x,y,z,w,d,stage=2,mat='laje',h=200)=>box(mat,stage,'Placa horizontal',x,y,z,w,h,d);
 function pole(x,y,z,r,h,mat='pilar'){
  if(materials[mat].measure==='m')return box(mat,1,'Apoio vertical',x,y,z,h,r,r,{rz:90,y:y+h/2});
  return box(mat,1,'Apoio vertical',x,y,z,r,h,r);
 }
 function ringBeam(mat,s,label,rx,rz,y,height,width,segments=36,cx=0,cz=0){
  for(let i=0;i<segments;i++){
   const a=tau*i/segments,c=tau*(i+1)/segments;
   bar(mat,s,label,[cx+rx*Math.cos(a),y,cz+rz*Math.sin(a)],[cx+rx*Math.cos(c),y,cz+rz*Math.sin(c)],height,width);
  }
 }
 function grid(x,y,z,w,d,h,n=3,mat='pilar'){
  const section=Math.min(400,w*.05,d*.06);
  for(let i=0;i<=n;i++)for(const side of [-1,1])pole(x+(i/n-.5)*(w-section),y,z+side*(d-section)/2,section,h,mat);
 }
 function screen(x,y,z,w,h,d,opts={}){
  const {mat='vidro',angle=0,label='Faixa de fachada'}=opts;
  return box(mat,3,label,x,y,z,w,h,d,{ry:angle,...(opts.color?{color:opts.color}:{})});
 }
 function front(x,y,z,w,h,mat,door=false){
  const opening=Math.min(w*.68,Math.max(1200,w-720)),side=(w-opening)/2,sill=door?0:Math.min(800,h*.24),head=Math.max(sill+400,h*.81);
  for(const sign of [-1,1])screen(x+sign*(opening+side)/2,y,z,side,h,120,{mat});
  if(sill)screen(x,y,z,opening,sill,120,{mat});
  screen(x,y+head,z,opening,h-head,120,{mat});
  screen(x,y+sill,z,opening,head-sill,door?55:16,{mat:door?'porta':'vidro'});
 }
 function room(x,y,z,w,d,h,mat='hfCedro',bays=3){
  screen(x,y,z-d/2,w,h,130,{mat});
  for(const s of [-1,1])screen(x+s*w/2,y,z,d-130,h,130,{mat,angle:90});
  for(let i=0;i<bays;i++)front(x+((i+.5)/bays-.5)*w,y,z+d/2,w/bays,h,mat,i===0);
 }
 function item(mat,x,y,z,angle=0,scale=1){
  const m=materials[mat];return box(mat,5,m.name,x,y,z,m.w*scale,m.h*scale,m.d*scale,{ry:angle});
 }
 function living(x,y,z,w,d,large=false){
  const compact=w<6800,tableScale=compact?.66:.9;
  item('hfSofa',x-w*.24,y,z-d*.21,0,compact?.85:1);item('hfCentro',x-w*.24,y,z+d*.075,0,compact?.57:.74);
  item('hfMesa',x+w*.25,y,z+d*.10,compact?90:0,tableScale);
  for(const a of [-1,1]){
   if(compact)item('hfCadeira',x+w*.25+a*650,y,z+d*.10,a>0?90:-90,.86);
   else item('hfCadeira',x+w*.25,y,z+d*.10+a*780,a>0?180:0);
  }
  if(large)item('hfPoltrona',x-w*.04,y,z-d*.04,75);
 }
 function bed(x,y,z,w,d,double=true){
  item(double?'hfCasal':'hfSolteiro',x,y,z);
  item('hfCriado',x-(double?1250:920),y,z-630,0,.85);
  box('parede',3,'Divisória do dormitório',x+w*.45,y,z-d*.10, Math.max(900,d*.60),2400,90,{ry:90});
  item('hfCuba',x+w*.32,y,z+d*.28,90);
 }
 function pitched(x,y,z,w,d,rise,over=450,mat='telha'){
  for(const side of [-1,1]){
   const half=d/2+over;
   box(mat,4,'Água de telhado',x,y+rise/2,z+side*half/2,w+2*over,80,Math.hypot(half,rise),{rx:side*Math.atan2(rise,half)*180/Math.PI,color:over>1000?'#866b58':'#88928f'});
  }
 }
 function steps(x,y,z,w,height,run,count=8){
  for(let i=0;i<count;i++)box('degrau',2,'Degrau de acesso',x,y+(i+.5)*height/count-50,z+(i+.5)*run/count,w,100,Math.abs(run/count));
 }
 return {box,bar,slab,pole,ringBeam,grid,screen,front,room,item,living,bed,pitched,steps};
}

