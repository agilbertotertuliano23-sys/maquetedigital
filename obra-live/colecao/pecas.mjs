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
  const m=materials[mat];return box(mat,5,m.name,x,y,z,Math.max(20,Math.round(m.w*scale)),Math.max(20,Math.round(m.h*scale)),Math.max(20,Math.round(m.d*scale)),{ry:angle});
 }
 function living(x,y,z,w,d,large=false){
  const compact=w<6800,tableScale=compact?.68:.92;
  const rugW=Math.max(1800,Math.round(w*(compact?.48:.44))),rugD=Math.max(1400,Math.round(d*(compact?.58:.62)));
  box('hfTapete',2,'Tapete da sala de estar',x-w*.22,y,z-d*.04,rugW,18,rugD);
  item('hfSofa',x-w*.24,y,z-d*.22,0,compact?.86:1);
  if(!compact)item('hfSofaMod',x-w*.38,y,z-d*.03,90,.88);
  item(large?'hfMesaVidro':'hfCentro',x-w*.22,y,z+d*.05,0,compact?.58:.78);
  item('hfRackTV',x-w*.22,y,z+d*.36,180,compact?.72:.92);
  item('hfApoio',x-w*.04,y,z-d*.24,0,.78);
  item('hfPlanta',x-w*.43,y,z+d*.33,0,compact?.75:.92);
  item('hfMesa',x+w*.24,y,z+d*.06,compact?90:0,tableScale);
  for(const a of [-1,1]){
   if(compact)item('hfCadeira',x+w*.24+a*640,y,z+d*.06,a>0?90:-90,.86);
   else{
    for(const dx of [-520,520])item('hfCadeira',x+w*.24+dx,y,z+d*.06+a*760,a>0?180:0,.92);
    item('hfCadeira',x+w*.24+a*1080,y,z+d*.06,a>0?90:-90,.92);
   }
  }
  if(large){
   item('hfPoltrona',x-w*.05,y,z-d*.02,65,.92);
   item('hfAparador',x+w*.24,y,z-d*.36,0,.88);
   item('hfEspada',x+w*.43,y,z-d*.35,0,.85);
  }
 }
 function bed(x,y,z,w,d,double=true){
  const rugW=Math.max(1500,Math.round(w*.52)),rugD=Math.max(1400,Math.round(d*.54));
  box('hfTapete',2,'Tapete do dormitório',x-w*.08,y,z+120,rugW,16,rugD);
  item(double?'hfCasal':'hfSolteiro',x-w*.08,y,z);
  item('hfCriado',x-w*.08-(double?1220:900),y,z-620,0,.85);
  if(double&&w>=3800)item('hfCriado',x-w*.08+1220,y,z-620,0,.85);
  item('hfArmario',x-w*.36,y,z+d*.34,180,Math.min(1,w/4800));
  if(w>=4200){
   item('hfEscrivaninha',x+w*.12,y,z+d*.34,180,.78);
   item('hfCadeira',x+w*.12,y,z+d*.18,0,.82);
  }
  item('hfEspada',x-w*.40,y,z-d*.34,0,.80);
  box('parede',3,'Divisória da suíte',x+w*.24,y,z-d*.06,Math.max(1200,Math.round(d*.76)),2350,90,{ry:90});
  item('hfCuba',x+w*.36,y,z+d*.26,90,.88);
  item('hfVaso',x+w*.38,y,z-d*.02,-90,.88);
  item('hfBox',x+w*.36,y,z-d*.30,0,.82);
 }
 function kitchen(x,y,z,w,d,island=true){
  const s=Math.min(1,Math.max(.68,w/4200));
  item('hfFrigo',x-w*.34,y,z-d*.32,0,s);
  item('hfPia',x+w*.02,y,z-d*.34,0,s);
  item('hfCubaInox',x-w*.05,y+440,z-d*.33,0,s*.88);
  item('hfCooktop',x+w*.24,y+860,z-d*.33,0,s*.86);
  if(w>=3600)item('hfLavadora',x+w*.38,y,z-d*.32,0,s*.88);
  if(island&&d>=2500){
   box('hfMarmore',5,'Ilha gourmet em mármore',x+w*.04,y,z+d*.12,Math.max(1200,Math.round(w*.52)),900,760);
   for(const k of [-1,0,1])item('hfBanqueta',x+w*.04+k*Math.round(w*.15),y,z+d*.32,180,s*.86);
  }
 }
 function bath(x,y,z,w,d,withTub=false){
  const s=Math.min(1,Math.max(.68,Math.min(w,d)/2400));
  item('hfBox',x-w*.30,y,z-d*.24,0,s*.86);
  item('hfVaso',x+w*.04,y,z-d*.28,0,s*.88);
  item('hfCuba',x+w*.32,y,z-d*.28,0,s*.88);
  if(withTub&&d>=2400)item('hfBanheira',x,y,z+d*.24,0,s*.88);
 }
 function terrace(x,y,z,w,d,withSunbeds=true){
  const s=Math.min(1,Math.max(.7,w/4800));
  for(const side of [-1,1]){
   item('hfPoltronaExt',x+side*w*.20,y,z-d*.05,side<0?20:-20,s*.88);
   box('canteiro',5,'Floreira da varanda',x+side*w*.36,y,z+d*.36,Math.max(800,Math.round(w*.24)),420,440);
   item('hfSamambaia',x+side*w*.36,y+320,z+d*.36,side*35,s*.85);
  }
  item('hfCentroCirc',x,y,z+d*.02,0,s*.78);
  item('hfPalmeira',x-w*.44,y,z-d*.20,0,s*.85);
  if(withSunbeds&&w>=5400)for(const side of [-1,1])item('hfEspreg',x+side*w*.32,y,z-d*.12,0,s*.85);
 }
 function apartmentUnit(x,y,z,w,d){
  const W=Math.max(6400,w),D=Math.max(4600,d);
  box('hfCarvalho',2,'Piso da unidade modelo',x,y-35,z,W,35,D);
  box('parede',3,'Divisória central da unidade',x+W*.06,y,z-D*.12,Math.round(D*.68),2350,95,{ry:90});
  box('parede',3,'Divisória de cozinha e banho',x+W*.27,y,z+D*.04,Math.round(W*.42),2350,95);
  living(x-W*.20,y,z+D*.06,Math.round(W*.52),Math.round(D*.68),W>=8600);
  kitchen(x-W*.02,y,z-D*.30,Math.round(W*.38),Math.round(D*.32),D>=5200);
  bed(x+W*.28,y,z-D*.16,Math.round(W*.38),Math.round(D*.56),true);
  terrace(x-W*.16,y,z+D*.42,Math.round(W*.56),Math.round(D*.18),false);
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
 return {box,bar,slab,pole,ringBeam,grid,screen,front,room,item,living,bed,kitchen,bath,terrace,apartmentUnit,pitched,steps};
}
