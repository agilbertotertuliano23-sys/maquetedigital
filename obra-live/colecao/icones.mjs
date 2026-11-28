import {kit,tau} from './pecas.mjs';

export function icons(b,p){
 const {id,w,d}=p,{box,bar,slab,pole,ringBeam,screen,item,steps}=kit(b);

 if(id==='eiffel'){
  const levels=[[0,58000],[16000,51500],[36000,41300],[57000,32200],[85000,23000],[115000,16500],[162000,10300],[211000,6700],[250000,4600],[276000,3500],[296000,2300]];
  box('disco',0,'Esplanada circular do Champ-de-Mars',0,-600,0,154000,600,154000,{color:'#cfc9bb'});
  for(const sx of [-1,1])for(const sz of [-1,1]){
   b.footing(sx*58000,sz*58000,15500);
   box('hfGranito',0,'Maciço inclinado de alvenaria da sapata',sx*58000,0,sz*58000,14800,3800,14800);
   for(let j=0;j<levels.length-1;j++){
    const [y,r]=levels[j],[v,s]=levels[j+1],thick=Math.max(620,6600*(1-j/11));
    bar('aco',1,'Montante principal do pé treliçado',[sx*r,y,sz*r],[sx*s,v,sz*s],thick,thick,{color:'#97745d'});
    const ir=Math.max(1200,r-thick*1.35),is=Math.max(950,s-thick*1.25);
    bar('aco',1,'Banzo interno do pé da torre',[sx*ir,y,sz*ir],[sx*is,v,sz*is],thick*.52,thick*.52,{color:'#8b6a54'});
    for(const direction of [0,1]){
     const pt=(sign,Y,R)=>direction?[sign*R,Y,sz*R]:[sx*R,Y,sign*R];
     if((direction?sx:sz)>0){
      bar('aco',1,'Travessa horizontal de nível',pt(-1,v,s),pt(1,v,s),thick*.38,thick*.4,{color:'#987c68'});
      if(j>1)for(const sig of [-1,1])bar('aco',1,'Cruz de Santo André de contraventamento',pt(sig,y,r),pt(-sig,v,s),thick*.28,thick*.35,{color:'#92745f'});
     }
    }
   }
  }
  for(const [idx,[y,r]] of [[0,[57000,32200]],[1,[115000,16500]],[2,[276000,3500]]]){
   const span=r*2.24;
   slab(0,y,0,span,span,2,'deck',1500);
   box('aco',3,'Friso perimetral da plataforma '+(idx+1),0,y-450,0,span+1200,750,span+1200,{color:'#8f6d56'});
   for(const s of [-1,1]){
    screen(0,y+1500,s*span/2,span-400,1200,32,{label:'Guarda-corpo de vidro da plataforma'});
    screen(s*span/2,y+1500,0,span-400,1200,32,{angle:90,label:'Guarda-corpo lateral da plataforma'});
   }
  }
  for(const s of [-1,1])for(const axis of [0,1]){
   const pt=t=>{const a=Math.PI*t,v=47500*Math.cos(a),z=s*(53000-16000*Math.sin(a));return axis?[z,48000*Math.sin(a),v]:[v,48000*Math.sin(a),z]};
   for(let i=0;i<20;i++)bar('aco',3,'Grande arco decorativo inferior',pt(i/20),pt((i+1)/20),1950,1350,{color:'#a58163'});
  }
  box('tamb',4,'Lanterna e farol do mirante superior',0,296000,0,5400,6200,5400,{color:'#987760'});
  box('cupo',4,'Cúpula da lanterna de Gustave Eiffel',0,302200,0,5400,2700,5400,{color:'#8d6d56'});
  pole(0,304900,0,1250,25100,'aco');

  // Pavilhão Panorâmico & Salão Jules Verne na 1ª Plataforma (cota 58.560 mm, enquadrado por interiorView)
  const floor=58560,pw=17600,pd=13600;
  box('hfCarvalho',2,'Assoalho de carvalho do Salão Jules Verne',0,58500,0,pw,60,pd);
  for(const s of [-1,1]){
   screen(0,floor,s*(pd/2-40),pw-200,3600,30,{label:'Fachada panorâmica inclinada do restaurante'});
   screen(s*(pw/2-40),floor,0,pd-200,3600,30,{angle:90,label:'Vidro panorâmico sobre Paris'});
  }
  slab(0,floor+3600,0,pw+600,pd+600,4,'telha',220);
  box('hfTapete',2,'Tapete parisiense do lounge de observação',-3200,floor,-600,5800,18,4400);
  item('hfSofa',-3300,floor,-2100,0,1);
  item('hfSofaMod',-5300,floor,-200,90,.92);
  item('hfPoltrona',-1100,floor,-900,-70,.95);
  item('hfPoltrona',-1100,floor,700,-110,.95);
  item('hfMesaVidro',-3200,floor,-300,0,.92);
  item('hfAparador',-3300,floor,2700,180,.95);
  for(const [tx,tz] of [[2400,-2200],[2400,1600],[5600,-300]]){
   item('hfMesa',tx,floor,tz,0,.92);
   for(const a of [-1,1]){
    item('hfCadeira',tx+a*900,floor,tz,a>0?90:-90,.9);
    item('hfCadeira',tx,floor,tz+a*760,a>0?180:0,.9);
   }
  }
  box('hfMarmore',5,'Balcão de champanhe do mirante',5400,floor,3200,3200,920,760);
  for(const k of [-1,0,1])item('hfBanqueta',5400+k*950,floor,2520,0,.88);
  item('hfFrigo',7400,floor,3200,180,.88);
  item('hfPlanta',-7200,floor,-4800,0,.95);
  item('hfPalmeira',7200,floor,-4800,0,.95);
  item('hfSamambaia',-7200,floor,4800,0,.9);
  return;
 }

 if(id==='sydney'){
  // Águas da Baía de Sydney ao redor de Bennelong Point e pódio monumental em granito
  box('hfMosaicoAgua',0,'Espelho d’água de Bennelong Point (Sydney Harbour)',0,-780,0,w+18000,450,d+18000);
  box('agua',0,'Lâmina costeira da Baía de Sydney',0,-350,0,w+18000,140,d+18000);
  for(let i=0;i<4;i++)slab(-i*950,i*1100,0,w-i*5400,d-i*5600,i===0?0:2,'hfGranito',1100);
  steps(w/2-6500,0,0,10500,4400,68000,16);

  // Famílias de conchas esféricas nervuradas revestidas em cerâmica sueca branca e creme
  const shells=[
   [-18000,-16500,42000,29800,43500,2],[8000,-16500,41000,29000,51000,1],[34000,-16500,34500,27200,37000,180],
   [-26000,17200,36100,25000,34000,0],[-4800,17200,33000,26500,41000,-5],[21500,17200,28500,23500,30000,175],
   [62000,10500,19300,17000,20200,180]
  ];
  for(const [cx,cz,L,D,H,rot] of shells){
   box('modulo',3,'Caixa acústica da sala de espetáculos',cx,4400,cz,L*.64,9000,D*.62,{color:'#9c8e7f'});
   screen(cx+(rot>90?1:-1)*L*.34,4400,cz,D*.58,10800,36,{angle:90,label:'Cortina de vidro com montantes de bronze'});
   box('vela',4,'Concha esférica pré-moldada do auditório',cx,5200,cz,L,H,D,{ry:rot});
   for(let j=0;j<7;j++){
    const a=(j/6-.5)*Math.PI*.74,angle=rot*Math.PI/180;
    const pt=t=>{
     const x=(t-.5)*L,z=.5*Math.sin(a)*Math.sin(t*1.63)*D;
     return [cx+x*Math.cos(angle)+z*Math.sin(angle),5200+H*Math.sin(t*Math.PI*.5)*Math.cos(a)*(.68+.32*t),cz-x*Math.sin(angle)+z*Math.cos(angle)];
    };
    for(let k=0;k<6;k++)bar('aco',4,'Nervura arqueada da concha',pt(k/6),pt((k+1)/6),320,290,{color:'#dfd8c5'});
   }
  }

  // Foyer Panorâmico do Porto & Salão Utzon na extremidade oeste do pódio (cota 4.480 mm, enquadrado por interiorView)
  const fx=-59000,fz=0,floor=4480,fw=17600,fd=15600;
  box('hfCarvalho',2,'Assoalho em madeira australiana do Foyer do Porto',fx,4400,fz,fw,80,fd);
  screen(fx-fw/2+40,floor,fz,fd-200,3600,32,{angle:90,label:'Vidraça panorâmica para a Baía de Sydney'});
  for(const s of [-1,1])screen(fx,floor,fz+s*(fd/2-40),fw-200,3600,32,{label:'Fechamento lateral envidraçado do foyer'});
  screen(fx+fw/2-70,floor,fz,fd-400,3400,140,{mat:'hfCedro',angle:90,label:'Painel acústico Utzon em madeira'});
  slab(fx,floor+3600,fz,fw+400,fd+400,4,'laje',200);
  box('hfTapete',2,'Tapete colorido Utzon do Foyer Norte',fx-2400,floor,fz-900,6200,18,4800);
  item('hfSofa',fx-2600,floor,fz-2500,0,1);
  item('hfSofaMod',fx-4700,floor,fz-500,90,.95);
  item('hfPoltrona',fx-400,floor,fz-1300,-70,.95);
  item('hfPoltrona',fx-400,floor,fz+500,-110,.95);
  item('hfMesaVidro',fx-2500,floor,fz-600,0,.95);
  item('hfAparador',fx-2600,floor,fz+2800,180,.96);
  for(const [tx,tz] of [[fx+2800,fz-2200],[fx+2800,fz+1800]]){
   item('hfMesa',tx,floor,fz+tz,0,.94);
   for(const a of [-1,1]){
    item('hfCadeira',tx+a*920,floor,fz+tz,a>0?90:-90,.9);
    item('hfCadeira',tx,floor,fz+tz+a*780,a>0?180:0,.9);
   }
  }
  item('hfCentroCirc',fx+5800,floor,fz-200,0,.9);
  item('hfPoltronaExt',fx+5800,floor,fz-1500,0,.9);
  item('hfPoltronaExt',fx+5800,floor,fz+1100,180,.9);
  item('hfPalmeira',fx-6800,floor,fz-5400,0,1);
  item('hfPalmeira',fx+6800,floor,fz+5400,0,1);
  item('hfPlanta',fx-6800,floor,fz+5400,0,.95);
  item('hfSamambaia',fx+6800,floor,fz-5400,0,.92);
  return;
 }

 if(id==='pantheon'){
  const r=21650,z=-8400;
  box('disco',0,'Anel de fundação romana em opus caementicium',0,-650,z,2*r+4200,650,2*r+4200);
  box('anel',1,'Tambor cilíndrico da rotunda em tijolo romano',0,0,z,2*r+2200,21100,2*r+2200,{color:'#ac947c'});
  for(const cy of [9200,15200,20800])box('anel',2,'Cornija anelar externa do tambor',0,cy,z,2*r+2700,450,2*r+2700,{color:'#c5b299'});
  // Degraus externos de contrapeso na base da cúpula e calota hemisférica com óculo aberto de 9 m
  for(let k=0;k<5;k++){
   const dr=2*r+2000-k*2400;
   box('anel',4,'Degrau anelar externo da cúpula',0,21100+k*1150,z,dr,1150,dr,{color:'#b8a58e'});
  }
  box('cupo',4,'Cúpula hemisférica em caixotões com óculo aberto',0,21100,z,2*r+1500,r,2*r+1500);
  box('anel',4,'Anel de bronze do óculo zenital',0,21100+r*.94,z,9200,550,9200,{color:'#8f785d'});

  // Bloco intermediário de transição com portal central de bronze aberto para a rotunda
  for(const s of [-1,1])box('modulo',1,'Corpo intermediário de transição',s*10200,0,12600,13400,19200,5200,{color:'#b69e86'});
  box('modulo',1,'Ático superior do bloco intermediário',0,11800,12600,7200,7400,5200,{color:'#b69e86'});
  box('frontao',4,'Frontão alto de transição da rotunda',0,19200,12600,33800,5800,4800);

  // Pronaos octastilo coríntio (16 colunas monolíticas de granito) e frontão principal
  slab(0,-100,22800,34200,20400,2,'hfMarmore',750);
  steps(0,-550,34600,32000,1200,3600,7);
  for(let j=0;j<3;j++)for(let i=0;i<8;i++)if(j===2||i%2===0){
   const x=(i-3.5)*4070,zz=16000+j*6200;
   box('hfMarmore',1,'Base ática da coluna coríntia',x,650,zz,1920,520,1920);
   box('barraCircular',1,'Fuste monolítico de granito do pórtico',x,1170,zz,1500,12980,1500,{color:j===2?'#9e958b':'#b08f82'});
   box('hfMarmore',1,'Capitel coríntio em mármore pentélico',x,14150,zz,2020,760,2020);
  }
  box('hfMarmore',2,'Arquitrave e friso com inscrição de Marco Agripa',0,14910,22300,34200,1650,18200);
  box('frontao',4,'Frontão triangular do pronaos',0,16560,22300,34600,6200,18400);

  // Interior da Rotunda: piso policromático em opus sectile, colunas de pórfiro e Lounge Museológico (cota 60 mm, enquadrado por interiorView)
  const floor=60;
  box('disco',2,'Pavimento circular da rotunda em mármore',0,0,z,2*r-1800,floor,2*r-1800,{color:'#dfd5c3'});
  for(let ix=-3;ix<=3;ix++)for(let iz=-3;iz<=3;iz++){
   if(Math.hypot(ix,iz)<=3.2){
    const mx=ix*4200,mz=z+iz*4200,even=(ix+iz)%2===0;
    box(even?'hfMarmore':'hfGranito',2,'Placa geométrica em opus sectile',mx,floor-15,mz,3600,22,3600);
    if(!even)box('disco',2,'Disco de pórfiro imperial e granito',mx,floor-8,mz,2600,18,2600,{color:'#7d5049'});
   }
  }
  for(let k=0;k<14;k++){
   const a=k*tau/14;
   if(Math.sin(a)<.88){
    const cx=18200*Math.cos(a),cz=z+18200*Math.sin(a);
    box('barraCircular',1,'Coluna interna em giallo antico das edículas',cx,floor,cz,1100,9200,1100,{color:'#cfb280'});
   }
  }
  box('hfTapete',2,'Tapete central de contemplação da rotunda',0,floor,z,8800,18,7400);
  item('hfSofa',-2400,floor,z-1900,0,1);
  item('hfSofa',2400,floor,z-1900,0,1);
  item('hfSofaMod',-4500,floor,z+150,90,.94);
  item('hfPoltrona',-1900,floor,z+1950,165,.95);
  item('hfPoltrona',1900,floor,z+1950,-165,.95);
  item('hfCentro',-2000,floor,z-100,0,.94);
  item('hfMesaVidro',2000,floor,z-100,0,.94);
  item('hfAparador',0,floor,z-5200,0,1);
  for(const s of [-1,1]){
   item('hfEstante',s*4200,floor,z-4800,s*-25,.94);
   item('hfEstante',s*5800,floor,z+1200,s*-90,.94);
  }
  item('hfMesa',5100,floor,z-1600,90,.92);
  for(const a of [-1,1]){
   item('hfCadeira',5100+a*760,floor,z-1600,a>0?90:-90,.9);
   item('hfCadeira',5100,floor,z-1600+a*920,a>0?180:0,.9);
  }
  item('hfPlanta',-5600,floor,z-3600,0,.95);
  item('hfPlanta',5600,floor,z-3600,0,.95);
  item('hfEspada',-5600,floor,z+3600,0,.9);
  item('hfEspada',5600,floor,z+3600,0,.9);
  return;
 }

 if(id==='pisa'){
  const tilt=3.9*Math.PI/180,starts=[0,11000,17700,24400,31100,37800,44500,51200],mid=8000;
  function put(mat,s,label,x,y,z,W,H,D,opts={}){
   const cx=x*Math.cos(tilt)-(y+H/2)*Math.sin(tilt),cy=x*Math.sin(tilt)+(y+H/2)*Math.cos(tilt);
   box(mat,s,label,cx,cy-H/2,z,W,H,D,{rz:3.9,...opts});
  }
  box('disco',0,'Fundação circular em mármore da Piazza dei Miracoli',0,-1000,0,21000,1000,21000,{color:'#dbd5c6'});
  box('anel',0,'Anel de embasamento em pedra calcária',0,-220,0,18200,240,18200,{color:'#e8e3d6'});
  for(let i=0;i<starts.length;i++){
   const y=starts[i],H=i===0?11000:i===7?5600:6700,R=i===7?5900:mid;
   // Fuste anelar oco de mármore branco de Carrara permitindo vista interna desimpedida
   put('anel',1,'Cilindro anelar de alvenaria de mármore',0,y,0,R*1.66,H,R*1.66,{color:'#e6e0d2'});
   const cols=i===0?15:i===7?12:30;
   for(let j=0;j<cols;j++){
    const a=tau*j/cols,ca=Math.cos(a),sa=Math.sin(a),colD=i===0?620:360;
    put('barraCircular',3,'Coluna de mármore com capitel românico',R*ca,y+320,R*sa,colD,H-950,colD,{color:'#f0ece1'});
    put('hfMarmore',3,'Capitel esculpido da galeria',R*ca,y+H-760,R*sa,colD*1.38,240,colD*1.38);
   }
   put('anel',4,'Galeria abobadada e cornija de mármore',0,y+H-580,0,R*2.18,580,R*2.18,{color:'#ece7da'});
  }
  put('arco',3,'Portal românico de entrada com tímpano esculpido',0,0,mid+180,3200,5200,900,{color:'#dfd8c8'});
  for(let k=0;k<7;k++){
   const a=k*tau/7;
   put('tamb',5,'Sino histórico de bronze da câmara campanária',4100*Math.cos(a),54200,4100*Math.sin(a),780,1050,780,{color:'#66786b'});
  }

  // Câmara Circular Térrea & Recepção Museológica dentro do cilindro oco do campanário (cota 120 mm, enquadrada por interiorView)
  const floor=120;
  box('disco',2,'Piso em mármore de Carrara da câmara interna',0,0,0,11200,floor,11200,{color:'#eae4d7'});
  box('hfTapete',2,'Tapete circular da recepção do campanário',0,floor,-300,4800,18,4200);
  item('hfSofa',-1300,floor,-1550,0,.92);
  item('hfPoltrona',1450,floor,-1100,-55,.9);
  item('hfPoltrona',1450,floor,450,-125,.9);
  item('hfCentroCirc',0,floor,-500,0,.88);
  item('hfEstante',-2500,floor,-2100,35,.86);
  item('hfEstante',2500,floor,-2100,-35,.86);
  item('hfAparador',-2800,floor,400,90,.86);
  item('hfMesa',0,floor,1750,0,.88);
  for(const a of [-1,1])item('hfCadeira',a*860,floor,1750,a>0?90:-90,.88);
  item('hfPlanta',-2100,floor,2300,0,.88);
  item('hfPlanta',2100,floor,2300,0,.88);
  return;
 }

 if(id==='coliseu'){
  const rx=w/2,rz=d/2,N=64;
  box('disco',0,'Platô elíptico em travertino do Anfiteatro Flaviano',0,-650,0,w+4000,650,d+4000,{color:'#c2b19b'});
  for(let i=0;i<N;i++){
   const a=(i+.5)*tau/N,c=Math.cos(a),s=Math.sin(a),rot=-Math.atan2(rz*c,-rx*s)*180/Math.PI;
   const bay=Math.hypot(rx*s,rz*c)*tau/N,outerWall=i>=20&&i<54,levels=outerWall?4:(i<10?2:3);
   for(let j=0;j<levels;j++){
    const x=rx*c,z=rz*s,y=j*11250;
    if(j<3){
     box('arco',3,'Arcada romana de travertino (ordem '+(j+1)+')',x,y+3400,z,bay+80,7800,4100,{ry:rot});
     box('barraCircular',1,'Meia-coluna engajada da fachada',rx*Math.cos(i*tau/N),y+350,rz*Math.sin(i*tau/N),920,10250,920,{color:'#cbb89e'});
    }else{
     box('modulo',3,'Ático superior com pilastras coríntias e mísulas do velário',x,y,z,bay+60,10600,3900,{ry:rot,color:'#c6b39b'});
     if(i%2===0)screen(x,y+3800,z,1600,2200,3980,{angle:rot,mat:'hfPedra',label:'Vão retangular do ático'});
    }
    box('modulo',1,'Pilar estrutural de travertino',rx*Math.cos(i*tau/N),y,rz*Math.sin(i*tau/N),bay*.25,4900,4300,{ry:rot,color:'#b6a28b'});
    box('modulo',2,'Entablamento e cornija entre ordens',x,y+10600,z,bay+100,650,4500,{ry:rot,color:'#d2c2aa'});
   }
   // Galeria anelar interna e degraus da cávea em mármore e travertino
   box('arco',1,'Galeria concêntrica intermediária',rx*c*.84,0,rz*s*.84,bay*.84,21000,3400,{ry:rot,color:'#b59f84'});
   for(let j=0;j<8;j++){
    const rad=.52+j*.044;
    box('modulo',2,'Arquibancada escalonada da cávea',rx*c*rad,2800+j*2350,rz*s*rad,bay*rad,720,4000,{ry:rot,color:'#c9b397'});
   }
  }

  // Arena Elíptica, galerias subterrâneas do Hipogeu (metade oeste) e Tabuleiro Reconstruído da Arena (metade leste)
  box('disco',0,'Piso subterrâneo de tufo do Hipogeu',0,20,0,86000,160,55000,{color:'#ab967c'});
  box('anel',1,'Muro do pódio perimetral da arena',0,180,0,91000,2750,59000,{color:'#c7b298'});
  for(let k=-4;k<=4;k++){
   const hz=k*5200,len=Math.round(Math.sqrt(Math.max(0.1,1-(hz/26500)**2))*38000);
   if(len>4000)box('hfTijolo',1,'Parede de galeria subterrânea do Hipogeu',-17000,180,hz,len,2450,580);
  }
  const ax=18000,az=0,floor=2780;
  box('hfIpe',2,'Tabuleiro de madeira reconstruído da arena leste',ax,2600,az,36000,180,41000);

  // Pavilhão Museológico & Lounge Expositivo sobre o Tabuleiro da Arena (cota 2.780 mm, enquadrado por interiorView)
  box('hfMarmore',2,'Plataforma expositiva em travertino polido',ax,floor-30,az,16400,30,12600);
  box('hfTapete',2,'Tapete do pavilhão arqueológico da arena',ax-2400,floor,az-700,5800,18,4600);
  screen(ax,floor,az-5800,14800,2400,140,{mat:'hfMarmore',label:'Painel museográfico do Parque Arqueológico'});
  item('hfSofa',ax-2500,floor,az-2200,0,1);
  item('hfSofaMod',ax-4500,floor,az-250,90,.94);
  item('hfPoltrona',ax-300,floor,az-1050,-70,.95);
  item('hfPoltrona',ax-300,floor,az+650,-110,.95);
  item('hfCentro',ax-2400,floor,az-350,0,.94);
  item('hfMesaVidro',ax-2400,floor,az+1200,0,.88);
  item('hfAparador',ax-2500,floor,az+3800,180,.95);
  for(let k=-2;k<=2;k++)item('hfEstante',ax+k*2300,floor,az-5150,0,.94);
  for(const [tx,tz] of [[ax+3100,az-1700],[ax+3100,az+1700]]){
   item('hfMesa',tx,floor,tz,0,.92);
   for(const a of [-1,1]){
    item('hfCadeira',tx+a*920,floor,tz,a>0?90:-90,.9);
    item('hfCadeira',tx,floor,tz+a*780,a>0?180:0,.9);
   }
  }
  item('hfPalmeira',ax-6600,floor,az-4200,0,.95);
  item('hfPalmeira',ax+6600,floor,az+4200,0,.95);
  item('hfPlanta',ax-6600,floor,az+4200,0,.92);
  item('hfEspada',ax+6600,floor,az-4200,0,.9);
  return;
 }

 if(id==='taj'){
  const mz=-11500;
  // Base geral em arenito vermelho mogol e Jardins do Charbagh com Espelho d'Água de Lótus na porção sul (+Z)
  slab(0,-600,0,w,d,0,'hfPedra',600);
  slab(0,0,mz,88000,66000,0,'hfMarmore',4100);
  steps(0,0,mz+33600,16000,4100,3200,12);
  box('hfMarmore',2,'Borda de mármore do canal reflexivo do Charbagh',0,0,34800,13600,420,26400);
  box('hfMosaicoAgua',2,'Espelho d’água central do Charbagh',0,0,34800,11800,310,24600);
  box('hfMarmore',2,'Tanque central elevado de lótus (Al-Kawthar)',0,200,34800,6800,360,6800);
  for(const s of [-1,1]){
   box('grama',2,'Parterre ajardinado do Charbagh',s*25500,0,34800,32000,120,25600);
   for(let k=0;k<4;k++){
    const pz=24000+k*7200;
    box('canteiro',5,'Canteiro imperial mogol',s*9200,0,pz,1600,420,1600);
    box('arvore',5,'Cipreste ornamental do canal do Taj Mahal',s*9200,350,pz,1500,4200,1500);
   }
  }

  // Mausoléu Principal em Mármore Branco Makrana com planta octogonal chanfrada (Muthamman Baghdadi) e câmara central oca
  const mY=4100,mH=24000,marble='#ece5d6';
  for(const s of [-1,1]){
   box('modulo',1,'Ala longitudinal de mármore do mausoléu',0,mY,mz+s*18600,36000,mH,14800,{color:marble});
   box('modulo',1,'Ala transversal de mármore do mausoléu',s*18600,mY,mz,14800,mH,22400,{color:marble});
  }
  for(const sx of [-1,1])for(const sz of [-1,1]){
   box('modulo',1,'Torreão chanfrado de canto do mausoléu',sx*18800,mY,mz+sz*18800,13600,mH,13600,{ry:45,color:marble});
   pole(sx*25200,mY,mz+sz*25200,950,mH+3800,'pilar');
   box('bulbo',4,'Pináculo guldasta de canto',sx*25200,mY+mH+3800,mz+sz*25200,1450,1800,1450);
  }
  for(const s of [-1,1])for(const axis of [0,1]){
   const x=axis?s*26400:0,z=axis?mz:mz+s*26400,rot=axis?90:0;
   box('arco',3,'Pishtaq monumental e Iwan central',x,mY+400,z,18500,25200,4200,{ry:rot,color:'#f2ece0'});
   box('modulo',3,'Recesso abobadado do Iwan com caligrafia',x,mY+400,z,12400,16400,420,{ry:rot,color:'#9c8c7e'});
   for(const side of [-1,1])for(const lvl of [0,1]){
    const nx=axis?x:side*13400,nz=axis?mz+side*13400:z;
    box('arco',3,'Nicho arqueado lateral de dupla altura',nx,mY+1200+lvl*10800,nz,5800,8800,2200,{ry:rot,color:'#efe8da'});
   }
  }
  // Laje de cobertura do corpo principal (cota 28.100 mm, acima do corte interno), tambor alto, cúpula de cebola, 4 chhatris e 4 minaretes
  slab(0,mY+mH-600,mz,48000,48000,4,'hfMarmore',600);
  box('tamb',1,'Tambor cilíndrico alto com faixa de pietra dura',0,28100,mz,23600,7200,23600,{color:marble});
  box('bulbo',4,'Grande cúpula bulbosa de mármore com pétalas de lótus',0,35300,mz,27400,24800,27400);
  pole(0,60100,mz,540,7200,'aco');
  for(const s of [-1,1])for(const q of [-1,1]){
   const x=s*40500,z=mz+q*29500;
   box('disco',1,'Base octogonal do minarete',x,mY,z,6400,900,6400,{color:marble});
   box('tamb',1,'Fuste cilíndrico do minarete',x,mY+900,z,4300,35200,4300,{color:marble});
   for(let i=1;i<=3;i++)box('disco',2,'Varanda em mísulas do minarete',x,mY+i*11200,z,5600,580,5600,{color:'#f4EFE3'});
   box('tamb',3,'Chhatri superior do minarete',x,40200,z,3600,3200,3600,{color:marble});
   box('bulbo',4,'Cúpula de coroamento do minarete',x,43400,z,4800,4600,4800);
   pole(x,48000,z,260,2600,'aco');
   box('tamb',3,'Pavilhão Chhatri octogonal da cobertura',s*16800,28100,mz+q*16800,7200,5200,7200,{color:marble});
   box('bulbo',4,'Cúpula de mármore do Chhatri',s*16800,33300,mz+q*16800,7800,5800,7800);
   pole(s*16800,39100,mz+q*16800,280,2800,'aco');
  }

  // Câmara Octogonal Central em Pietra Dura & Salão Cerimonial Interno (cota 4.160 mm, enquadrada por interiorView)
  const floor=4160;
  box('hfMarmore',2,'Piso octogonal em mármore com incrustações florais',0,mY,mz,22200,60,22200);
  box('anel',3,'Biombo octogonal rendilhado em mármore (Jali)',0,floor,mz,16800,1380,16800,{color:'#efe9dc'});
  box('hfTapete',2,'Tapete persa imperial da câmara central',0,floor,mz,8800,18,7600);
  item('hfSofa',-2400,floor,mz-1900,0,1);
  item('hfSofa',2400,floor,mz-1900,0,1);
  item('hfSofaMod',-4500,floor,mz+100,90,.94);
  item('hfPoltrona',-2000,floor,mz+1900,165,.95);
  item('hfPoltrona',2000,floor,mz+1900,-165,.95);
  item('hfCentroCirc',-1900,floor,mz-100,0,.95);
  item('hfCentroCirc',1900,floor,mz-100,0,.95);
  item('hfMesaVidro',0,floor,mz-100,0,.92);
  item('hfAparador',0,floor,mz-4400,0,.96);
  item('hfEstante',-4400,floor,mz-4100,35,.92);
  item('hfEstante',4400,floor,mz-4100,-35,.92);
  item('hfMesa',4800,floor,mz+200,90,.9);
  for(const a of [-1,1])item('hfCadeira',4800,floor,mz+200+a*880,a>0?180:0,.9);
  item('hfPlanta',-5200,floor,mz+3400,0,.95);
  item('hfPlanta',5200,floor,mz+3400,0,.95);
  item('hfSamambaia',0,floor,mz+4500,0,.92);
  return;
 }

 if(id==='guggen'){
  const cx=-6000,cream='#e6e1d2';
  slab(0,-450,0,w,d,0,'hfConcreto',450);
  box('disco',0,'Embasamento circular da rotunda de Frank Lloyd Wright',cx,0,0,28400,350,28400,{color:cream});
  box('modulo',2,'Marquise contínua da 5ª Avenida',2500,4200,6800,42000,950,8600,{color:cream});
  box('modulo',3,'Ala Thannhauser e Monitor Building',15800,0,-3400,15600,21800,20800,{color:'#dedacb'});
  box('tamb',3,'Rotunda menor administrativa do Monitor',16800,4200,6200,13200,13800,13200,{color:cream});
  for(let k=0;k<3;k++)screen(15800,5600+k*5200,7050,13800,1650,35,{label:'Fita de janelas da ala Thannhauser'});

  // Rampa helicoidal contínua em ziggurat invertido (6 voltas) e claraboia nervurada
  const rings=6,N=32,pt=t=>{const r=11700+5500*t;return [cx+r*Math.cos(t*tau*rings),350+t*25700,r*Math.sin(t*tau*rings)]};
  for(let i=0;i<N*rings;i++){
   const a=pt(i/(N*rings)),c=pt((i+1)/(N*rings));
   bar('modulo',2,'Laje da rampa helicoidal expositiva',a,c,380,4200,{color:'#cdc2ae'});
   const rim=v=>[cx+(v[0]-cx)*1.12,v[1]+1450,v[2]*1.12];
   bar('modulo',3,'Parapeito contínuo em concreto branco',rim(a),rim(c),2850,700,{color:cream});
  }
  box('anel',4,'Anel superior do átrio da rotunda',cx,25850,0,39200,1550,39200,{color:cream});
  box('disco',4,'Cúpula-claraboia zenital de vidro',cx,27400,0,32400,360,32400,{color:'#a4c0c7'});
  for(let k=0;k<12;k++){
   const a=k*tau/12;
   bar('aco',4,'Nervura radial da claraboia',[cx+2400*Math.cos(a),27900,2400*Math.sin(a)],[cx+16200*Math.cos(a),27450,16200*Math.sin(a)],280,260,{color:cream});
  }

  // Piso de granilite do Átrio da Rotunda, Fonte Oval de Wright & Salão de Arte Contemporânea (cota 410 mm, enquadrado por interiorView)
  const floor=410;
  box('disco',2,'Piso de granilite com juntas circulares de latão',cx,350,0,23200,60,23200,{color:'#e3ddd0'});
  for(const r of [4200,7800,10800])ringBeam('aco',2,'Junta circular de latão no granilite',r,r,412,14,45,36,cx,0);
  // Fonte oval histórica no piso da rotunda
  box('anel',2,'Borda escultural da fonte da rotunda',cx+5400,floor,-4400,5200,420,4200,{color:cream});
  box('hfMosaicoAgua',2,'Espelho d’água da fonte de Wright',cx+5400,floor,-4400,4500,280,3500);

  box('hfTapete',2,'Tapete circular do salão do átrio',cx-1200,floor,600,6800,18,5400);
  item('hfSofa',cx-1400,floor,-1200,0,1);
  item('hfSofaMod',cx-3600,floor,600,90,.94);
  item('hfPoltrona',cx+900,floor,-100,-70,.95);
  item('hfPoltrona',cx+900,floor,1600,-110,.95);
  item('hfMesaVidro',cx-1200,floor,600,0,.95);
  item('hfCentroCirc',cx-1200,floor,2200,0,.9);
  item('hfAparador',cx-1400,floor,4300,180,.96);
  for(let k=-1;k<=1;k++)item('hfEstante',cx-6800,floor,k*2200,90,.92);
  item('hfMesa',cx+4200,floor,1800,0,.92);
  for(const a of [-1,1]){
   item('hfCadeira',cx+4200+a*900,floor,1800,a>0?90:-90,.9);
   item('hfCadeira',cx+4200,floor,1800+a*760,a>0?180:0,.9);
  }
  item('hfPlanta',cx-5400,floor,-4800,0,.95);
  item('hfPlanta',cx+4800,floor,4800,0,.95);
  item('hfSamambaia',cx-5200,floor,4600,0,.9);
  return;
 }

 if(id==='khufu'){
  // Platô de Gizé em calcário e calçada cerimonial
  slab(0,-800,0,w+12000,d+12000,0,'hfGranito',800);
  const levels=116,height=146500,stepH=height/levels;
  // Fiadas escalonadas de blocos de calcário com revestimento liso preservado no ápice e cavidade interna na cota da Câmara do Rei (j = 34..39)
  const hx0=-12500,hx1=12500,hz0=-10500,hz1=13500;
  for(let j=0;j<levels;j++){
   const span=w*(1-j/levels),y=j*stepH,half=span/2;
   const apex=j>=102,stage=j<10?1:apex?4:3;
   const col=apex?'#e5dbc5':j<3?'#dfd3ba':j%4?'#cdb184':'#d3ba91';
   const label=apex?'Revestimento liso em calcário de Tura '+(j+1):'Fiada de blocos de calcário '+(j+1);
   if(j>=34&&j<=39){
    box('modulo',stage,label,(-half+hx0)/2,y,0,half+hx0,stepH,span,{color:col});
    box('modulo',stage,label,(hx1+half)/2,y,0,half-hx1,stepH,span,{color:col});
    box('modulo',stage,label,(hx0+hx1)/2,y,(-half+hz0)/2,hx1-hx0,stepH,half+hz0,{color:col});
    box('modulo',stage,label,(hx0+hx1)/2,y,(hz1+half)/2,hx1-hx0,stepH,half-hz1,{color:col});
   }else{
    box('modulo',stage,label,0,y,0,span,stepH,span,{color:col});
   }
  }
  // Entrada original Norte com blocos de descarga em chevron na 14ª fiada
  const entZ=w*(1-13/levels)/2+200;
  for(const s of [-1,1])bar('modulo',3,'Bloco de descarga em chevron da entrada norte',[0,21800,entZ],[s*4800,18200,entZ],1400,1800,{color:'#dfd3ba'});

  // Câmara do Rei em Granito Vermelho de Assuã, Sarcófago de Quéops, Grande Galeria & Estação Arqueológica (cota 43.060 mm, enquadrada por interiorView)
  const kY=34*stepH,floor=Math.round(kY+120);
  box('hfGranito',2,'Laje de granito vermelho de Assuã da Câmara do Rei',0,kY,0,24800,120,23800);
  for(const s of [-1,1]){
   screen(0,floor,-9800,23800,5800,450,{mat:'hfGranito',color:'#a46d5c',label:'Parede norte de granito de Assuã'});
   screen(0,floor,12800,23800,5800,450,{mat:'hfGranito',color:'#a46d5c',label:'Parede sul da Câmara do Rei'});
   screen(s*11800,floor,1500,22600,5800,450,{mat:'hfGranito',color:'#a46d5c',angle:90,label:'Parede monolítica de granito'});
  }
  // Sarcófago monolítico de granito do Faraó Quéops no lado oeste da câmara
  const sx=-7600,sz=-2200;
  box('hfGranito',5,'Base do sarcófago real de granito',sx,floor,sz,1350,240,2650,{color:'#865244'});
  for(const s of [-1,1]){
   box('hfGranito',5,'Parede longitudinal do sarcófago de Quéops',sx+s*580,floor+240,sz,180,920,2650,{color:'#8e5748'});
   box('hfGranito',5,'Cabeceira do sarcófago real',sx,floor+240,sz+s*1230,980,920,180,{color:'#8e5748'});
  }
  // Bancadas em mísulas da Grande Galeria na porção sul da cavidade
  for(const s of [-1,1])box('hfPedra',2,'Rampa lateral da Grande Galeria',6800+s*2100,floor,7200,750,680,10400);

  // Mobiliário da Estação de Pesquisa Egiptológica e Lounge Museológico na Câmara do Rei
  box('hfTapete',2,'Tapete da estação arqueológica na Câmara do Rei',-400,floor,-1200,6200,18,4800);
  item('hfSofa',-400,floor,-2800,0,1);
  item('hfSofaMod',-2600,floor,-900,90,.92);
  item('hfPoltrona',1800,floor,-1600,-70,.95);
  item('hfPoltrona',1800,floor,100,-110,.95);
  item('hfCentro',-300,floor,-1000,0,.94);
  item('hfMesaVidro',-300,floor,600,0,.88);
  item('hfAparador',-400,floor,3200,180,.95);
  for(let k=-2;k<=2;k++)item('hfEstante',k*2300,floor,-8800,0,.94);
  item('hfMesa',5200,floor,-2400,0,.92);
  for(const a of [-1,1]){
   item('hfCadeira',5200+a*900,floor,-2400,a>0?90:-90,.9);
   item('hfCadeira',5200,floor,-2400+a*760,a>0?180:0,.9);
  }
  for(const dz of [-5400,-2400]){
   item('hfEscrivaninha',9200,floor,dz,90,.92);
   item('hfCadeira',8300,floor,dz,-90,.9);
  }
  for(const kx of [-5400,0,5400])item('hfArandela',kx,floor+1850,-9400,0,1);
  item('hfPlanta',-9200,floor,4200,0,.92);
  item('hfPlanta',3400,floor,4200,0,.92);
  item('hfEspada',-9200,floor,-6800,0,.9);
  return;
 }

 if(id==='golden'){
  const main=1280000,deckY=69000,red='#af563e';
  // Duas torres gêmeas escalonadas em estilo Art Déco com defensas elípticas no estreito
  for(const s of [-1,1]){
   const x=s*main/2;
   box('disco',0,'Defensa marítima de concreto da torre',x,-3200,0,38000,4200,56000,{color:'#b8b5ab'});
   box('sapata',0,'Bloco de fundação da torre',x,1000,0,31000,4500,48500);
   for(const q of [-1,1]){
    for(let seg=0;seg<4;seg++){
     const sy=5500+seg*55200,sh=55200,sw=8600-seg*1150,sd=6600-seg*850;
     box('pilar',1,'Coluna celular Art Déco da torre',x,sy,q*20500,sw,sh,sd,{color:red});
    }
   }
   for(let i=0;i<4;i++)box('viga',1,'Travessa horizontal Art Déco do portal',x,88000+i*41000,0,41000,6600,7600,{ry:90,color:red});
   for(let k=0;k<2;k++){
    const by=12000+k*26000;
    bar('aco',1,'Contraventamento em X inferior da torre',[x,by,-20500],[x,by+24000,20500],1800,1800,{color:red});
    bar('aco',1,'Contraventamento em X oposto da torre',[x,by,20500],[x,by+24000,-20500],1800,1800,{color:red});
   }
  }
  // Fort Point Histórico e grande arco metálico sob o vão de aproximação sul
  const fx=-725000;
  box('hfTijolo',1,'Fortaleza histórica de alvenaria de Fort Point',fx,0,0,46000,16500,32000);
  for(const s of [-1,1]){
   const archPt=t=>[fx+(t-.5)*92000,16500+48000*Math.sin(Math.PI*t),s*d*.48];
   for(let k=0;k<12;k++)bar('aco',1,'Arco treliçado sobre Fort Point',archPt(k/12),archPt((k+1)/12),2400,1800,{color:red});
  }
  // Blocos de ancoragem dos cabos nas extremidades
  for(const s of [-1,1])box('hfConcreto',1,'Maciço de ancoragem dos cabos principais',s*825000,0,0,58000,69000,34000);

  // Cabos catenários principais, pendurais verticais e treliça de rigidez do tabuleiro (até x = -786.000 para liberar o Pavilhão Vista Point)
  const cable=x=>x<-main/2||x>main/2?226000-(Math.abs(x)-main/2)*.61:deckY+9200+147800*(x/(main/2))**2;
  const N=106;
  for(let i=4;i<N;i++){
   const x=-w/2+i*w/N,nx=x+w/N,mx=(x+nx)/2;
   slab(mx,deckY,0,w/N,d,2,'laje',1150);
   box('modulo',2,'Faixa asfáltica de rolamento',mx,deckY+1150,0,w/N,90,d*.78,{color:'#484c50'});
   for(const s of [-1,1]){
    const z=s*d*.51;
    bar('aco',4,'Cabo catenário principal de 92 cm',[x,cable(x),z],[nx,cable(nx),z],1050,1050,{color:red});
    if(cable(mx)>deckY+1400){
     const ch=Math.max(100,cable(mx)-deckY-1100);
     box('aco',3,'Cabo pendural vertical',mx,deckY+1100,z,ch,240,240,{rz:90,y:deckY+1100+ch/2,color:red});
    }
    bar('aco',1,'Treliça longitudinal de rigidez do tabuleiro',[x,deckY-4200,z],[nx,deckY,z],560,420,{color:red});
    bar('aco',1,'Banzo inferior da treliça do tabuleiro',[x,deckY-4200,z],[nx,deckY-4200,z],520,420,{color:red});
   }
  }

  // Pavilhão Panorâmico Vista Point & Lounge de Observação na Ancoragem Sul (cota 69.160 mm, enquadrado por interiorView)
  const vx=-812000,vz=0,floor=69160,vw=18400,vd=15200;
  box('hfTerrazzo',2,'Piso de granilite do Pavilhão Vista Point',vx,deckY,vz,vw,160,vd);
  for(const s of [-1,1]){
   screen(vx,floor,vz+s*(vd/2-40),vw-200,3500,32,{label:'Vidraça panorâmica para a Baía de São Francisco'});
   screen(vx+s*(vw/2-40),floor,vz,vd-200,3500,32,{angle:90,label:'Fachada envidraçada do mirante da ponte'});
  }
  slab(vx,floor+3500,vz,vw+600,vd+600,4,'laje',220);
  box('hfTapete',2,'Tapete Art Déco do lounge do mirante',vx-2800,floor,vz-700,6000,18,4600);
  item('hfSofa',vx-2900,floor,vz-2200,0,1);
  item('hfSofaMod',vx-4900,floor,vz-250,90,.94);
  item('hfPoltronaExt',vx-700,floor,vz-1050,-70,.95);
  item('hfPoltronaExt',vx-700,floor,vz+650,-110,.95);
  item('hfCentroCirc',vx-2800,floor,vz-400,0,.92);
  item('hfMesaVidro',vx-2800,floor,vz+1150,0,.88);
  item('hfAparador',vx-2900,floor,vz+3800,180,.95);
  for(let k=-1;k<=1;k++)item('hfEstante',vx+k*2400,floor,vz-5800,0,.94);
  for(const [tx,tz] of [[vx+3100,vz-1800],[vx+3100,vz+1800]]){
   item('hfMesa',tx,floor,tz,0,.92);
   for(const a of [-1,1]){
    item('hfCadeira',tx+a*900,floor,tz,a>0?90:-90,.9);
    item('hfCadeira',tx,floor,tz+a*760,a>0?180:0,.9);
   }
  }
  item('hfPalmeira',vx-7200,floor,vz-5200,0,.96);
  item('hfPalmeira',vx+7200,floor,vz+5200,0,.96);
  item('hfPlanta',vx-7200,floor,vz+5200,0,.94);
  item('hfSamambaia',vx+7200,floor,vz-5200,0,.9);
  return;
 }

 // Burj Khalifa (SOM / Adrian Smith): Lago das Fontes de Dubai na base, planta tripartida em Y com recuos em espiral e Sky Lounge At.mosphere
 box('disco',0,'Bacia do Lago das Fontes de Dubai',0,-950,0,w*.94,550,d*.94,{color:'#d5cfc2'});
 box('disco',0,'Espelho d’água em mosaico do Burj Lake',0,-520,0,w*.88,360,d*.88,{color:'#4da3ad'});
 for(let r=1;r<=3;r++)ringBeam('modulo',0,'Anel de jatos coreografados da Fonte de Dubai',r*12000,r*12000,-120,180,320,32,-22000,24000);
 slab(0,-350,0,w*.54,d*.54,0,'hfGranito',350);

 // 30 módulos verticais em Y com recuos espiralados; no módulo j=15 (cota 360.000 mm) a Ala 0 abre o Sky Lounge "At.mosphere"
 const skyJ=15,skyY=skyJ*24000;
 for(let j=0;j<30;j++){
  const y=j*24000,level=1-j/33,inner=j===skyJ?7200:12200*level+2500;
  box('tamb',1,'Núcleo hexagonal central de concreto e aço',0,y,0,inner*2,24000,inner*2,{color:'#9eafb7'});
  for(let a=0;a<3;a++){
   const angle=a*tau/3,step=Math.floor((j+a*2)/4),len=Math.max(3800,62000-step*7700),W=inner*1.6,cx=Math.cos(angle)*len/2,cz=Math.sin(angle)*len/2;
   const isSkyWing=j===skyJ&&a===0;
   const wingY=isSkyWing?y+4200:y,wingH=isSkyWing?19800:24000;
   box('modulo',3,'Ala tripartida em Y com fachada prateada',cx,wingY,cz,len,wingH,W,{ry:-a*120,color:'#a4bbc3'});
   for(let f=isSkyWing?1:0;f<6;f++)box('laje',2,'Anel horizontal de aço inoxidável',cx,y+f*4000,cz,len+260,290,W+340,{ry:-a*120});
   box('tamb',3,'Lóbulo cilíndrico de extremidade da ala',2*cx,wingY,2*cz,W,wingH,W,{color:'#9eb9c2'});
  }
 }
 box('tamb',4,'Coroa metálica escalonada da torre',0,720000,0,6900,47000,6900,{color:'#b6c8d0'});
 pole(0,767000,0,1800,61000,'aco');

 // "At.mosphere" Sky Lounge & Observatório no Nível 122 (cota 360.200 mm, enquadrado por interiorView)
 const lx=16600,lz=0,floor=skyY+200,lw=17600,ld=13400;
 box('hfMarmore',2,'Piso de mármore imperial do Sky Lounge At.mosphere',lx,skyY,lz,lw,200,ld);
 for(const s of [-1,1])screen(lx,floor,s*(ld/2-40),lw-200,3800,32,{label:'Cortina de vidro panorâmica sobre Dubai'});
 screen(lx+lw/2-40,floor,0,ld-200,3800,32,{angle:90,label:'Mirante frontal de vidro do At.mosphere'});
 box('hfTapete',2,'Tapete árabe contemporâneo do Sky Lounge',lx-2800,floor,-600,6200,18,4800);
 item('hfSofa',lx-2900,floor,-2200,0,1);
 item('hfSofaMod',lx-4900,floor,-200,90,.94);
 item('hfPoltrona',lx-700,floor,-1000,-70,.95);
 item('hfPoltrona',lx-700,floor,650,-110,.95);
 item('hfMesaVidro',lx-2800,floor,-300,0,.95);
 item('hfCentroCirc',lx-2800,floor,1250,0,.88);
 item('hfAparador',lx-2900,floor,3600,180,.96);
 for(const [tx,tz] of [[lx+2600,-2100],[lx+2600,1700]]){
  item('hfMesa',tx,floor,tz,0,.94);
  for(const a of [-1,1]){
   item('hfCadeira',tx+a*920,floor,tz,a>0?90:-90,.9);
   item('hfCadeira',tx,floor,tz+a*780,a>0?180:0,.9);
  }
 }
 box('hfMarmore',5,'Sky Bar em mármore do At.mosphere',lx+5600,floor,200,780,940,3800);
 for(const k of [-1,0,1])item('hfBanqueta',lx+4900,floor,200+k*1100,90,.88);
 item('hfFrigo',lx+6900,floor,-2600,-90,.9);
 item('hfPia',lx+6900,floor,-1200,-90,.9);
 item('hfPalmeira',lx-7100,floor,-4900,0,.96);
 item('hfPalmeira',lx+7100,floor,4900,0,.96);
 item('hfPlanta',lx-7100,floor,4900,0,.94);
 item('hfSamambaia',lx+7100,floor,-4900,0,.9);
}
