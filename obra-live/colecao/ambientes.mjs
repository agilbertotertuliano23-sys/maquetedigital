import {kit} from './pecas.mjs';
import {materials} from '../catalogo.mjs';

export const ambientes=[
 {id:'casa-patio',name:'Casa do Pátio',original:'Projeto da Oficina',source:'Oficina de Maquetes',category:'Interiores',level:'Residência térrea',w:12800,d:8400,h:2900,n:1,
  note:'O estar e o jantar abrem para uma varanda sombreada. Uma galeria curta dá acesso ao dormitório e ao banho. O corte mostra a paginação do piso, os móveis e as passagens entre os ambientes.',
  rooms:[['Estar',[-6.32,-1.3,.05,1.25,-.96,3.3],1.85,-.18,.70],['Suíte',[2.65,6.25,.05,1.45,-.15,3.95],1.58,-.38,.91],['Jantar e cozinha',[-3.2,1.7,.05,1.55,-4,-.3],1.85,.34,.86]]},
 {id:'atelie-norte',name:'Ateliê Norte',original:'Projeto da Oficina',source:'Oficina de Maquetes',category:'Interiores',level:'Ateliê de arquitetura',w:13200,d:7400,h:3400,n:1,
  note:'Duas bancadas de desenho recebem luz lateral. Uma divisória de vidro separa a sala de reunião; a biblioteca de materiais e a recepção ficam junto à entrada.',
  rooms:[['Recepção',[-6.5,-2.15,.05,1.35,-.5,3.3],1.8,2.90,.69],['Bancadas',[-5.4,.65,.05,1.45,-3.55,-.5],2.15,.26,.79],['Reunião',[2.05,6.35,.05,1.55,-2.2,2.2],1.85,-.34,.81]]}
];

export function buildAmbiente(b,p){
 const {box,item}=kit(b),W=p.w,D=p.d,H=p.h,base=120;
 const clay='#c58e73',cream='#ede8de',oak='#bd986d',ink='#434541',sage='#819287';
 const solid=(label,x,y,z,w,h,d,color,stage=5,shape='caixa',ry=0)=>box('modulo',stage,label,x,y,z,w,h,d,{shape,color,ry});
 const timber=(label,x,y,z,w,h,d,color=oak,stage=5,ry=0)=>box('acMadeira',stage,label,x,y,z,w,h,d,{color,ry});
 const stone=(label,x,y,z,w,h,d,color,stage=5)=>box('acPedra',stage,label,x,y,z,w,h,d,{color});
 const wall=(x,z,w,angle=0,color=cream,bottom=base,height=H)=>box('acReboco',3,'Parede rebocada',x,bottom,z,w,height,145,{ry:angle,color});
 const linen=(label,x,y,z,w,h,d,color,ry=0)=>box('acTecido',5,label,x,y,z,w,h,d,{color,ry,shape:'estofado'});
 function glassBay(x,z,width,angle=0,bottom=base,height=H){
  const count=Math.max(2,Math.round(width/1250)),bay=width/count;
  for(let i=0;i<count;i++){
   const along=-width/2+(i+.5)*bay;
   const px=x+(angle?0:along),pz=z+(angle?-along:0);
   box('vidro',3,'Folha de vidro laminado',px,bottom+66,pz,bay-45,height-156,15,{ry:angle});
   const end=along-bay/2;
   solid('Montante de alumínio',x+(angle?0:end),bottom,z+(angle?-end:0),42,height,78,ink,3,'caixa',angle);
  }
  for(const y of [bottom,bottom+height-85])solid('Trilho das esquadrias',x,y,z,width,75,82,ink,3,'caixa',angle);
  solid('Fecho do último vão',x+(angle?0:width/2),bottom,z+(angle?-width/2:0),42,height,78,ink,3,'caixa',angle);
 }
 function windowBay(x,z,width,angle,sill,head){
  wall(x,z,width,angle,cream,base,sill);
  wall(x,z,width,angle,cream,base+head,H-head);
  glassBay(x,z,width,angle,base+sill,head-sill);
  solid('Peitoril de pedra',x,base+sill-35,z,width+30,35,230,'#d3c9b7',3,'caixa',angle);
 }
 function lamp(x,z){
  solid('Base da luminária',x,base,z,360,38,360,ink,5,'cilindro');
  solid('Haste da luminária',x,base+38,z,24,1190,24,'#9c835d',5,'cilindro');
  solid('Cúpula de linho',x,base+1228,z,395,225,395,'#e6d6ba',5,'cilindro');
 }
 function books(x,y,z,w,angle=0){
  const tones=['#c6ae8c','#525c52','#a3654c','#e9decc','#596a76'];
  for(let i=0;i<3;i++)solid('Livro encadernado',x+i*7,y+i*30,z,w-i*16,29,w*.68,tones[i],5,'caixa',angle+i*4);
 }
 function plant(x,z,scale,rotation=0){
  const size=460*scale,potHeight=420*scale;
  solid('Cachepô de terracota',x,base,z,size,potHeight,size,'#ac7e60',5,'vasoBarro');
  solid('Terra vegetal',x,base+potHeight*.91,z,size*.82,18,size*.82,'#51453a',5,'cilindro');
  for(let i=0;i<15;i++){
   const angle=i*137.508+rotation,a=angle*Math.PI/180,rad=(70+(i%4)*21)*scale;
   const y=base+potHeight+(120+(i%6)*78)*scale;
   const startX=x+rad*Math.cos(a),startZ=z-rad*Math.sin(a);
   const length=(410+(i%4)*78)*scale;
   b.bar('modulo',5,'Pecíolo',[x,base+potHeight*.94,z],[startX,y,startZ],11*scale,12*scale,{color:'#67714c'});
   solid('Folha ornamental',startX+length/2*Math.cos(a),y,startZ-length/2*Math.sin(a),length,260*scale,length*.43,
    ['#526d47','#698452','#76905c','#445f42'][i%4],5,'folhaLarga',angle);
  }
 }
 function cushions(x,z,turn=0){
  const direction=turn===180?-1:1;
  for(const side of [-1,1]){
   const px=x+side*560,pz=z-direction*130;
   const piece=linen('Almofada solta de linho',px,base+345,pz,390,345,175,side===1?sage:'#ceb692',turn+side*10);
   piece.rx=direction*-12;piece.rz=side*7;
  }
 }
 function door(x,z){
  // Folha recolhida junto à parede, com marco, puxador e passagem de 900 mm.
  const panel=timber('Porta de madeira aberta',x+440,base,z+425,870,2080,42,'#b79a75',3);
  for(const s of [-1,1])timber('Ombreira',x,base,z+s*453,146,2110,48,'#a78762',3);
  solid('Maçaneta em latão',panel.x+290,base+990,panel.z-30,120,16,35,'#94784d',3);
 }
 function dining(x,z){
  // Altura de jantar; a mesa original é uma mesa alta.
  const m=materials.acMesaRedonda;
  box('acMesaRedonda',5,'Mesa de jantar redonda',x,base,z,1380,755,1380,{shape:m.shape});
  for(const [dx,dz,a] of [[0,-940,0],[940,0,-90],[0,940,180],[-940,0,90]])item('hfCadeira',x+dx,base,z+dz,a);
  item('acVaso',x,base+755,z,0,.58);
 }
 function rug(x,z,w,d,color){
  box('acTecido',2,'Tapete de trama baixa',x,base,z,w,12,d,{color});
 }
 solid('Fundação do volume',0,-180,0,W+160,180,D+160,'#a8a297',0);
 solid('Laje térrea',0,0,0,W,100,D,'#c5bfb2',1);
 const pitch=260,count=Math.ceil(D/pitch);
 for(let j=0;j<count;j++){
  const z=-D/2+(j+.5)*D/count;
  for(let start=-W/2-(j%3)*760;start<W/2;start+=2500){
   const a=Math.max(-W/2,start),c=Math.min(start+2500,W/2);
   if(c-a>4)timber('Régua de piso', (a+c)/2,100,z,c-a-2,20,D/count-2,['#bea380','#c4a783','#b69b79'][(j+Math.round((start+W)/2500))%3],2);
  }
 }
 wall(-W/2,0,D,90);
 const northWindow=p.id==='casa-patio'?[-5750,-1810]:[-5350,400];
 const [left,right]=northWindow;
 wall((-W/2+left)/2,-D/2,left+W/2);wall((right+W/2)/2,-D/2,W/2-right);
 windowBay((left+right)/2,-D/2,right-left,0,1130,H-440);
 const sideWindow=p.id==='casa-patio'?[620,3150]:[-1740,1740];
 const [near,far]=sideWindow;
 wall(W/2,(-D/2+near)/2,near+D/2,90);wall(W/2,(far+D/2)/2,D/2-far,90);
 windowBay(W/2,(near+far)/2,far-near,90,850,H-410);
 solid('Cobertura com platibanda',0,base+H,0,W+200,180,D+200,'#dad5ca',4);
 if(p.id==='casa-patio'){
  wall(4350,D/2,4100);glassBay(-2100,D/2,8500);
  // Portas de 950 mm dão acesso à ala íntima e ao banho.
  wall(2200,2250,3900,90);wall(2200,-2425,3550,90);wall(2200,-175,950,90,cream,base+2100,H-2100);
  wall(5225,-650,2350);wall(4050,-3260,1880,90);wall(4050,-1010,720,90);
  wall(4050,-1835,930,90,cream,base+2100,H-2100);
  door(2200,-175);door(4050,-1835);
  // Estar, aparador e cozinha linear.
  rug(-3650,1510,3880,2570,'#c8bdab');item('hfSofa',-3820,base+12,520);
  item('hfCentro',-3540,base+12,1720);item('hfPoltrona',-2110,base+12,2180,-125,.90);
  item('hfApoio',-5410,base,640);lamp(-5630,2090);cushions(-3820,520);
  plant(-5600,-430,.94);plant(1410,3430,.76,32);
  books(-3770,base+12+materials.hfCentro.h,1700,265,-8);
  item('hfAparador',-5990,base,2020,90,.77);
  dining(-520,-1820);
  for(let i=0;i<5;i++){
   const x=-5580+i*860;
   timber('Caixaria da cozinha',x,base,-3710,852,834,675,i%2?oak:'#b6936c');
   solid('Puxador cava',x,base+718,-3368,650,19,10,ink);
  }
  stone('Tampo contínuo de quartzo',-3860,base+834,-3710,4310,48,720,'#d7d2c3');
  solid('Cuba de embutir',-4920,base+882,-3680,550,12,360,'#73817c',5,'cuba');
  solid('Misturador',-4920,base+892,-3930,30,260,30,ink,5,'cilindro');
  solid('Bica do misturador',-4920,base+1130,-3840,28,28,186,ink);
  solid('Cooktop com mesa vitrocerâmica',-3120,base+884,-3690,610,15,420,'#353635');
  for(const dx of [-140,140])for(const dz of [-90,90])solid('Zona de indução',-3120+dx,base+900,-3690+dz,135,3,135,'#545451',5,'cilindro');
  timber('Prateleira de louças',-960,base+1440,-3990,1320,48,280);
  for(const x of [-1240,-960])item('acVaso',x,base+1488,-3990,0,.58);
  timber('Gabinete da ilha',-4360,base,-1920,1680,845,755,oak);
  stone('Tampo da ilha',-4360,base+845,-1825,1840,54,1030,'#c6bdac');
  for(const x of [-4850,-3890]){
   solid('Assento de banco alto',x,base+603,-1160,325,68,325,'#9d7452',5,'cilindro');
   for(const dx of [-98,98])for(const dz of [-98,98])solid('Pé do banco',x+dx,base,-1160+dz,31,605,31,ink);
  }
  item('acVaso',-4800,base+900,-1950,0,.70);books(-4030,base+900,-1870,250);
  // Cama, mesa lateral, banho e varanda.
  const bx=4380,bz=1850;
  rug(bx,bz,3020,2830,'#c4bcad');
  timber('Estrado de casal',bx,base+15,bz,1760,285,2100);
  linen('Cabeceira estofada',bx,base+50,bz-1060,1920,1060,160,sage);
  linen('Colchão',bx,base+300,bz,1770,245,2090,'#e8e4dc');
  linen('Edredom de linho',bx,base+515,bz+265,1840,190,1610,'#d6c7ad');
  for(const side of [-1,1])linen('Travesseiro',bx+side*448,base+540,bz-605,748,153,425,'#ede7dc',side*5);
  linen('Manta aos pés da cama',bx,base+680,bz+760,1860,47,435,clay);
  item('hfCriado',bx-1360,base,bz-640);item('acVaso',bx-1360,base+materials.hfCriado.h,bz-640,0,.63);
  item('hfCriado',bx+1370,base,bz-640);books(bx+1370,base+materials.hfCriado.h,bz-640,205);
  stone('Piso do banheiro',5210,base,-2460,2180,16,3380,'#b2b3a3',2);
  timber('Gabinete suspenso',5850,base+340,-1350,850,470,450);
  stone('Tampo do lavatório',5850,base+810,-1350,930,35,500,'#ddd9c9');
  solid('Cuba oval',5850,base+845,-1350,470,110,340,'#eee8df',5,'cuba');
  solid('Bacia sanitária',4590,base+16,-2850,410,405,640,'#e8e4dc',5,'estofado');
  box('vidro',3,'Painel fixo do box',5550,base+16,-3280,1310,1930,15);
  solid('Coluna do chuveiro',6080,base+825,-4100,36,1210,36,ink,5,'cilindro');
  solid('Braço da ducha',6080,base+2030,-3960,28,32,290,ink);
  solid('Espalhador da ducha',6080,base+2007,-3820,200,23,200,ink,5,'cilindro');
  for(let i=0;i<3;i++){
   timber('Módulo de rouparia',2530,base,-3330+i*650,525,2250,646,'#b19b7e');
   solid('Puxador de rouparia',2804,base+1040,-3540+i*650,18,220,16,ink);
  }
  plant(-5380,4890,.77);plant(1360,4860,.65,64);
  stone('Soleira da varanda',-2120,0,4910,8620,120,1420,'#b9b4a2',2);
  for(let x=-6050;x<2050;x+=360)timber('Brise do pergolado',x,base+H,4880,58,128,1460,oak,4);
  for(const x of [-6140,1940])timber('Pilar da varanda',x,base,5450,120,H,120,oak,1);
 }else{
  wall(-5280,D/2,2640);glassBay(1980,D/2,9240);wall(-3300,D/2,1320,0,cream,base+2240,H-2240);
  // Vão de entrada entre o painel e o início da fachada envidraçada.
  glassBay(2000,-1830,3670,90);glassBay(2000,2490,2370,90);
  for(const x of [-4220,-1340]){
   item('hfEscrivaninha',x,base,-2580);
   item('hfCadeira',x,base,-1540,180);
   const desktop=base+materials.hfEscrivaninha.h;
   solid('Base do monitor',x,desktop,-2770,300,15,175,ink);
   solid('Braço do monitor',x,desktop+15,-2770,42,170,42,ink);
   solid('Monitor de desenho',x,desktop+155,-2770,650,380,38,ink);
   solid('Painel do monitor',x,desktop+172,-2749,622,350,4,'#53686a');
   books(x-640,desktop,-2440,280,-6);
   solid('Prancha de desenho',x+580,desktop,-2490,490,5,315,'#ebe4d3',5,'caixa',-7);
  }
  rug(-4250,1480,3570,2560,'#c4aa8c');item('hfSofa',-4700,base+12,2550,180);
  item('hfCentro',-4390,base+12,1410);item('hfPoltrona',-2840,base+12,1050,-58,.9);
  item('acVaso',-4570,base+12+materials.hfCentro.h,1400,0,.61);lamp(-5900,2440);
  cushions(-4700,2550,180);plant(-5880,480,.91,57);plant(5770,2470,1.02);
  timber('Mesa de maquetes',-180,base+842,1590,1880,58,900);
  for(const dx of [-760,760])for(const dz of [-320,320])solid('Pé da mesa de maquetes',-180+dx,base,1590+dz,52,842,52,ink);
  solid('Base de estudo volumétrico',-300,base+900,1580,1040,34,640,'#dad3c3');
  for(let i=0;i<3;i++)solid('Pavilhão em escala',-600+i*295,base+934,1530+(i%2)*85,240,145+i*88,345,'#eaddc8');
  books(495,base+900,1590,245);
  item('hfEstante',-6180,base,-150,90,.87);
  for(let i=0;i<4;i++)books(-6160,base+100+i*392,-270,285,90);
  dining(4250,-130);
  item('hfAparador',4480,base,-3240);
  item('acVaso',5170,base+materials.hfAparador.h,-3240,0,.91);
  books(3870,base+materials.hfAparador.h,-3220,305);
  for(let i=0;i<5;i++)solid('Amostra de acabamento',-590+i*298,base+1300,-3610,255,425,42,[sage,clay,oak,cream,ink][i]);
 }
}
