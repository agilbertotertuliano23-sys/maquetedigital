import {kit,tau} from './pecas.mjs';
export function buildings(b,p){
 const {id,w,d,n,h}=p,{box,slab,grid,screen,living,ringBeam,item}=kit(b);
 const deck=(x,y,z,W,D)=>slab(x,y,z,W,D,2,'hfIpe',120);
 const top=n*h;
 slab(0,-450,0,w,d,0,'radier',450);
 if(id==='dort'){
  for(let j=0;j<n;j++)for(let i=0;i<12;i++){
   if(!j&&(i===5||i===6))continue;
   const x=((i+.5)/12-.5)*w,z=Math.sin(i/11*Math.PI)*5400+((i+j)%2)*1550-3300,W=w/12,D=d*.64,y=j*h;
   slab(x,y,z,W,D);screen(x,y+200,z+D/2,W-350,h-330,18);
   for(const s of [-1,1])screen(x+s*(W-100)/2,y+200,z,D,h-200,100,{mat:'hfCedro',angle:90});
   screen(x,y+200,z-D/2,W,h-200,120,{mat:'hfCedro'});
   if(j===n-1)slab(x,(j+1)*h,z,W,D,4,'deck',110);
  }living(-w*.37,200,0,5500,6500);return;
 }
 if(id==='borda'){
  const thick=6200;
  for(let k=0;k<n;k++){
   const y=k*h;
   for(const s of [-1,1]){
    slab(0,y,s*(d-thick)/2,w,thick,2,'hfCereja',170);slab(s*(w-thick)/2,y,0,thick,d-2*thick,2,'hfCereja',170);
    for(let i=0;i<6;i++)screen((i-2.5)*w/6,y+170,s*d/2,w/6-190,h-250,100,{mat:i%2?'hfCedro':'vidro'});
    for(let i=0;i<4;i++)screen(s*w/2,y+170,(i-1.5)*d/4,d/4-120,h-250,90,{angle:90,mat:i%2?'vidro':'hfCedro'});
    deck(0,y,s*(d/2-thick-700),w-2*thick,1400);
    box('guarda',3,'Galeria do pátio',0,y+1120,s*(d/2-thick-1400),w-2*thick,80,75);
   }
   grid(0,y,0,w-400,d-400,h,6,'pilarMad');
  }box('vidroT',4,'Lanternim sobre o pátio',0,top+.1,0,w-2*thick,60,d-2*thick);living(0,170,d*.36,8200,4500);return;
 }
 if(id==='nemausus'){
  for(const s of [-1,1])for(let k=0;k<n;k++){
   const z=s*d*.31,D=d*.31,y=3000+k*h;
   if(!k)grid(0,0,z,w-1100,D-900,3000,10);
   slab(0,y,z,w,D);screen(0,y+200,z-s*D/2,w,h-200,75,{mat:'hfAluminio'});
   for(let i=0;i<13;i++)screen((i-6)*w/13,y+250,z+s*D/2,w/13-130,h-350,30);
   deck(0,y,z+s*(D/2+1150),w,2300);box('guarda',3,'Guarda da galeria',0,y+1100,z+s*(D/2+2200),w,80,80);
   b.bar('aco',2,'Escada externa',[-w/2+4000,y,z+s*D*.7],[-w/2+9000,y+h,z+s*D*.7],180,1250);
   if(k===n-1)slab(0,y+h,z,w+500,D+500,4);
  }return;
 }
 if(id==='grandparc'||id==='unite'){
  const pilot=id==='unite'?5200:0;
  if(pilot)grid(0,0,0,w-3600,d-3500,pilot,13);
  for(let k=0;k<n;k++){
   const y=pilot+k*h;
   slab(0,y,0,w,d);for(const s of [-1,1]){
    for(let i=0;i<16;i++){
     const x=(i-7.5)*w/16;
     screen(x,y+200,s*(d/2-1600),w/16-280,h-230,20);
     if(id==='unite')screen(x-w/32+120,y+240,s*(d/2-700),1650,h-300,150,{angle:90,mat:'hfConcreto',color:['#ce9d54','#bf6d58','#588a8e'][(i+k)%3]});
     else if(s===1)screen(x,y+1100,d/2+1700,w/16-85,h-1260,30,{mat:'policarb'});
    }
   }
   if(id==='grandparc')deck(0,y,d/2+900,w,1850);
   for(const s of [-1,1])screen(s*w/2,y+150,0,d,h-150,160,{angle:90,mat:'hfConcreto'});
  }
  slab(0,pilot+top,0,w,d,4);if(pilot){box('tamb',4,'Volume de cobertura',w*.2,pilot+top+200,0,9000,6500,6500);box('modulo',4,'Equipamento coletivo',-w*.28,pilot+top+200,0,16000,4500,9000)}
  living(0,pilot+200,d*.28,9500,5000,true);return;
 }
 if(id==='mountain'){
  for(let i=0;i<8;i++)for(let j=0;j<6;j++){
   const x=(i-3.5)*w/8,z=(j-2.5)*d/6,level=1+Math.floor((i+j)*.55),y=level*h;
   grid(x,0,z,w/8-650,d/6-650,y,1);slab(x,y,z,w/8,d/6);
   box('modulo',3,'Unidade escalonada',x,y+200,z-d/6*.16,w/8-350,h-200,d/6*.59,{color:'#b7926e'});
   screen(x,y+350,z+d/6*.14,w/8-800,h-550,35);
   deck(x,y+202,z+d/6*.33,w/8-200,d/6*.3);
   box('canteiro',5,'Jardim privado',x,y+325,z+d/6*.46,w/8-300,620,570);
   slab(x,y+h,z-d/6*.16,w/8,d/6*.6,4);
  }return;
 }
 if(id==='oito'){
  const path=[[-.48,-.4],[-.24,-.46],[0,-.09],[.24,-.46],[.48,-.40],[.48,.42],[.23,.46],[0,.09],[-.23,.46],[-.48,.4]];
  path.forEach(([a,c],i)=>{
   const [u,v]=path[(i+1)%path.length],len=Math.hypot((u-a)*w,(v-c)*d),rot=-Math.atan2((v-c)*d,(u-a)*w)*180/Math.PI,num=Math.ceil(len/6500);
   for(let j=0;j<num;j++){
    const t=(j+.5)/num,x=(a+(u-a)*t)*w,z=(c+(v-c)*t)*d,N=Math.max(2,Math.round(2+8*(x/w+.5)));
    for(let k=0;k<N;k++){
     box('laje',2,'Trecho da fita',x,k*h,z,len/num+60,190,8400,{ry:rot});
     box('modulo',3,'Ala residencial',x,k*h+190,z,len/num-160,h-230,7500,{ry:rot,color:'#9faeb1'});
    }
    box('deck',4,'Passeio elevado',x,N*h,z,len/num+60,125,8300,{ry:rot});
   }
  });return;
 }
 if(id==='aqua'){
  for(let k=0;k<n;k++){
   const y=k*h;
   box('modulo',3,'Núcleo envidraçado',0,y,0,w*.86,h,d*.80,{color:'#7194a0'});
   const strips=9;
   for(let i=0;i<strips;i++){
    const x=((i+.5)/strips-.5)*w,front=d/2+2100*Math.sin(i*.7+k*.16),back=-d/2+2000*Math.sin(i*.83-k*.11);
    slab(x,y,(front+back)/2,w/strips,front-back,2,'laje',230);
   }
  }slab(0,top,0,w*.88,d*.82,4);return;
 }
 for(let k=0;k<n;k++){
  const t=k/n,leon=id==='leonard',y=k*h;
  const W=leon?w*(.83+.16*Math.sin(k*1.2)):w*(1-.36*Math.floor(t*t*7)/7);
  const D=leon?d*(.9+.08*Math.cos(k*.94)):d*(1-.72*Math.floor(t*t*12)/12);
  const x=leon?Math.sin(k*1.74)*(650+t*t*2500):0,z=leon?Math.cos(k*.92)*1400:(d-D)/2;
  slab(x,y,z,W,D,2,'laje',300);box('modulo',3,'Fachada envidraçada',x,y+300,z,W*.93,h-300,D*.93,{color:'#7896a3'});
  if(!leon)for(const s of [-1,1])for(let j=0;j<5;j++)screen(x+s*W*.47,y+300,z+(j-2)*D/5,D/6,h-300,220,{angle:90,mat:'hfTijolo'});
  if(k===n-1)slab(x,y+h,z,W,D,4);
 }
 if(id==='steinway')box('hfPedra',3,'Embasamento histórico',0,0,-d*.54,w*1.5,14500,d*.49);
}

