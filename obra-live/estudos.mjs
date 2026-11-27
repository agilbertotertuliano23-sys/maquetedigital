import {stairs,floorStrips} from './geometria.mjs';
export function study(b,p){
 const {add,bar,footing}=b,{id,w,d,h}=p;
 const slab=150, top=slab+h;
 const put=(mat,stage,title,x,y,z,W,H,D,opt)=>add(mat,stage,title,x,y,z,W,H,D,opt);
 const floor=(x,z,W,D,y=0,mat='radier')=>put(mat,0,'Base do módulo',x,y,z,W,slab,D);
 function grid(x,z,W,D,height,bays=3,material='pilarMad'){
  for(let i=0;i<=bays;i++)for(const sign of [-1,1]){
   const xx=x-W/2+i*W/bays,zz=z+sign*(D/2-100);
   footing(xx,zz,800);put(material,1,'Apoio do pórtico',xx,slab,zz,180,height,180);
  }
  for(const sign of [-1,1])put('vigaMad',1,'Frechal lateral',x,slab+height-230,z+sign*(D/2-100),W-180,230,145);
 }
 // Cobertura por águas. Larguras de corte são comprimentos na superfície inclinada.
 function roof(x,z,W,D,eave,rise,mat='telha',mode='gable',over=450){
  const n=mode==='shed'?1:2, span=(D+over*2)/n, length=Math.hypot(span,rise);
  for(let j=0;j<n;j++){
   const slope=(j===0?1:-1)*(mode==='valley'?-1:1);
   const cz=z-(D+2*over)/2+span*(j+.5);
   const count=Math.ceil((W+2*over)/1100), pw=(W+2*over)/count;
   for(let i=0;i<count;i++)put(mat,4,'Faixa de cobertura',x+pw*(i+.5)-(W+2*over)/2,eave+rise/2,cz,pw,materialsThickness(mat),length,{rx:-slope*Math.atan2(rise,span)*180/Math.PI});
   for(let i=0;i<=Math.floor(W/1900);i++){
    const xx=x-W/2+i*W/Math.floor(W/1900);
    bar('caibro',1,'Caibro inclinado',[xx,eave+(slope>0?0:rise)-65,cz-span/2],[xx,eave+(slope>0?rise:0)-65,cz+span/2],115,65);
   }
  }
 }
 function wall(mat,x,z,L,H,angle=0,opening=0,y=slab){
  const depth=mat==='vidro'?16:mat==='taipa'?300:mat==='policarb'?20:120;
  const chunk=(offset,len,yy,hh)=>put(mat,3,'Vedação '+p.name,x+Math.cos(angle)*offset,yy,z-Math.sin(angle)*offset,len,hh,depth,{ry:angle*180/Math.PI});
  if(['alvenaria','cedro','fibro','clt'].includes(mat)&&L>3800){
   const count=Math.max(2,Math.round(L/2100)),bay=L/count;
   for(let i=0;i<count;i++){
    const u=(i+.5)*bay-L/2,door=opening&&i===Math.floor(count/2);
    const gap=Math.round(Math.min(bay*.68,door?opening:1520)),pier=(bay-gap)/2;
    const sill=door?0:840,head=door?2150:Math.min(2350,H-240);
    for(const s of [-1,1])chunk(u+s*(gap+pier)/2,pier,y,H);
    if(sill)chunk(u,gap,y,sill);
    chunk(u,gap,y+head,H-head);
    const xx=x+Math.cos(angle)*u,zz=z-Math.sin(angle)*u,rot={ry:angle*180/Math.PI};
    put(door?'porta':'vidro',3,door?'Porta de acesso':'Vidro em vão descontado',xx,y+sill,zz,gap,head-sill,door?55:12,rot);
    if(!door)put('montante',3,'Perfil central da janela',xx,y+sill,zz,40,head-sill,70,rot);
   }
   return;
  }
  if(!opening){chunk(0,L,y,H);return}
  const flank=(L-opening)/2;
  for(const sign of [-1,1])chunk(sign*(opening+flank)/2,flank,y,H);
  if(H>2200)chunk(0,opening,y+2200,H-2200);
 }
 function shell(mat,x,z,W,D,H,back=mat){
  wall(mat,x,z+D/2,W,H,0,1100);wall(back,x,z-D/2,W,H);
  for(const sign of [-1,1])wall(mat,x+sign*W/2,z,D-150,H,Math.PI/2);
 }
 const seat=(x,z,len=1600,y=slab)=>put('banco',5,'Assento',x,y,z,len,450,480);
 const fixtures=(mat,xs,z)=>xs.forEach(x=>put(mat,5,'Equipamento interno',x,slab,z));
 if(id==='torre'){
  const s=215;for(let i=0;i<8;i++){
   const y=i*h;
   for(const a of [-1,1])for(const c of [-1,1]){
    const x=a*(w/2-s),z=c*(d/2-s);
    if(!i)footing(x,z,1500);
    put('aco',1,'Montante do mirante',x,y,z,h,150,150,{rz:90,y:y+h/2});
    bar('aco',1,'Diagonal de fachada',[x,y+100,z],[-x,y+h-100,z],100,80);
    if(a===1)bar('aco',1,'Diagonal transversal',[x,y+100,z],[x,y+h-100,-z],95,75);
   }
   const sign=i%2?-1:1;
   stairs(b,sign*750,-d/2+1050,y,h,d-2100,1250,22,sign<0,true);
   put('deck',2,'Patamar de retorno',0,y+h-45,sign*(d/2-535),3400,45,1070);
  }
  floorStrips(add,'deck',4,'Mirante com acesso',-w/2,w/2,-d/2,d/2,8*h,45,[-1600,0,-d/2+1070,d/2-1070]);
  for(const a of [-1,1])for(const axis of [0,1]){
   put('guarda',4,'Proteção do mirante',axis?a*w/2:0,8*h+1050,axis?0:a*d/2,w,60,60,{ry:axis*90});
   for(let j=-2;j<=2;j++)put('poste',4,'Montante de proteção',axis?a*w/2:j*w/5,8*h+45,axis?j*d/5:a*d/2,55,1005,55);
  }
  return;
 }
 if(id==='ponte'){
  for(const sign of [-1,1])for(const s of [-1,1])footing(sign*(w/2-400),s*(d/2-100),1200);
  for(const side of [-1,1]){
   const z=side*d/2;
   for(const y of [250,top])put('vigaMad',1,'Banzo contínuo',0,y,z,w,230,180);
   for(let i=0;i<6;i++){
    const x=-w/2+i*w/6;
    bar('aco',1,'Diagonal de treliça',[x,i%2?top:480,z],[x+w/6,i%2?480:top,z],160,100);
    put('poste',2,'Pendente do tabuleiro',x+150,0,z,65,1200,65);
   }
   put('guarda',3,'Corrimão',0,1200,z,w,55,65);
  }
  for(let i=0;i<100;i++)put('tabua',2,'Prancha transversal',-w/2+(i+.5)*w/100,40,0,d-120,65,w/100-4,{ry:90});
  roof(0,0,w,d,top+230,650);return;
 }
 if(id==='anfiteatro'){
  floor(0,-d*.32,w*.52,d*.27);
  put('deck',2,'Palco aberto',0,slab,-d*.32,w*.52,120,d*.27);
  for(let r=0;r<6;r++)for(let j=-3;j<=3;j++){
   const a=j*.19,rad=6200+r*1250,x=Math.sin(a)*rad,z=Math.cos(a)*rad-d*.5;
   put('sapata',0,'Apoio de arquibancada',x,-100,z,900,300+r*230,700);
   put('tabua',2,'Banco escalonado',x,200+r*230,z,rad*.18,80,550,{ry:a*180/Math.PI});
  }
  return;
 }
 if(id==='sombra'||id==='banhos'){
  const count=id==='sombra'?3:5, W=w/count-600,D=id==='sombra'?d*.54:d;
  for(let i=0;i<count;i++){
   const x=(i+.5)*w/count-w/2,z=id==='sombra'?(i%2-.5)*d*.4:0;
   floor(x,z,W,D);grid(x,z,W-250,D-200,h,1);
   if(id==='sombra'){
    for(let j=0;j<22;j++)put('ripa',4,'Lâmina de sombra',x-W/2+j*W/21,top,z,D+300,90,78,{ry:90});
    seat(x,z);
   }else{
    for(const s of [-1,1])for(let j=0;j<13;j++)put('tora',3,'Trama vertical',x-W/2+j*W/12,slab,z+s*D/2,85,h*(s===1?.6:.9),85);
    wall('cedro',x-W/2,z,D,2300,Math.PI/2);
    roof(x,z,W,D,top,500,'telha','shed',150);
    put(i<3?'vaso':'grelha',5,i<3?'Sanitário':'Área de banho',x,slab,z);
   }
  }
  return;
 }
 if(id==='museu'){
  for(const sign of [-1,1]){
   const z=sign*d*.29,D=d*.34;
   floor(0,z,w,D);grid(0,z,w-260,D-220,h,3);shell('cedro',0,z,w,D,h);roof(0,z,w,D,top,1300);
   fixtures('expositor',[-4500,-1800,1800,4500],z);
  }
  const gap=d*.24;floor(2200,0,3400,gap);put('vidroT',4,'Ligação entre galerias',2200,top-100,0,3400,25,gap);
  wall('vidro',3900,0,gap,h-100,Math.PI/2);return;
 }
 if(id==='compacta'){
  floor(0,0,w,d);grid(0,0,w-240,d-240,2*h,1);
  for(let i=0;i<2;i++){
   const y=slab+i*h;
   wall('clt',0,-d/2,w,h,0,1200,y);wall('vidro',0,d/2,w,h,0,1050,y);
   for(const s of [-1,1])wall('cedro',s*w/2,0,d-180,h,Math.PI/2,1000,y);
  }
  floorStrips(add,'laje',2,'Piso com caixa da escada',-w/2,w/2,-d/2,d/2,slab+h-150,150,[350,1550,-1800,1800]);
  stairs(b,950,-1800,slab,h,3600,1070,16,false,true);
  roof(0,0,w,d,slab+2*h,1000,'telha','shed');return;
 }
 floor(0,0,w,d);
 const bays=id==='bombeiros'?3:Math.max(2,Math.round(w/3700));
 grid(0,0,w-240,d-160,h,bays);
 switch(id){
 case 'biblioteca':
  shell('alvenaria',0,0,w,d,h);floor(w*.19,-d*.71,w*.56,d*.40,0,'deck');
  fixtures('estante',[-4200,-2300,-400,1500,3400],-1700);seat(w*.2,-d*.72);
  roof(0,0,w,d,top,400,'sanduiche','shed');break;
 case 'bombeiros':
  wall('policarb',0,-d/2,w,h);
  for(const s of [-1,1]){
   wall('policarb',s*w/2,0,d,h,Math.PI/2);
   for(let j=0;j<28;j++)put('ripa',3,'Brise vertical',s*(w/2+125),slab+h*.5-32,-d/2+j*d/27,h,65,70,{rz:90});
  }
  for(let i=0;i<3;i++)put('portao',3,'Vão para viatura '+(i+1),(i-1)*w/3,slab,d/2,w/3-500,3800,90);
  put('deck',2,'Mezanino de ensino',0,3250,-d*.30,w-500,140,d*.35);roof(0,0,w,d,top,1500);break;
 case 'prefeitura':
  for(let i=0;i<17;i++)for(const sign of [-1,1]){
   if(sign===1&&i<11){for(const s of [-1,1])put('vigaMad',3,'Parede de madeira empilhada',s*(w+1400)/4,slab+i*200,d/2,(w-1400)/2,200,200)}
   else put('vigaMad',3,'Parede de madeira empilhada',0,slab+i*200,sign*d/2,w,200,200);
  }
  for(const s of [-1,1])wall('clt',s*w/2,0,d-400,h,Math.PI/2,1300);
  roof(0,0,w,d,top,1250,'telha','gable',1300);fixtures('mesa',[-4400,0,4400],0);break;
 case 'escoteiros':
  for(const s of [-1,1])for(let j=0;j<24;j++)put('tora',3,'Tora horizontal empilhada',0,slab+(j+.5)*150-w/2,s*d/2,145,w,145,{rz:90});
  wall('cedro',-w/2,0,d,h,Math.PI/2,1500);roof(0,0,w,d,top,1600);seat(0,0,3200);break;
 case 'mercado':
  roof(0,0,w,d,top,1700,'telha','valley');for(const s of [-1,1])fixtures('balcao',[-7500,-2500,2500,7500],s*d*.31);break;
 case 'deposito':
  shell('fibro',0,0,w,d,h);wall('parede',900,0,d-300,h,Math.PI/2,950);
  put('hvac',5,'Câmara fria',2300,slab,-1200,2100,2000,1900);fixtures('estante',[-2500,-1100],-1900);put('pia',5,'Lavagem',-2500,slab,1300);
  roof(0,0,w,d,top,750,'sanduiche','shed');break;
 case 'estufa':
  shell('policarb',0,0,w,d,h);roof(0,0,w,d,top,2400,'vidroT','shed');
  for(let i=0;i<18;i++)put('tambor',5,'Massa térmica',-w/2+900+i*940,slab,d*.38);
  for(const s of [-1,1])put('canteiro',5,'Bancada de cultivo',0,slab,s*d*.20,w-2200,800,1000);break;
 case 'abrigo':{
  const arc=z=>top+2300*Math.cos(Math.PI*z/d);
  for(let j=0;j<8;j++){
   const z0=-d/2+j*d/8,z1=z0+d/8,y0=arc(z0),y1=arc(z1);
   put('telha',4,'Faixa da abóbada',0,(y0+y1)/2,(z0+z1)/2,w+300,45,Math.hypot(z1-z0,y1-y0),{rx:-Math.atan2(y1-y0,z1-z0)*180/Math.PI});
   for(let i=0;i<12;i++)for(const s of [-1,1]){
    const xx=-w/2+(i+.5)*w/12;
    bar('caibro',1,'Malha lamelar',[xx-s*w/24,y0-100,z0],[xx+s*w/24,y1-100,z1],130,55);
   }
  }
  for(const s of [-1,1])for(let i=0;i<8;i++)put('gradil',3,'Divisória de baia',-w/2+1500+i*2600,slab,s*d*.31,d*.32,1800,45,{ry:90});
  break;}
 case 'capela':
  for(const s of [-1,1])wall('taipa',0,s*d/2,w,h*.72,0,1800);
  for(const s of [-1,1])roof(0,s*d*.25,w,d/2,top,s===1?1200:700,s===1?'vidroT':'telha','shed',180);
  for(let i=0;i<5;i++)seat(-4400+i*2000,0,1500);break;
 case 'oficina':
  wall('cedro',0,-d/2,w,h*.72);wall('policarb',w/2,0,d,h*.70,Math.PI/2);
  roof(0,0,w,d,top,1700,'telha','shed',850);
  fixtures('bancada',[-6600,-2200,2200,6600],0);fixtures('estante',[-7000,-5000,-3000],-d*.38);break;
 case 'centro':
  shell('alvenaria',0,0,w,d,h,'vidro');floor(0,-d*.72,w*.72,d*.42,0,'deck');
  fixtures('mesa',[-4800,0,4800],0);roof(0,0,w,d,top,650,'telha','shed');break;
 case 'loft':
  shell('cedro',0,0,w,d,h);put('deck',2,'Mezanino do quarto',-w*.31,slab+2500,0,w*.38,140,d-260);
  stairs(b,-w*.11+560,-d*.30,slab,2640,d*.60,990,15,false,true);
  put('pia',5,'Cozinha sob o mezanino',-w*.35,slab,800);roof(0,0,w,d,top,700,'telha','shed');break;
 case 'festival':
  roof(0,0,w,d,top+1050,1500,'telha');roof(0,0,w-250,d-250,top,950,'forro','valley',350);
  for(const s of [-1,1])seat(0,s*d*.28,5600);break;
 default:throw Error(id);
 }
}
const materialsThickness=mat=>({vidroT:12,forro:15,sanduiche:60,telha:40})[mat]??40;

