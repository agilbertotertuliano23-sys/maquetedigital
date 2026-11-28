import {kit,tau} from './pecas.mjs';
export function houses(b,p){
 const {w,d,h,id}=p,{box,bar,slab,pole,grid,front,room,screen,steps,living,bed,kitchen,bath,terrace,item,pitched}=kit(b);
 const floor=(x,y,z,W,D,mat='hfCereja')=>slab(x,y,z,W,D,2,mat,100);
 const lid=(x,y,z,W,D,mat='laje')=>slab(x,y,z,W,D,4,mat,150);
 const partition=(x,y,z,L,angle=0,mat='parede',H=2350)=>screen(x,y,z,L,H,95,{mat,angle,label:'Divisória interna'});

 if(id==='dave'){
  // 20K Dave's Home (Rural Studio) — varanda frontal profunda em deck de ipê, corpo em cedro e telhado metálico alongado.
  slab(0,-250,0,w,d,0,'radier',250);
  floor(-w/2+1300,0,0,2600,d,'hfIpe');
  floor(1300,0,0,w-2600,d,'hfCereja');
  steps(-w/2-380,0,0,760,100,1600,3);
  for(const z of [-d/2+160,-d/6,d/6,d/2-160])pole(-w/2+160,100,z,140,h-100,'pilarMad');
  box('vigaMad',1,'Viga frontal da varanda',-w/2+160,h-140,0,160,240,d-120);
  for(const s of [-1,1])box('vigaMad',1,'Frechal da varanda',-w/2+1400,h-140,s*(d/2-160),2500,220,140);
  room(1300,100,0,w-2600,d,h-100,'hfCedro',4);
  front(-5400,100,900,1800,h-100,'hfCedro',true);
  for(const x of [-2800,1800,5600])screen(x,950,-d/2+20,1500,1250,24,{mat:'vidro',label:'Janela posterior'});
  pitched(0,h,0,w,d,1350,550,'telha');
  // Varanda coberta (oeste)
  for(const s of [-1,1])item('hfPoltronaExt',-6850,100,s*1250,s<0?75:105,.88);
  item('hfCentroCirc',-6650,100,0,0,.76);
  box('canteiro',5,'Floreira da varanda',-7450,100,2350,900,420,440);
  item('hfSamambaia',-7450,420,2350,20,.82);
  item('hfPalmeira',-7400,100,-2300,0,.82);
  // Divisórias internas: sala/jantar (-5300..400), núcleo cozinha/banho (400..3800), suíte (3800..7900)
  partition(400,100,-1150,3300,90);
  partition(2100,100,350,3400,0);
  partition(3800,100,-1150,3300,90);
  living(-2450,100,150,5300,4700,false);
  item('hfEstante',-4850,100,-2450,0,.86);
  item('hfLareira',-450,100,-2550,0,.84);
  kitchen(2100,100,-1350,3100,2600,false);
  bath(2100,100,1650,2900,2100,false);
  bed(5850,100,0,3800,5000,true);
  return;
 }

 if(id==='villaverde'){
  // Villa Verde (ELEMENTAL) — metade esquerda edificada em 2 pisos + metade direita em pórtico de expansão sob telhado único.
  slab(0,-250,0,w,d,0,'radier',250);
  floor(w/4,0,0,w/2,d,'hfIpe');
  for(let i=0;i<2;i++){
   const y=i*h;
   floor(-w/4,y,0,w/2,d,'hfCarvalho');
   room(-w/4,y+100,0,w/2,d,h-100,'hfCedro',2);
   for(const z of [-d/2+100,0,d/2-100])pole(w/2-100,y+100,z,160,h-100,'pilarMad');
   for(const z of [-d/2+100,d/2-100])box('vigaMad',1,'Viga do quadro de expansão',w/4,y+h-180,z,w/2,180,140);
   box('vigaMad',1,'Frechal longitudinal',w/2-100,y+h-180,0,140,180,d-200);
  }
  for(let j=-3;j<=3;j++)box('caibro',1,'Barrote da expansão',w/4,h-110,j*1150,w/2-160,110,60);
  pitched(0,2*h,0,w,d,1850,520,'telha');
  // Térreo: sala/jantar, cozinha, escada e pátio coberto na metade de expansão
  partition(-1600,100,-1100,2600,0);
  living(-2250,100,1650,3900,4700,false);
  kitchen(-2050,100,-2800,3500,2600,false);
  steps(-3850,100,-3450,780,h,3100,15);
  terrace(2250,100,1100,3900,5200,false);
  item('hfMesa',2250,100,-2500,0,.78);
  for(const s of [-1,1])item('hfCadeira',2250+s*720,100,-2500,s>0?-90:90,.84);
  item('hfEstante',450,100,-3800,90,.85);
  // Pavimento superior: suíte principal + segundo quarto/estudo
  partition(-2250,h+100,-1050,4100,0);
  bed(-2200,h+100,1600,3900,4800,true);
  item('hfSolteiro',-3100,h+100,-2850,0,.90);
  item('hfCriado',-2150,h+100,-3500,0,.84);
  item('hfEscrivaninha',-1150,h+100,-2450,-90,.78);
  item('hfCadeira',-1750,h+100,-2450,90,.82);
  item('hfArmario',-3800,h+100,-1450,90,.82);
  return;
 }

 if(id==='cabanon'){
  // Le Cabanon (Le Corbusier) — célula modulor 3,66 × 3,66 m com costaneiras de pinho e marcenaria integrada.
  slab(0,-160,0,w,d,0,'radier',160);
  floor(0,0,0,w,d,'hfCarvalho');
  room(0,100,0,w,d,h-100,'hfCedro',2);
  box('telha',4,'Cobertura de uma água',0,h+210,0,w+420,80,d+480,{rx:6,color:'#817e71'});
  for(const s of [-1,1])for(let i=0;i<18;i++)box('tora',3,'Costaneira vertical da cabana',s*(w/2+55),100,(i-8.5)*d/18,120,h-100,150);
  for(let i=0;i<18;i++)box('tora',3,'Costaneira posterior',(i-8.5)*w/18,100,-d/2-55,150,h-100,120);
  box('hfAluminio',3,'Postigo modulor amarelo',-880,1050,d/2+70,720,720,28,{color:'#d6b052'});
  box('hfAluminio',3,'Postigo modulor vermelho',1100,1050,-200,28,720,720,{color:'#b7473a'});
  // Interior modulor completo (todos dentro de [-1680..1680])
  box('hfTapete',2,'Tapete modulor',-120,100,180,1650,16,1500);
  partition(520,100,-1120,1120,90,'hfNogueira',1950);
  partition(1120,100,-560,1050,0,'hfNogueira',1950);
  item('hfSofa',-620,100,1150,180,.66);
  item('hfSolteiro',-1120,100,-520,0,.82);
  item('hfCriado',-280,100,-1380,0,.76);
  item('hfMesa',760,100,320,90,.56);
  item('hfCadeira',120,100,320,-90,.76);
  item('hfBanqueta',760,100,1220,180,.78);
  item('hfArmario',1320,100,-120,-90,.74);
  item('hfCuba',160,100,-1420,0,.72);
  item('hfVaso',1220,100,-1280,0,.76);
  item('hfEspada',-1460,100,1380,0,.70);
  return;
 }

 if(id==='guiette'){
  // Maison Guiette (Le Corbusier, Antuérpia) — casa-ateliê estreita em estuque branco com grande pano de vidro e terraço no 3º nível.
  slab(0,-300,0,w,d,0,'radier',300);
  for(let i=0;i<3;i++){
   const y=i*h,depth=i===2?d*.72:d,z=(depth-d)/2;
   floor(0,y,0,w,d,i===0?'hfGranito':'hfCarvalho');
   room(0,y+100,z,w,depth,h-100,'hfEstuque',i===2?1:2);
   if(i===2){
    screen(0,y+180,z+depth/2+65,w*.84,h*.76,22,{mat:'vidro',label:'Caixilho duplo do ateliê'});
    for(const k of [-1,0,1])pole(k*w*.26,y+180,z+depth/2+70,45,h*.76,'aco');
    box('hfIpe',2,'Deck do terraço-jardim',0,y+100,d*.36,w-280,40,d*.26);
    screen(0,y+100,d/2-70,w,920,140,{mat:'hfEstuque',label:'Peitoril do terraço'});
    for(const s of [-1,1])screen(s*(w/2-70),y+100,d*.36,d*.28,920,140,{angle:90,mat:'hfEstuque',label:'Guarda-corpo lateral'});
   }
   if(i<2)steps(-w*.36,y+100,-d*.23,820,h,3350,16);
  }
  box('laje',4,'Marquise de entrada',-w*.22,h-120,d/2+480,2200,110,960);
  lid(0,3*h,-d*.14,w+200,d*.72+200);
  // Térreo (y=100): sala de estar, sala de jantar, cozinha gourmet, lavabo/banho e escada
  partition(350,100,-1350,4800,0);
  partition(-450,100,-4350,5500,90);
  living(250,100,2650,5200,7200,false);
  item('hfLareira',2650,100,1300,-90,.86);
  item('hfEstante',-2600,100,4800,90,.88);
  item('hfAparador',2550,100,5200,-90,.86);
  kitchen(1250,100,-4300,3100,4800,true);
  bath(-1750,100,-5500,2200,2900,false);
  // 1º pavimento (y=h+100): suíte frontal e quarto posterior
  partition(0,h+100,-400,w-300,0);
  bed(250,h+100,3200,5200,6200,true);
  bed(350,h+100,-3900,5000,5600,false);
  // 2º pavimento (y=2*h+100): ateliê de pintura + terraço-jardim frontal
  box('hfTapete',2,'Tapete do ateliê',0,2*h+100,-1800,3400,16,2800);
  item('hfEscrivaninha',0,2*h+100,950,0,.96);
  item('hfCadeira',0,2*h+100,80,0,.90);
  for(const s of [-1,1]){
   item('hfPoltrona',s*1450,2*h+100,-1850,s<0?30:-30,.92);
   item('hfEstante',s*2550,2*h+100,-4600,s<0?90:-90,.92);
  }
  item('hfMesaVidro',0,2*h+100,-1850,0,.78);
  item('hfPlanta',-2250,2*h+100,1850,0,.90);
  item('hfEspreg',-1150,2*h+140,5350,0,.86);
  item('hfCentroCirc',250,2*h+140,5350,0,.76);
  item('hfPoltronaExt',1450,2*h+140,5350,-25,.86);
  item('hfPalmeira',-2300,2*h+140,6450,0,.82);
  item('hfSamambaia',2300,2*h+140,6450,0,.82);
  return;
 }

 if(id==='eames'){
  // Eames House · Case Study House #8 — pavilhão Residência + pátio central em deck + pavilhão Estúdio em estrutura metálica.
  slab(0,-170,0,w,d,0,'radier',170);
  screen(0,100,-d/2-90,w,2*h-100,160,{mat:'hfConcreto',label:'Muro de arrimo do talude'});
  floor(6475,0,0,5550,d,'hfIpe');
  for(const [x,W] of [[-w*.19,w*.58],[w*.37,w*.24]]){
   floor(x,0,0,W,d,'hfCarvalho');
   grid(x,100,0,W,d,2*h,Math.round(W/3000),'aco');
   lid(x,2*h,0,W+420,d+380);
   const N=Math.round(W/1850);
   for(let level=0;level<2;level++)for(const s of [-1,1])for(let i=0;i<N;i++){
    const xx=x-W/2+(i+.5)*W/N,col=['#b7473a','#d6b052','#3f617e','#d9d7cc'][(i+level*2+(s>0?1:0))%4];
    const solid=(i+level+(s>0?1:0))%3===0;
    screen(xx,level*h+120,s*d/2,W/N-75,h-150,55,solid?{mat:'hfAluminio',color:col,label:'Painel Mondrian colorido'}:{mat:'vidro',label:'Caixilho modular Eames'});
    pole(xx-W/N/2,level*h,s*d/2,75,h,'aco');
   }
   for(const s of [-1,1])screen(x+s*W/2,120,0,d-140,2*h-150,45,{angle:90,mat:'vidro',label:'Empena envidraçada'});
   floor(x-W*.25,h,0,W*.5,d,'hfCarvalho');
   box('guarda',3,'Guarda-corpo do mezanino',x,h+950,0,d-260,55,55,{ry:90});
  }
  // Térreo da Residência (-17760..3700): estar de pé-direito duplo, jantar, lareira, cozinha e banho sob o mezanino
  partition(-8300,100,-950,3900,90);
  partition(-12800,100,0,5800,90);
  living(-2400,100,150,10400,5200,true);
  item('hfLareira',-7500,100,-2600,0,.90);
  item('hfEstante',-6000,100,-2550,0,.90);
  item('hfEstante',-4500,100,-2550,0,.90);
  kitchen(-10550,100,0,4100,5100,true);
  bath(-15200,100,-1100,3800,3200,true);
  steps(-8850,100,1350,820,h,-2600,14);
  // Mezanino da Residência (y=h+100): duas suítes/dormitórios
  partition(-13100,h+100,0,5800,90);
  bed(-10200,h+100,0,5200,5100,true);
  bed(-15400,h+100,0,4200,5100,false);
  // Pátio central entre Residência e Estúdio (x=6475)
  terrace(6475,100,0,4900,5200,false);
  // Pavilhão Estúdio (9250..18130): ateliê de design no térreo + estudo no mezanino
  box('hfTapete',2,'Tapete do estúdio Eames',13600,100,300,3600,16,2800);
  item('hfMesa',13200,100,350,0,.92);
  for(const s of [-1,1])for(const dx of [-550,550])item('hfCadeira',13200+dx,100,350+s*740,s>0?180:0,.90);
  item('hfEscrivaninha',16400,100,-1100,-90,.90);
  item('hfCadeira',15650,100,-1100,90,.88);
  item('hfPoltrona',10450,100,1450,35,.90);
  item('hfApoio',10450,100,550,0,.78);
  item('hfEstante',11600,100,-2550,0,.92);
  item('hfEstante',13200,100,-2550,0,.92);
  item('hfPia',16600,100,2100,180,.85);
  item('hfPlanta',10200,100,-2100,0,.90);
  item('hfEscrivaninha',11470,h+100,0,0,.86);
  item('hfCadeira',11470,h+100,-750,0,.85);
  return;
 }

 if(id==='farnsworth'){
  // Edith Farnsworth House (Mies van der Rohe) — plataformas flutuantes em travertino entre 8 perfis I de aço e núcleo em primavera.
  const y=1550;
  for(const s of [-1,1])for(let i=0;i<4;i++){
   const px=(i-1.5)*w*.26;
   b.footing(px,s*d/2,680);
   pole(px,0,s*d/2,220,y+h,'aco');
  }
  for(const s of [-1,1]){
   box('aco',1,'Viga perimetral da laje de piso',0,y-140,s*d/2,w,240,140);
   box('aco',1,'Viga perimetral da cobertura',0,y+h-100,s*d/2,w,250,140);
  }
  floor(0,y,0,w,d,'hfMarmore');
  lid(0,y+h,0,w,d);
  // Terraço intermediário inferior em travertino (y=730) + dois lances de degraus flutuantes
  floor(-w*.23,730,d*.56,w*.44,d*.48,'hfMarmore');
  for(const s of [-1,1])pole(-w*.23+s*w*.18,0,d*.76,180,730,'aco');
  steps(-w*.23,0,d*.95,3000,730,-d*.18,5);
  steps(-w*.23,730,d*.35,3000,820,-d*.18,5);
  // Envoltória de vidro (x=-4900..11500, W=16400) deixando o alpendre coberto a oeste (-11750..-4900)
  const W=16400,x=3300;
  for(const s of [-1,1]){
   screen(x,y+100,s*(d/2-150),W,h-130,22,{mat:'vidro',label:'Cortina de vidro Miesiana'});
   screen(x+s*W/2,y+100,0,d-300,h-130,22,{angle:90,mat:'vidro',label:'Cortina de vidro transversal'});
   for(let k=0;k<=6;k++)pole(x-W/2+k*W/6,y+100,s*(d/2-150),55,h-130,'aco');
  }
  // Núcleo central em madeira primavera (cozinha ao norte, lareira e estar ao sul, 2 banheiros nas extremidades do núcleo)
  box('hfCereja',3,'Núcleo de madeira primavera',2100,y+100,-550,5400,2350,2100);
  partition(-600,y+100,-550,2100,90,'hfCereja');
  partition(4800,y+100,-550,2100,90,'hfCereja');
  living(300,y+100,2250,8600,3200,true);
  item('hfLareira',2100,y+100,620,0,.92);
  kitchen(2100,y+100,-2900,5000,2100,false);
  bath(150,y+100,-550,1900,1850,false);
  bath(4050,y+100,-550,1900,1850,false);
  bed(8450,y+100,150,5200,6600,true);
  terrace(-8250,y+100,0,5400,6800,true);
  return;
 }

 if(id==='savoye'){
  // Villa Savoye (Le Corbusier) — pilotis, volume térreo curvo, piano nobile com janela em fita, rampa central, terraço-jardim e solário.
  slab(0,-250,0,w,d,0,'radier',250);
  grid(0,0,0,w-1800,d-1800,h,4);
  floor(-1400,0,-800,w*.56,d*.62,'hfTerrazzo');
  room(-1400,100,-800,w*.56,d*.62,h-100,'hfEstuque',3);
  for(let i=0;i<10;i++){
   const a=Math.PI+i/10*Math.PI,c=Math.PI+(i+1)/10*Math.PI;
   bar('vidro',3,'Curva envidraçada do hall térreo',[-1400+5200*Math.cos(a),100,-800+3800*Math.sin(a)],[-1400+5200*Math.cos(c),100,-800+3800*Math.sin(c)],h-200,28);
  }
  item('hfLavadora',-5200,100,-4200,0,.88);
  item('hfPia',-3900,100,-4200,0,.88);
  item('hfSolteiro',-5200,100,1400,0,.88);
  // 1º pavimento — Piano Nobile (y=h)
  floor(0,h,0,w,d,'hfGranito');
  box('hfCarvalho',2,'Assoalho do salão e suítes',-w*.16,h+70,0,w*.62,35,d*.88);
  box('hfTerrazzo',2,'Piso do terraço-jardim suspenso',w*.25,h+70,d*.14,w*.42,35,d*.62);
  for(const s of [-1,1])for(const [Y,H] of [[h+100,900],[2*h-650,650]]){
   screen(0,Y,s*d/2,w,H,180,{mat:'hfEstuque',color:'#f0ece1'});
   screen(s*w/2,Y,0,d-250,H,180,{angle:90,mat:'hfEstuque',color:'#f0ece1'});
  }
  for(const s of [-1,1]){
   screen(0,h+1000,s*d/2,w-250,h-1650,25,{mat:'vidro',label:'Janela em fita longitudinal'});
   screen(s*w/2,h+1000,0,d-300,h-1650,25,{angle:90,mat:'vidro',label:'Janela em fita transversal'});
  }
  // Rampa central da promenade architecturale e divisórias internas do Piano Nobile
  bar('viga',2,'Rampa da promenade',[-400,h+100,-2800],[-400,2*h,3200],160,1450);
  partition(-1250,h+105,200,6400,90);
  partition(450,h+105,200,6400,90);
  partition(-5600,h+105,400,8400,0);
  partition(-5600,h+105,-4200,8400,0);
  partition(5400,h+105,-3200,9600,0);
  screen(1600,h+105,3000,11200,h-220,24,{angle:90,mat:'vidro',label:'Caixilho do terraço-jardim'});
  steps(1350,h+105,-2200,860,h,2600,16);
  // Primeiro hfSofa centralizado no Piano Nobile para que interiorView enquadre todo o pavimento (raio < 12,5 m)
  item('hfSofa',-750,h+105,3650,0,.88);
  living(-5600,h+105,4700,8200,7200,true);
  item('hfLareira',-9400,h+105,4200,90,.90);
  kitchen(-7400,h+105,-1900,4400,3800,true);
  bed(-6900,h+105,-6500,5200,3900,true);
  bath(-2700,h+105,-6500,2400,3900,true);
  bed(5600,h+105,-6000,6400,4800,false);
  terrace(5800,h+105,1200,6800,6800,true);
  item('hfMesa',5800,h+105,6400,0,.88);
  for(const s of [-1,1])item('hfCadeira',5800+s*820,h+105,6400,s>0?-90:90,.88);
  // Cobertura parcial e solário curvo no 2º pavimento (y=2*h)
  lid(-w*.18,2*h,0,w*.64,d);
  lid(w*.24,2*h,-d*.30,w*.46,d*.40);
  box('hfTerrazzo',2,'Piso do solário da cobertura',-2000,2*h+115,200,5600,35,4400);
  for(let i=0;i<14;i++){
   const a=i/14*Math.PI*1.45,c=(i+1)/14*Math.PI*1.45;
   bar('modulo',4,'Parede curva do solário',[3200*Math.cos(a)-2000,2*h+1100,2300*Math.sin(a)],[3200*Math.cos(c)-2000,2*h+1100,2300*Math.sin(c)],2050,150,{color:'#eee9dc'});
  }
  item('hfEspreg',-2200,2*h+150,700,20,.88);
  item('hfEspreg',-1100,2*h+150,700,-15,.88);
  item('hfPalmeira',-3300,2*h+150,-600,0,.86);
  return;
 }

 if(id==='bordeaux'){
  // Maison à Bordeaux (OMA) — base pétrea escavada, nível intermediário envidraçado com plataforma-elevador 3×3,5 m e caixa superior com óculos.
  slab(0,-260,0,w,d,0,'radier',260);
  floor(-1300,0,0,w*.82,d,'hfGranito');
  room(-1300,100,0,w*.82,d,h-100,'hfPedra',4);
  // Nível térreo escavado: adega, lavanderia e copa de apoio
  kitchen(-5800,100,-3400,4600,3800,false);
  item('hfEstante',-9200,100,2200,90,.92);
  item('hfMesa',-4600,100,2400,0,.86);
  // Nível principal intermediário (y=h): pavilhão transparente + plataforma-elevador central + terraço leste
  floor(0,h,0,w,d,'hfMarmore');
  box('hfTerrazzo',2,'Piso da galeria envidraçada',-1200,h+70,0,w*.74,35,d*.84);
  grid(-800,h+100,0,w*.64,d*.68,h-100,2,'aco');
  pole(-5200,h+100,-2400,1100,h-100,'hfAluminio');
  for(const s of [-1,1])screen(-800,h+100,s*d*.44,w*.74,h-130,22,{mat:'vidro',label:'Fachada livre envidraçada'});
  for(const s of [-1,1])screen(-800+s*w*.37,h+100,0,d*.88,h-130,22,{angle:90,mat:'vidro',label:'Fechamento lateral de vidro'});
  // Plataforma-elevador central de 3,2 × 3,5 m que atravessa os 3 pisos
  box('hfCarvalho',2,'Plataforma-elevador central',-1200,h+85,-400,3200,65,3500);
  for(const s of [-1,1])pole(-1200+s*1650,100,-2150,140,3*h-150,'aco');
  for(const s of [-1,1])item('hfEstante',-1200+s*780,h+150,-1850,0,.92);
  item('hfEscrivaninha',-1200,h+150,250,0,.92);
  item('hfCadeira',-1200,h+150,-550,0,.90);
  // Ambientes do pavimento principal (y=h+105): estar, jantar, cozinha aberta, banho e terraço
  living(3600,h+105,900,8000,6600,true);
  item('hfLareira',3800,h+105,-4600,0,.92);
  item('hfAparador',-4800,h+105,-4600,0,.90);
  kitchen(-6200,h+105,-1600,4200,3800,true);
  partition(-5200,h+105,1800,4200,0);
  bath(-6400,h+105,3600,3400,2600,false);
  terrace(9800,h+105,0,3400,8600,true);
  // Nível superior (y=2*h): caixa de concreto perfurada por óculos circulares + viga-pórtico metálica no topo
  floor(0,2*h,0,w,d,'hfCereja');
  for(const s of [-1,1])for(let i=0;i<10;i++)box('modulo',3,'Painel de concreto com óculo',(i-4.5)*w/10,2*h+100,s*d/2,w/10,h-100,190,{shape:'oculo',color:'#b3a39a'});
  for(const s of [-1,1])screen(s*w/2,2*h+100,0,d-190,h-100,180,{angle:90,mat:'hfConcreto'});
  lid(0,3*h,0,w,d);
  box('aco',1,'Viga-pórtico superior',1800,3*h+150,0,1600,920,d+1400);
  pole(-8800,0,0,150,3*h+600,'aco');
  partition(-2600,2*h+100,0,d-400,90);
  partition(2200,2*h+100,0,d-400,90);
  bed(-6400,2*h+100,200,6400,5600,false);
  bath(0,2*h+100,2600,3400,3400,true);
  bed(6200,2*h+100,200,7200,5600,true);
  return;
 }

 if(id==='robie'){
  // Frederick C. Robie House (Frank Lloyd Wright) — tijolo romano, bordas de calcário, beirais em balanço, proa oeste e lareira central.
  slab(0,-330,0,w,d,0,'radier',330);
  for(const [x,z,W,D,y,over] of [
   [-1800,0,w*.78,d*.52,0,900],
   [3800,-3300,w*.62,d*.38,h,1650],
   [-1200,2500,w*.64,d*.40,h,2150],
   [2800,-900,w*.38,d*.41,2*h,1750]
  ]){
   floor(x,y,z,W,D,'hfCarvalho');
   room(x,y+100,z,W,D,h-100,'hfTijolo',Math.ceil(W/3800));
   box('hfMarmore',3,' Pingadeira de calcário Prairie',x,y+920,z+D/2+40,W+160,95,220);
   pitched(x,y+h,z,W,D,780,over,'telha');
  }
  // Terraço-proa oeste e varanda longitudinal sul com parapeitos de tijolo romano e pingadeiras de calcário
  floor(-15200,h,2500,7600,5800,'hfPedra');
  for(const s of [-1,1]){
   screen(-15200,h+100,2500+s*2800,7600,920,220,{mat:'hfTijolo',label:'Parapeito da proa oeste'});
   box('hfMarmore',3,'Pingadeira de calcário da proa',-15200,h+1020,2500+s*2800,7760,90,300);
   box('canteiro',5,'Urna Prairie de calcário',-18450,h+100,2500+s*2350,920,760,920);
   item('hfSamambaia',-18450,h+760,2500+s*2350,0,.88);
  }
  screen(-19000,h+100,2500,5800,920,220,{angle:90,mat:'hfTijolo',label:'Fechamento frontal da proa'});
  floor(-1200,h,6450,23600,1300,'hfPedra');
  screen(-1200,h+100,7050,23600,860,180,{mat:'hfTijolo',label:'Guarda-corpo da galeria sul'});
  box('hfMarmore',3,'Pingadeira da galeria sul',-1200,h+960,7050,23760,85,260);
  // Chaminé central de tijolo romano e lareira dupla entre estar e jantar
  box('hfTijolo',1,'Chaminé central em tijolo romano',-600,0,1200,2400,3*h+1650,1700);
  steps(1200,100,-1200,920,h,2800,16);
  // Interior do Piano Nobile (y=h+100): primeiro hfSofa junto à lareira central para interiorView cobrir todo o pavimento principal
  item('hfSofa',-600,h+100,2850,180,.92);
  item('hfLareira',-1850,h+100,1200,-90,.92);
  item('hfLareira',650,h+100,1200,90,.92);
  living(-6400,h+100,2500,8600,5000,true);
  // Sala de jantar formal a leste da chaminé
  box('hfTapete',2,'Tapete da sala de jantar Prairie',5200,h+100,2500,4800,18,3400);
  item('hfMesa',5200,h+100,2500,0,1.02);
  for(const s of [-1,1]){
   for(const dx of [-680,0,680])item('hfCadeira',5200+dx,h+100,2500+s*820,s>0?180:0,.92);
   item('hfCadeira',5200+s*1520,h+100,2500,s>0?-90:90,.92);
  }
  item('hfAparador',8600,h+100,2500,-90,.94);
  item('hfEstante',5200,h+100,150,0,.94);
  item('hfPlanta',8800,h+100,4600,0,.90);
  // Ala norte do Piano Nobile: biblioteca/escritório, banho e cozinha completa
  partition(-2400,h+100,-3300,5200,90);
  partition(2200,h+100,-3300,5200,90);
  item('hfEscrivaninha',-4600,h+100,-2400,0,.92);
  item('hfCadeira',-4600,h+100,-3200,0,.90);
  item('hfEstante',-3200,h+100,-5400,0,.92);
  bath(-6800,h+100,-3300,3200,4200,true);
  kitchen(5800,h+100,-3300,5800,4400,true);
  // Terraço-proa oeste mobiliado dentro do raio de visão
  for(const s of [-1,1])item('hfPoltronaExt',-12200,h+100,2500+s*1300,s<0?25:-25,.90);
  item('hfCentroCirc',-12000,h+100,2500,0,.80);
  // 3º pavimento (belvedere, y=2*h+100): suítes superiores
  partition(2800,2*h+100,-900,6400,90);
  bed(-200,2*h+100,-900,5600,5400,true);
  bed(5800,2*h+100,-900,5400,5400,false);
  return;
 }

 // Fallingwater (Frank Lloyd Wright) — Bear Run com salto d'água, rochas de arenito, núcleo de pedra e bandejas em balanço ocre.
 box('agua',0,'Curso superior do Bear Run',-1200,-780,-1200,w*1.18,140,d*.42);
 box('agua',0,'Salto da cascata Bear Run',-800,-1480,3150,w*.56,780,420);
 box('agua',0,'Poço inferior do Bear Run',0,-1520,6200,w*1.22,160,d*.36);
 for(const s of [-1,1])box('hfPedra',0,'Laje natural de arenito',0,-780,1800+s*d*.38,w*1.18,760,d*.24);
 box('hfPedra',1,'Núcleo vertical da chaminé',-2400,-700,-2400,3600,3*h+1750,4800);
 for(const x of [-6400,-1200,3400])box('hfPedra',1,'Pilar-mísula de arenito',x,-650,-1800,1100,h+650,4200);
 // Três níveis de bandejas em balanço com guarda-corpos ocre (#cfbda0)
 for(const [i,x,z,W,D] of [[0,0,-200,w*.86,d*.62],[1,2600,900,w*.66,d*.74],[2,-1600,-2200,w*.52,d*.48]]){
  const y=i*h;
  floor(x,y,z,W,D,'hfPedra');
  room(x-W*.08,y+100,z-D*.08,W*.58,D*.58,h-100,'hfPedra',3);
  for(const s of [-1,1]){
   screen(x,y+100,z+s*D/2,W,820,170,{mat:'hfConcreto',color:'#cfbda0',label:'Bandeja ocre em balanço'});
   screen(x+s*W/2,y+100,z,D-170,820,170,{angle:90,mat:'hfConcreto',color:'#cfbda0',label:'Guarda-corpo lateral ocre'});
  }
  screen(x+W*.06,y+920,z+D*.22,W*.62,h-1020,24,{mat:'vidro',label:'Caixilho contínuo Fallingwater'});
  if(i===2)lid(x-W*.08,y+h,z-D*.08,W*.64,D*.64);
 }
 // Terraço sul em grande balanço sobre a cascata no 1º nível + escada suspensa que desce à água
 floor(-1200,0,5400,12800,4800,'hfPedra');
 screen(-1200,100,7750,12800,820,170,{mat:'hfConcreto',color:'#cfbda0',label:'Peitoril da ponte sobre a cascata'});
 for(const s of [-1,1])screen(-1200+s*6320,100,5400,4700,820,170,{angle:90,mat:'hfConcreto',color:'#cfbda0'});
 for(let j=0;j<10;j++)box('ripa',4,'Pérgola de concreto da fachada',2800+j*680,h-120,-4200,120,140,2600);
 steps(3400,-720,3800,1150,820,-2400,7);
 for(const z of [1800,2700,3600])pole(2850,-680,z,45,h+680,'aco');
 // Interior do 1º nível (y=100): rocha natural da lareira, estar principal, alcova de estudo, jantar, cozinha, banho e terraços
 box('hfPedra',2,'Afloramento rochoso da lareira',-2200,100,-500,2200,220,1800);
 item('hfLareira',-2200,100,-1500,0,1);
 living(2100,100,150,8600,5400,true);
 item('hfSofa',-4400,100,2400,180,.94);
 item('hfCentroCirc',-4400,100,1150,0,.80);
 item('hfEscrivaninha',7600,100,1700,-90,.90);
 item('hfCadeira',6750,100,1700,90,.88);
 item('hfEstante',8300,100,-500,-90,.92);
 item('hfAparador',2400,100,-4200,0,.94);
 partition(-4300,100,-2200,5600,90);
 kitchen(-7400,100,-2900,5200,4000,true);
 bath(-7600,100,1500,3200,2600,false);
 terrace(-1200,100,5500,9200,3200,true);
 item('hfEspreg',-8600,100,3900,90,.88);
 item('hfPalmeira',-10200,100,4500,0,.86);
 // 2º nível (y=h+100): suíte principal, quarto de hóspedes, banho com banheira e terraço em balanço com espreguiçadeiras
 bed(1800,h+100,-1400,6000,5200,true);
 bed(7600,h+100,-1400,5000,5000,false);
 bath(-3400,h+100,-2000,3200,3200,true);
 terrace(3200,h+100,5400,8600,3600,true);
 // 3º nível (y=2*h+100): galeria/estudo superior e terraço privativo
 bed(-1800,2*h+100,-2200,5600,4600,false);
 item('hfEspreg',2600,2*h+100,-1400,0,.88);
 item('hfPoltronaExt',2600,2*h+100,-3100,-25,.88);
}
