import {stairs,floorStrips} from './geometria.mjs';
import {kit} from './colecao/pecas.mjs';
export function study(b,p){
 const {add,bar,footing}=b,{item}=kit(b),{id,w,d,h}=p;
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
  if(['alvenaria','cedro','fibro','clt','hfTijolo','hfCedro'].includes(mat)&&L>3800){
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
  floor(0,0,w+1200,d+1200,0,'hfIpe');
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
  const yTop=8*h+45;
  floorStrips(add,'deck',4,'Mirante com acesso',-w/2,w/2,-d/2,d/2,8*h,45,[-1600,0,-d/2+1070,d/2-1070]);
  for(const a of [-1,1])for(const axis of [0,1]){
   put('guarda',4,'Proteção do mirante',axis?a*w/2:0,8*h+1050,axis?0:a*d/2,w,60,60,{ry:axis*90});
   for(let j=-2;j<=2;j++)put('poste',4,'Montante de proteção',axis?a*w/2:j*w/5,yTop,axis?j*d/5:a*d/2,55,1005,55);
  }
  for(const a of [-1,1])for(const c of [-1,1])put('aco',1,'Coluna do dossel',a*(w/2-s),yTop,c*(d/2-s),2400,120,120,{rz:90,y:yTop+1200});
  roof(0,0,w,d,yTop+2400,480,'telha','shed',350);
  item('hfSofa',1450,yTop,0,-90,.78);
  for(const s of [-1,1])item('hfPoltronaExt',1450,yTop,s*1750,s>0?180:0,.82);
  item('hfApoio',1450,yTop,1050,0,.78);
  for(const s of [-1,1])item('hfPoltronaExt',s*2200,slab,d/2+200,180,.85);
  item('hfApoio',0,slab,d/2+200,0,.82);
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
  put('hfIpe',2,'Alcova central de observação',0,45,0,5400,65,d+1300);
  for(const s of [-1,1])put('guarda',3,'Guarda-corpo do mirante',0,1200,s*(d/2+620),5400,55,65);
  const yB=110;
  item('hfSofa',0,yB,-(d/2+180),0,.84);
  for(const s of [-1,1]){
   item('hfPoltronaExt',s*1650,yB,d/2+160,180,.86);
   item('hfSamambaia',s*2150,yB,-(d/2+180),0,.82);
  }
  roof(0,0,w,d,top+230,650);return;
 }
 if(id==='anfiteatro'){
  floor(0,-d*.32,w*.52,d*.27);
  put('deck',2,'Palco aberto',0,slab,-d*.32,w*.52,120,d*.27);
  const yStage=slab+120;
  put('hfCedro',3,'Painel acústico de fundo',0,yStage,-d*.44,w*.46,2100,140);
  for(const s of [-1,1])put('pilarMad',1,'Montante do palco',s*w*.22,yStage,-d*.43,180,2350,180);
  put('vigaMad',1,'Viga de iluminação cênica',0,yStage+2200,-d*.40,w*.46,180,160);
  item('hfSofa',0,yStage,-d*.39,0,.9);
  for(const s of [-1,1]){
   item('hfPoltronaExt',s*1550,yStage,-d*.30,s>0?-90:90,.9);
   item('hfPlanta',s*3300,yStage,-d*.38,0,.88);
  }
  item('hfCentroCirc',0,yStage,-d*.30,0,.84);
  for(let r=0;r<6;r++)for(let j=-3;j<=3;j++){
   const a=j*.19,rad=6200+r*1250,x=Math.sin(a)*rad,z=Math.cos(a)*rad-d*.5;
   put('sapata',0,'Apoio de arquibancada',x,-100,z,900,300+r*230,700);
   put('tabua',2,'Banco escalonado',x,200+r*230,z,rad*.18,80,550,{ry:a*180/Math.PI});
  }
  return;
 }
 if(id==='sombra'||id==='banhos'){
  const count=id==='sombra'?3:5, W=w/count-600,D=id==='sombra'?d*.54:d;
  if(id==='banhos'){
   put('hfIpe',2,'Passarela de deck contínua',0,0,d/2+780,w,slab,1560);
   item('hfSofa',0,slab,d/2+920,180,.88);
   for(const s of [-1,1]){
    item('hfPoltronaExt',s*3200,slab,d/2+920,180,.88);
    item('hfSamambaia',s*6200,slab,d/2+920,0,.85);
   }
  }
  for(let i=0;i<count;i++){
   const x=(i+.5)*w/count-w/2,z=id==='sombra'?(i%2-.5)*d*.4:0;
   floor(x,z,W,D);grid(x,z,W-250,D-200,h,1);
   if(id==='sombra'){
    put('hfIpe',2,'Deck da ilha de sombra',x,slab-20,z,W-160,25,D-160);
    for(let j=0;j<22;j++)put('ripa',4,'Lâmina de sombra',x-W/2+j*W/21,top,z,D+300,90,78,{ry:90});
    seat(x,z-D/2+320);
    item('hfSofa',x,slab,z-850,0,.84);
    for(const s of [-1,1])item('hfPoltronaExt',x+s*1180,slab,z+280,s>0?-90:90,.86);
    item('hfCentroCirc',x,slab,z+220,0,.78);
    item('hfSamambaia',x+W/2-480,slab,z+D/2-480,0,.82);
    item('hfPalmeira',x-W/2+480,slab,z-D/2+480,0,.82);
   }else{
    for(const s of [-1,1])for(let j=0;j<13;j++)put('tora',3,'Trama vertical',x-W/2+j*W/12,slab,z+s*D/2,85,h*(s===1?.6:.9),85);
    wall('cedro',x-W/2,z,D,2300,Math.PI/2);wall('cedro',x+W/2,z,D,2300,Math.PI/2);
    roof(x,z,W,D,top,500,'telha','shed',150);
    if(i<3){
     item('hfVaso',x-480,slab,-550,0,.86);
     item('hfCuba',x+520,slab,-620,0,.84);
    }else{
     item('hfBox',x-380,slab,-420,0,.82);
     put('grelha',5,'Área de banho',x+560,slab,250);
    }
   }
  }
  return;
 }
 if(id==='museu'){
  for(const sign of [-1,1]){
   const z=sign*d*.29,D=d*.34;
   floor(0,z,w,D);grid(0,z,w-260,D-220,h,3);shell('hfCedro',0,z,w,D,h);roof(0,z,w,D,top,1300);
   if(sign<0){
    fixtures('expositor',[-4500,-1800,1800,4500],z);
    for(const x of [-5800,0,5800])item('hfEstante',x,slab,z-D/2+480,0,.9);
   }else{
    put('hfCarvalho',2,'Assoalho da casa histórica',0,slab-18,z,w-320,20,D-320);
    put('hfTapete',2,'Tapete do acervo histórico',-3900,slab,z,3100,18,2100);
    item('hfSofa',-3900,slab,z-1200,0,.9);
    item('hfPoltrona',-5450,slab,z+100,90,.88);
    item('hfCentro',-3900,slab,z-100,0,.72);
    item('hfAparador',-3900,slab,z+1600,180,.86);
    item('hfPlanta',-6300,slab,z-1450,0,.86);
    item('hfMesa',350,slab,z,0,.86);
    for(const s of [-1,1])for(const dx of [-520,520])item('hfCadeira',350+dx,slab,z+s*740,s>0?180:0,.86);
    item('hfCasal',4850,slab,z-180,0,.86);
    item('hfEstante',6500,slab,z-D/2+480,0,.88);
   }
  }
  const gap=d*.24;floor(2200,0,3400,gap,0,'hfIpe');put('vidroT',4,'Ligação entre galerias',2200,top-100,0,3400,25,gap);
  wall('vidro',3900,0,gap,h-100,Math.PI/2);wall('vidro',500,0,gap,h-100,Math.PI/2);return;
 }
 if(id==='compacta'){
  floor(0,0,w,d);grid(0,0,w-240,d-240,2*h,1);
  put('hfIpe',2,'Patamar de entrada',0,0,d/2+600,2200,slab,1200);
  for(let i=0;i<2;i++){
   const y=slab+i*h;
   wall('clt',0,-d/2,w,h,0,1200,y);wall('vidro',0,d/2,w,h,0,1050,y);
   for(const s of [-1,1])wall('hfCedro',s*w/2,0,d-180,h,Math.PI/2,1000,y);
  }
  floorStrips(add,'laje',2,'Piso com caixa da escada',-w/2,w/2,-d/2,d/2,slab+h-150,150,[350,1550,-1800,1800]);
  stairs(b,950,-1800,slab,h,3600,1070,16,false,true);
  put('hfTapete',2,'Tapete da sala compacta',-1150,slab,750,2050,16,1600);
  item('hfSofa',-1180,slab,1550,180,.78);
  item('hfCentro',-1180,slab,720,0,.65);
  item('hfPoltrona',-2120,slab,720,90,.78);
  item('hfMesa',-1180,slab,-550,0,.65);
  for(const s of [-1,1])item('hfCadeira',-1180,slab,-550+s*480,s>0?180:0,.82);
  item('hfPia',-1450,slab,-2150,0,.72);
  item('hfFrigo',-2120,slab,-2150,0,.75);
  item('hfPlanta',2020,slab,2020,0,.72);
  const y2=slab+h;
  put('parede',3,'Divisória do banho superior',1650,y2,-1750,1500,2200,90,{ry:90});
  item('hfCasal',-1250,y2,350,90,.82);
  item('hfCriado',-2080,y2,-680,0,.75);
  item('hfArmario',-1380,y2,-2150,0,.75);
  item('hfCuba',1980,y2,-2150,0,.75);
  item('hfVaso',2100,y2,-1320,-90,.78);
  roof(0,0,w,d,slab+2*h,1000,'telha','shed');return;
 }
 floor(0,0,w,d);
 const bays=id==='bombeiros'?3:Math.max(2,Math.round(w/3700));
 grid(0,0,w-240,d-160,h,bays);
 switch(id){
 case 'biblioteca':
  shell('hfTijolo',0,0,w,d,h);
  put('hfTijolo',3,'Platibanda histórica do banco',0,top,d/2,w+120,380,220);
  floor(w*.19,-d*.71,w*.56,d*.40,0,'hfIpe');
  for(let i=0;i<6;i++)put('vigaMad',4,'Pérgola do jardim de leitura',w*.19-w*.25+i*w*.10,top-220,-d*.71,140,180,d*.40);
  for(const x of [-4500,-2700,-900,900,2700])item('hfEstante',x,slab,-d/2+520,0,.94);
  for(const z of [-1200,400])item('hfEstante',-w/2+520,slab,z,90,.92);
  put('hfTapete',2,'Tapete do salão de leitura',-1200,slab,650,3600,18,2400);
  item('hfSofa',-1200,slab,1650,180,.92);
  for(const s of [-1,1])item('hfPoltrona',-1200+s*1420,slab,650,s>0?-90:90,.9);
  item('hfCentro',-1200,slab,650,0,.74);
  for(const x of [2300,4300]){
   item('hfEscrivaninha',x,slab,400,0,.88);
   item('hfCadeira',x,slab,1050,180,.88);
  }
  item('hfPlanta',5200,slab,2200,0,.9);
  seat(w*.2,-d*.72);
  for(const s of [-1,1]){
   item('hfPoltronaExt',w*.19+s*1450,slab,-d*.71,s<0?20:-20,.9);
   item('hfSamambaia',w*.19+s*2650,slab,-d*.71-650,0,.88);
  }
  roof(0,0,w,d,top,400,'sanduiche','shed');break;
 case 'bombeiros':{
  wall('policarb',0,-d/2,w,h);
  for(const s of [-1,1]){
   wall('policarb',s*w/2,0,d,h,Math.PI/2);
   for(let j=0;j<28;j++)put('ripa',3,'Brise vertical',s*(w/2+125),slab+h*.5-32,-d/2+j*d/27,h,65,70,{rz:90});
  }
  for(let i=0;i<3;i++)put('portao',3,'Vão para viatura '+(i+1),(i-1)*w/3,slab,d/2,w/3-500,3800,90);
  put('deck',2,'Mezanino de ensino',0,3250,-d*.30,w-500,140,d*.35);
  const yM=3390;
  put('guarda',3,'Guarda-corpo do mezanino',0,yM+950,-d*.125,w-600,55,55);
  stairs(b,-w/2+1150,-d*.12,slab,3240,3600,1020,16,true,true);
  item('hfSofa',-3800,yM,-4600,0,.94);
  item('hfRackTV',-3800,yM,-2100,180,.9);
  item('hfPia',-6800,yM,-5100,0,.9);
  item('hfFrigo',-7850,yM,-5100,0,.92);
  item('hfArmario',-8850,yM,-5100,0,.92);
  item('hfMesa',3600,yM,-3600,0,.96);
  for(const s of [-1,1])for(const dx of [-680,680])item('hfCadeira',3600+dx,yM,-3600+s*800,s>0?180:0,.9);
  roof(0,0,w,d,top,1500);break;}
 case 'prefeitura':
  put('hfIpe',2,'Deck do alpendre cívico',0,0,d/2+850,6400,slab,1700);
  put('hfCarvalho',2,'Assoalho do salão cívico',0,slab-18,0,w-420,20,d-420);
  for(let i=0;i<17;i++)for(const sign of [-1,1]){
   if(sign===1&&i<11){for(const s of [-1,1])put('vigaMad',3,'Parede de madeira empilhada',s*(w+1400)/4,slab+i*200,d/2,(w-1400)/2,200,200)}
   else put('vigaMad',3,'Parede de madeira empilhada',0,slab+i*200,sign*d/2,w,200,200);
  }
  for(const s of [-1,1])wall('clt',s*w/2,0,d-400,h,Math.PI/2,1300);
  roof(0,0,w,d,top,1250,'telha','gable',1300);
  put('hfTapete',2,'Tapete da recepção cívica',-7200,slab,200,3500,18,2400);
  item('hfSofa',-7200,slab,-1050,0,.94);
  for(const s of [-1,1])item('hfPoltrona',-7200+s*1420,slab,220,s>0?-90:90,.9);
  item('hfCentro',-7200,slab,220,0,.74);
  item('hfPlanta',-9300,slab,2300,0,.9);
  for(const x of [-1800,1800]){
   item('hfMesa',x,slab,0,0,.94);
   for(const s of [-1,1])for(const dx of [-620,620])item('hfCadeira',x+dx,slab,s*760,s>0?180:0,.9);
  }
  item('hfEscrivaninha',7200,slab,-350,-90,.94);
  item('hfCadeira',8020,slab,-350,-90,.9);
  for(const x of [6200,7600,9000])item('hfEstante',x,slab,-d/2+520,0,.92);
  break;
 case 'escoteiros':
  put('hfIpe',2,'Deck de acesso dos escoteiros',-w/2-900,0,0,1800,slab,d*.74);
  for(const s of [-1,1])for(let j=0;j<24;j++)put('tora',3,'Tora horizontal empilhada',0,slab+(j+.5)*150-w/2,s*d/2,145,w,145,{rz:90});
  wall('cedro',-w/2,0,d,h,Math.PI/2,1500);wall('cedro',w/2,0,d,h,Math.PI/2,1200);
  roof(0,0,w,d,top,1600);seat(0,d/2-650,3200);
  item('hfSofa',-4400,slab,-2100,0,.94);
  item('hfPlanta',-6400,slab,-2800,0,.9);
  for(const x of [-600,3200]){
   item('hfMesa',x,slab,350,0,.94);
   for(const s of [-1,1])for(const dx of [-620,620])item('hfCadeira',x+dx,slab,350+s*760,s>0?180:0,.9);
  }
  for(const x of [-1800,0,1800,3600])item('hfEstante',x,slab,-d/2+550,0,.92);
  break;
 case 'mercado':
  put('hfPiso',2,'Passarela central do mercado',0,slab-15,0,w-800,20,d*.42);
  put('calha',4,'Calha central do vale',0,top-120,0,w+900,150,220);
  roof(0,0,w,d,top,1700,'telha','valley');
  for(const s of [-1,1])fixtures('balcao',[-7500,-2500,2500,7500],s*d*.31);
  for(const x of [-6200,6200]){
   item('hfMesa',x,slab,0,0,.92);
   for(const s of [-1,1])item('hfCadeira',x,slab,s*760,s>0?180:0,.88);
  }
  item('hfSofa',0,slab,-1300,0,.94);
  for(const s of [-1,1]){
   item('hfPoltronaExt',s*1550,slab,150,s>0?-90:90,.9);
   item('hfSamambaia',s*2450,slab,-1250,0,.88);
  }
  item('hfCentroCirc',0,slab,150,0,.86);
  break;
 case 'deposito':
  shell('fibro',0,0,w,d,h);wall('parede',900,0,d-300,h,Math.PI/2,950);
  put('hvac',5,'Câmara fria',2450,slab,-1650,2100,2000,1900);
  for(const x of [-2900,-1700,-500])item('hfEstante',x,slab,-2550,0,.9);
  item('hfPia',-2650,slab,2450,180,.9);
  item('hfCubaInox',-2650,slab+440,2450,180,.84);
  item('hfLavadora',-1680,slab,2450,180,.9);
  item('hfFrigo',-720,slab,2450,180,.9);
  item('hfSofa',2450,slab,2350,180,.82);
  item('hfEscrivaninha',2450,slab,650,0,.82);
  item('hfCadeira',2450,slab,1300,180,.85);
  roof(0,0,w,d,top,750,'sanduiche','shed');break;
 case 'estufa':
  shell('policarb',0,0,w,d,h);roof(0,0,w,d,top,2400,'vidroT','shed');
  for(let i=0;i<18;i++)put('tambor',5,'Massa térmica',-w/2+900+i*940,slab,d*.38);
  for(const s of [-1,1])put('canteiro',5,'Bancada de cultivo',-2100,slab,s*d*.20,w-6400,800,1000);
  for(let i=0;i<5;i++){
   const xx=-6500+i*2200;
   item(i%2?'hfSamambaia':'hfPlanta',xx,slab+780,-d*.20,i*35,.86);
   item(i%2?'hfEspada':'hfSamambaia',xx,slab+780,d*.20,i*45,.86);
  }
  for(const s of [-1,1])item('hfPalmeira',-7900,slab,s*d*.26,0,.92);
  item('hfSofa',6600,slab,-2300,0,.9);
  item('hfMesa',6600,slab,550,0,.88);
  for(const s of [-1,1])item('hfCadeira',6600,slab,550+s*750,s>0?180:0,.88);
  break;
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
  item('hfSofa',-5800,slab,-950,0,.92);
  item('hfEscrivaninha',-2800,slab,0,90,.9);
  item('hfCadeira',-3550,slab,0,90,.88);
  item('hfPlanta',-7600,slab,950,0,.9);
  item('hfPia',3800,slab,-950,0,.92);
  item('hfFrigo',4900,slab,-950,0,.92);
  item('hfArmario',6000,slab,-950,0,.92);
  break;}
 case 'capela':
  for(const s of [-1,1])wall('taipa',0,s*d/2,w,h*.72,0,1800);
  for(const s of [-1,1])roof(0,s*d*.25,w,d/2,top,s===1?1200:700,s===1?'vidroT':'telha','shed',180);
  for(let i=0;i<4;i++)seat(-4600+i*1850,0,1500);
  item('hfSofa',2350,slab,-1850,0,.88);
  for(const s of [-1,1]){
   item('hfPoltrona',2350+s*1100,slab,1850,180,.86);
   item('hfSamambaia',5200,slab,s*2100,0,.88);
  }
  item('hfMesa',4400,slab,0,90,.82);
  break;
 case 'oficina':
  wall('cedro',0,-d/2,w,h*.72);wall('policarb',w/2,0,d,h*.70,Math.PI/2);
  roof(0,0,w,d,top,1700,'telha','shed',850);
  fixtures('bancada',[-6600,-2200,2200],-800);fixtures('estante',[-7000,-5000,-3000],-d*.38);
  for(const x of [-1200,400,2000])item('hfEstante',x,slab,-5900,0,.94);
  for(const x of [3600,5000])item('hfArmario',x,slab,-5900,0,.94);
  for(const x of [-4400,0])item('hfMesa',x,slab,2600,0,.94);
  item('hfSofa',6400,slab,3400,180,.94);
  item('hfEscrivaninha',6400,slab,650,0,.92);
  for(const s of [-1,1])item('hfCadeira',6400+s*520,slab,1320,180,.9);
  item('hfPlanta',8300,slab,3550,0,.92);
  break;
 case 'centro':
  shell('hfTijolo',0,0,w,d,h,'vidro');floor(0,-d*.72,w*.72,d*.42,0,'hfIpe');
  put('hfTapete',2,'Tapete do centro comunitário',-5200,slab,200,3500,18,2400);
  item('hfSofa',-5200,slab,1350,180,.94);
  for(const s of [-1,1])item('hfPoltrona',-5200+s*1420,slab,150,s>0?-90:90,.9);
  item('hfCentro',-5200,slab,150,0,.74);
  item('hfPlanta',-7400,slab,-2700,0,.9);
  for(const x of [-800,2800]){
   item('hfMesa',x,slab,100,0,.94);
   for(const s of [-1,1])for(const dx of [-620,620])item('hfCadeira',x+dx,slab,100+s*760,s>0?180:0,.9);
  }
  item('hfPia',6200,slab,3050,180,.92);
  item('hfFrigo',7250,slab,3050,180,.92);
  roof(0,0,w,d,top,650,'telha','shed');break;
 case 'loft':{
  shell('hfCedro',0,0,w,d,h);
  put('hfIpe',2,'Varanda coberta frontal',0,0,d/2+900,w*.64,slab,1800);
  for(const s of [-1,1]){
   put('pilarMad',1,'Coluna da varanda',s*w*.28,slab,d/2+1650,150,h*.68,150);
   item('hfPoltronaExt',s*1450,slab,d/2+900,s<0?15:-15,.88);
  }
  put('deck',2,'Mezanino do quarto',-w*.31,slab+2500,0,w*.38,140,d-260);
  const yM=slab+2640;
  put('guarda',3,'Guarda-corpo do mezanino',-w*.12,yM+950,0,d-300,55,55,{ry:90});
  stairs(b,-w*.11+560,-d*.30,slab,2640,d*.60,990,15,false,true);
  put('parede',3,'Divisória cozinha-banho',-3300,slab,-200,3200,2480,95);
  put('hfTapete',2,'Tapete da sala com pé-direito duplo',2500,slab,350,3100,18,2200);
  item('hfSofa',2500,slab,-780,0,.92);
  item('hfCentro',2500,slab,350,0,.72);
  item('hfRackTV',2500,slab,1950,180,.88);
  item('hfMesa',350,slab,650,90,.78);
  for(const s of [-1,1])for(const dz of [-500,500])item('hfCadeira',350+s*560,slab,650+dz,s>0?90:-90,.86);
  item('hfPlanta',4400,slab,-1850,0,.88);
  item('hfPia',-3550,slab,1980,180,.88);
  item('hfCubaInox',-3550,slab+440,1980,180,.82);
  item('hfCooktop',-2620,slab+860,1980,180,.84);
  item('hfFrigo',-4500,slab,1980,180,.88);
  item('hfCuba',-2400,slab,-1980,0,.86);
  item('hfVaso',-3350,slab,-1980,0,.88);
  item('hfBox',-4400,slab,-1850,0,.84);
  item('hfCasal',-3550,yM,-280,90,.88);
  item('hfCriado',-4600,yM,-1420,0,.82);
  item('hfArmario',-3500,yM,1950,180,.85);
  roof(0,0,w,d,top,700,'telha','shed');break;}
 case 'festival':
  roof(0,0,w,d,top+1050,1500,'telha');roof(0,0,w-250,d-250,top,950,'forro','valley',350);
  put('hfIpe',2,'Palco comunitário de Moundville',-w*.32,slab,0,w*.24,140,d*.58);
  for(const s of [-1,1])seat(0,s*d*.36,5600);
  item('hfSofa',-1200,slab,-1450,0,.94);
  for(const s of [-1,1]){
   item('hfPoltronaExt',-1200+s*1550,slab,200,s>0?-90:90,.9);
   item('hfSamambaia',-w*.18,slab,s*d*.26,0,.88);
  }
  for(const x of [3000,6000]){
   item('hfMesa',x,slab,0,90,.92);
   for(const s of [-1,1])for(const dz of [-620,620])item('hfCadeira',x+s*760,slab,dz,s>0?90:-90,.88);
  }
  break;
 default:throw Error(id);
 }
}
const materialsThickness=mat=>({vidroT:12,forro:15,sanduiche:60,telha:40})[mat]??40;

