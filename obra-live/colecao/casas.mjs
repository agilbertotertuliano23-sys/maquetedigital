import {kit,tau} from './pecas.mjs';
export function houses(b,p){
 const {w,d,h,id}=p,{box,slab,pole,grid,front,room,screen,steps,living,item,bed,pitched}=kit(b);
 const floor=(x,y,z,W,D,mat='hfCereja')=>slab(x,y,z,W,D,2,mat,100);
 const lid=(x,y,z,W,D,mat='laje')=>slab(x,y,z,W,D,4,mat,150);
 const partition=(x,y,z,L,angle)=>screen(x,y,z,L,2350,95,{mat:'parede',angle});
 if(id==='dave'){
  slab(0,-250,0,w,d,0,'radier',250);floor(0,0,0,w,d);
  room(1200,100,0,w-2400,d,h,'hfCedro',4);
  for(const s of [-1,1])pole(-w/2+150,100,s*(d/2-160),130,h,'pilarMad');
  pitched(0,h,0,w,d,1350);living(-2200,100,0,5300,4100);bed(4800,100,0,3800,4200,false);
  partition(1200,100,-1250,2900,90);return;
 }
 if(id==='villaverde'){
  slab(0,-250,0,w,d,0,'radier',250);
  for(let i=0;i<2;i++){
   const y=i*h;floor(-w/4,y,0,w/2,d);room(-w/4,y+100,0,w/2,d,h-100,'hfCedro',2);
   for(const z of [-d/2,d/2]){pole(w/2-80,y,z,160,h,'pilarMad');box('vigaMad',1,'Quadro de expansão',w/4,y+h-170,z,w/2,170,120)}
  }
  pitched(0,2*h,0,w,d,1850);living(-w/4,100,0,3900,4300);bed(-w/4,h+100,0,3700,4300);
  steps(-w*.35,100,-d*.38,800,h,d*.38,15);return;
 }
 if(id==='cabanon'){
  slab(0,-160,0,w,d,0,'radier',160);floor(0,0,0,w,d);room(0,100,0,w,d,h,'hfCedro',2);
  box('telha',4,'Cobertura de uma água',0,h+225,0,w+260,80,d+360,{rx:6,color:'#817e71'});
  for(const s of [-1,1])for(let i=0;i<20;i++)box('tora',3,'Costaneira vertical da cabana',s*(w/2+52),100,(i-9.5)*d/20,130,h,150);
  item('hfSolteiro',-950,100,-300,0,.90);item('hfMesa',580,100,-550,90,.68);item('hfCadeira',680,100,390,0,.78);
  return;
 }
 if(id==='guiette'){
  slab(0,-300,0,w,d,0,'radier',300);
  for(let i=0;i<3;i++){
   const y=i*h,depth=i===2?d*.72:d,z=(depth-d)/2;
   floor(0,y,0,w,d);room(0,y+100,z,w,depth,h-100,'hfConcreto',i===2?1:2);
   if(i===2)screen(0,y+180,z+depth/2+65,w*.83,h*.74,20);
   if(i<2)steps(-w*.36,y+100,-d*.31,850,h,3450,16);
  }
  lid(0,3*h,-d*.14,w,d*.72);living(0,100,0,w*.84,d*.44);bed(0,h+100,-2300,w*.76,4500);
  item('hfPoltrona',1000,2*h+100,-1500);item('hfPia',700,100,-d*.43);item('hfFrigo',2230,100,-d*.43);return;
 }
 if(id==='eames'){
  slab(0,-170,0,w,d,0,'radier',170);
  for(const [x,W] of [[-w*.19,w*.58],[w*.37,w*.24]]){
   floor(x,0,0,W,d);grid(x,100,0,W,d,2*h,Math.round(W/3000),'aco');lid(x,2*h,0,W+400,d+350);
   for(let level=0;level<2;level++)for(const s of [-1,1])for(let i=0;i<Math.round(W/1900);i++){
    const N=Math.round(W/1900),xx=x-W/2+(i+.5)*W/N,col=['#b7473a','#d6b052','#3f617e','#d9d7cc'][(i+level)%4];
    const solid=(i+level+(s>0?1:0))%3===0;
    screen(xx,level*h+120,s*d/2,W/N-75,h-150,65,solid?{mat:'hfAluminio',color:col}:{});
    pole(xx-W/N/2,level*h,s*d/2,80,h,'aco');
   }
   floor(x-W*.25,h,0,W*.5,d,'deck');
  }
  living(-w*.20,100,0,9800,d*.8,true);bed(-w*.29,h+100,0,4500,d*.7);
  item('hfMesa',w*.36,100,-800);item('hfCadeira',w*.36,100,80);item('hfAparador',-w*.19,100,-d*.40);
  item('hfPia',-w*.40,100,-1800);item('hfFrigo',-w*.44,100,-1800);return;
 }
 if(id==='farnsworth'){
  const y=1550;for(const s of [-1,1])for(let i=0;i<4;i++){b.footing((i-1.5)*w*.25,s*d/2,650);pole((i-1.5)*w*.25,0,s*d/2,230,y+h,'aco')}
  floor(0,y,0,w,d,'hfMarmore');lid(0,y+h,0,w,d);
  const W=w*.7,x=w*.12;
  for(const s of [-1,1]){screen(x,y+100,s*(d/2-150),W,h-140,22);screen(x+s*W/2,y+100,0,d-250,h-140,22,{angle:90})}
  box('hfCereja',3,'Núcleo de serviços',x,y+100,-900,3600,2350,1550);
  floor(-w*.45,730,d*.60,w*.48,d*.72,'hfMarmore');steps(-w*.48,0,d*1.24,4300,730,-d*.32,5);
  living(5400,y+100,1500,7300,4000,true);item('hfEspreg',-w*.40,y+100,500);
  item('hfPia',x,y+100,-2100);item('hfFrigo',x+1450,y+100,-2100);return;
 }
 if(id==='savoye'){
  slab(0,-250,0,w,d,0,'radier',250);grid(0,0,0,w-2000,d-2000,h,4);
  room(-1800,0,-1200,w*.5,d*.56,h,'hfConcreto',3);floor(0,h,0,w,d,'hfGranito');
  for(const s of [-1,1])for(const [Y,H] of [[h+100,900],[2*h-650,650]]){
   screen(0,Y,s*d/2,w,H,180,{mat:'hfConcreto',color:'#eee9dc'});
   screen(s*w/2,Y,0,d-250,H,180,{angle:90,mat:'hfConcreto',color:'#eee9dc'});
  }
  for(const s of [-1,1])screen(0,h+1000,s*d/2,w-250,h-1650,25);
  lid(-w*.15,2*h,0,w*.70,d);living(-w*.17,h+100,d*.18,8800,6300,true);bed(-w*.24,h+100,-d*.25,5200,4500);
  b.bar('viga',2,'Rampa do terraço',[w*.24,h+100,-d*.35],[w*.24,2*h,d*.32],150,1500);
  for(let i=0;i<14;i++){const a=i/14*Math.PI*1.45,c=(i+1)/14*Math.PI*1.45;
   b.bar('modulo',4,'Parede curva do solário',[3200*Math.cos(a)-2000,2*h+1100,2300*Math.sin(a)],[3200*Math.cos(c)-2000,2*h+1100,2300*Math.sin(c)],2050,150)}
  return;
 }
 if(id==='bordeaux'){
  slab(0,-260,0,w,d,0,'radier',260);floor(-1300,0,0,w*.82,d,'hfGranito');
  room(-1300,100,0,w*.82,d,h-100,'hfPedra',4);
  floor(0,h,0,w,d,'hfMarmore');grid(0,h+100,0,w*.6,d*.65,h-100,1,'aco');
  for(const s of [-1,1])screen(0,h+100,s*d*.45,w*.75,h-130,20);
  floor(0,2*h,0,w,d,'hfCereja');
  for(const s of [-1,1])for(let i=0;i<10;i++)box('modulo',3,'Painel com abertura circular',(i-4.5)*w/10,2*h+100,s*d/2,w/10,h-100,190,{shape:'oculo',color:'#b3a39a'});
  for(const s of [-1,1])screen(s*w/2,2*h+100,0,d-190,h-100,180,{angle:90,mat:'hfConcreto'});
  lid(0,3*h,0,w,d);living(0,h+100,0,10200,7000,true);bed(-w*.27,2*h+100,0,6600,5000);
  item('hfAparador',-4300,h+100,-3700);item('hfPia',-7200,100,-2300);item('hfFrigo',-8700,100,-2300);return;
 }
 if(id==='robie'){
  slab(0,-330,0,w,d,0,'radier',330);
  for(const [x,z,W,D,y] of [[-2500,0,w*.79,d*.51,0],[3600,-3100,w*.74,d*.44,h],[-2000,3400,w*.81,d*.38,h],[3500,-1200,w*.36,d*.37,2*h]]){
   floor(x,y,z,W,D);room(x,y+100,z,W,D,h-100,'hfTijolo',Math.ceil(W/4200));pitched(x,y+h,z,W,D,750,1750,'telha');
  }
  box('hfTijolo',1,'Chaminé central',1100,0,-800,2700,h*3+1550,1900);
  living(-2500,h+100,3400,10500,4500,true);bed(3500,2*h+100,-1200,5500,4400);return;
 }
 // Fallingwater. Lajes cruzadas, núcleo de pedra, margens e leito do riacho.
 box('agua',0,'Leito do Bear Run',0,-780,2500,w*1.25,120,d*.50);
 for(const s of [-1,1])box('hfPedra',0,'Margem de rocha',0,-780,2500+s*d*.39,w*1.22,760,d*.25);
 box('hfPedra',1,'Núcleo da lareira',-w*.1,-150,-d*.12,3200,h*3+1000,4700);
 for(const [i,x,z,W,D] of [[0,0,0,w*.92,d*.60],[1,4500,1300,w*.63,d*.74],[2,-1800,-2300,w*.51,d*.46]]){
  const y=i*h;floor(x,y,z,W,D,'hfGranito');
  room(x-W*.12,y+100,z-D*.12,W*.55,D*.55,h-100,'hfPedra',3);
  for(const s of [-1,1])screen(x,y+100,z+s*D/2,W,770,160,{mat:'hfConcreto',color:'#cfbda0'});
  if(i===2)lid(x-W*.12,y+h,z-D*.12,W*.58,D*.58);
 }
 living(3000,100,-400,6500,4400,true);bed(2800,h+100,-1300,5000,4000);item('hfEspreg',6500,h+100,4800,90);
 item('hfAparador',2000,100,-3600);item('hfPia',7100,100,-3300);
}

