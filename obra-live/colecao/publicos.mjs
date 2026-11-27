import {kit,tau} from './pecas.mjs';
function stadium(b,p){
 const {w,d,id}=p,{box,bar,ringBeam,slab,pole}=kit(b),oval=id==='ninho',radiusX=w/2,radiusZ=d/2;
 const pitchX=105000,pitchZ=68000,innerX=oval?96000:80000,innerZ=oval?51500:48000;
 const height=id==='maracana'?32000:id==='wembley'?47500:49000;
 box('disco',0,'Base elíptica da arena',0,-1200,0,w,1200,d,{color:'#aba9a0'});
 if(oval)box('disco',2,'Pista de atletismo',0,40,0,186000,150,94000,{color:'#b56a55'});
 box('grama',2,'Campo de futebol',0,230,0,pitchX,100,pitchZ);
 for(let i=0;i<10;i+=2)box('grama',2,'Faixa do gramado',((i+.5)/10-.5)*pitchX,330,0,pitchX/10,10,pitchZ,{color:'#86ab73'});
 function line(a,c,width=180){bar('modulo',5,'Marcação do campo',[a[0],360,a[1]],[c[0],360,c[1]],24,width,{color:'#f6f4e1'})}
 for(const s of [-1,1]){
  const x=s*pitchX/2;line([x,-pitchZ/2],[x,pitchZ/2]);line([-pitchX/2,s*pitchZ/2],[pitchX/2,s*pitchZ/2]);
  const pen=x-s*16500;line([pen,-20160],[pen,20160]);for(const side of [-1,1])line([x,side*20160],[pen,side*20160]);
  for(const zz of [-3660,3660])pole(x,350,zz,200,2440,'aco');
  box('aco',5,'Travessão da baliza',x,2790,0,7320,150,160,{ry:90,color:'#f5f4e8'});
 }
 line([0,-pitchZ/2],[0,pitchZ/2]);ringBeam('modulo',5,'Círculo central',9150,9150,360,24,180);
 const count=48,rows=id==='maracana'?10:13;
 for(let i=0;i<count;i++){
  const a=i/count*tau,c=(i+1)/count*tau,mid=(a+c)/2;
  function band(rx,rz,y,hh,width,mat,label,col){
   bar(mat,mat==='telha'?4:2,label,[rx*Math.cos(a),y,rz*Math.sin(a)],[rx*Math.cos(c),y,rz*Math.sin(c)],hh,width,{color:col});
  }
  for(let j=0;j<rows;j++){
   const t=(j+.5)/rows,rx=innerX+(radiusX-innerX)*.88*t,rz=innerZ+(radiusZ-innerZ)*.88*t;
   band(rx,rz,1800+height*.78*t,height*.65/rows,(radiusZ-innerZ)*.9/rows,'modulo','Fileira de arquibancada',id==='maracana'?['#91b9d0','#d0bb63','#8bb392'][Math.floor(j/4)%3]:oval?'#af695c':'#ba594d');
  }
  const y=height*(oval?.88+.14*Math.cos(2*mid):1);
  band(radiusX*.86,radiusZ*.84,y,550,Math.min(radiusX,radiusZ)*.26,'telha','Painel da cobertura',oval?'#a0a6a5':'#e7e8e1');
  const x=radiusX*Math.cos(a),z=radiusZ*Math.sin(a);
  pole(x,0,z,oval?1450:1100,y);
  if(oval){
   for(const jump of [3,-4])bar('aco',3,'Diagonal do ninho',[x,0,z],[radiusX*Math.cos(a+jump*tau/count),y,radiusZ*Math.sin(a+jump*tau/count)],1100,1100,{color:'#bac1be'});
  }else bar('aco',1,'Viga radial',[x,y,z],[radiusX*.70*Math.cos(a),y-950,radiusZ*.71*Math.sin(a)],650,520);
 }
 if(id==='wembley'){
  const curve=t=>[w*(t-.5),8000+125000*Math.sin(Math.PI*t),-d*.42-17000*Math.sin(Math.PI*t)];
  for(let i=0;i<32;i++){
   const a=curve(i/32),c=curve((i+1)/32);bar('aco',4,'Arco inclinado',a,c,3400,3400,{color:'#edece3'});
   if(i>3&&i<29&&i%2===0)bar('aco',4,'Tirante do arco',a,[a[0]*.75,height,-d*.27],310,310);
  }
 }
}
export function publicWorks(b,p){
 const {w,d,id}=p,{box,bar,slab,ringBeam,pole,grid,screen,item}=kit(b);
 if(['wembley','ninho','maracana'].includes(id)){stadium(b,p);return}
 if(id==='comercio'){
  slab(0,-220,0,w,d,0,'hfPiso',220);
  for(let side=0;side<3;side++){
   const horizontal=side===0,len=horizontal?w:d*.88,N=horizontal?19:17,step=len/N,angle=horizontal?0:90;
   for(let i=0;i<N;i++){
    const along=((i+.5)/N-.5)*len,x=horizontal?along:(side===1?-1:1)*(w/2-4500),z=horizontal?-d/2+5000:along+6000;
    const gate=horizontal&&i===9,H=gate?16500:6100;
    box('arco',1,gate?'Arco da Rua Augusta':'Arcada da praça',x,0,z,step*.98,H,7000,{ry:angle});
    box('modulo',3,'Corpo pombalino',x,H,z,step,gate?5100:7400,8500,{ry:angle,color:gate?'#d2c5a5':'#d9ad68'});
    box('telha',4,'Cobertura das alas',x,H+(gate?5100:7400),z,step,400,9000,{ry:angle,color:'#b97d60'});
    if(!gate)for(const s of [-1,1])screen(horizontal?x+s*step*.23:x+(side===1?1:-1)*4350,H+1500,horizontal?z+4300:z+s*step*.23,1650,3900,65,{angle});
   }
  }box('modulo',5,'Pedestal do monumento central',0,0,0,7200,6900,5400,{color:'#bfbaa7'});
  const bronze={color:'#62796d'};
  box('modulo',5,'Corpo do cavalo',0,9080,0,4400,1660,1450,{...bronze,shape:'copa'});
  for(const x of [-1160,1220])for(const z of [-400,400])bar('modulo',5,'Pata do cavalo',[x,9550,z],[x+(x<0?-430:390),7000,z],410,420,bronze);
  bar('modulo',5,'Pescoço do cavalo',[1280,9900,0],[1910,11400,0],900,820,bronze);
  box('modulo',5,'Cabeça do cavalo',2180,10850,0,1340,830,670,{...bronze,shape:'copa'});
  box('modulo',5,'Cavaleiro',-190,10350,0,840,1640,640,{...bronze,shape:'copa'});
  box('modulo',5,'Cabeça do cavaleiro',-180,11960,0,550,560,500,{...bronze,shape:'copa'});
  return;
 }
 if(id==='superkilen'){
  const shades=['#b95451','#484e53','#82a06e'];
  for(let j=0;j<3;j++)box('modulo',0,'Pavimento do setor',w*(j-1)/3,-180,0,w/3,180,d,{color:shades[j]});
  for(let k=0;k<14;k++)for(let j=0;j<9;j++){
   const fn=t=>[(k/14-.47)*w/3+2600*Math.sin(t*tau),60,(t-.5)*d*.9];
   bar('modulo',2,'Linha branca ondulada',fn(j/9),fn((j+1)/9),28,230,{color:'#eee9dc'});
  }
  for(let i=0;i<10;i++){box('arvore',5,'Arborização do parque',w*(.18+.29*(i%5)/4),0,(i%2-.5)*d*.57,2200,5200,2200);item('hfPoltrona',-w*.33+(i%4)*2100,0,(i%3-1)*3700)}
  for(let i=0;i<6;i++)box('banco',5,'Banco de praça',i*6200-w*.13,0,(-1)**i*d*.24,3100,480,630);
  for(const s of [-1,1]){
   const x=-w/3+s*9800;
   box('modulo',5,'Linha da quadra',x,25,0,125,40,11600,{color:'#e8ba9f'});
   box('modulo',5,'Linha lateral',-w/3,25,s*5800,19600,40,125,{color:'#e8ba9f'});
   pole(x,0,0,140,2800,'aco');box('modulo',5,'Tabela de basquete',x,2500,0,100,1000,1700,{color:'#e1d7c7'});
  }
  for(let j=0;j<3;j++){
   const x=-w*.40+j*4000;for(const s of [-1,1])bar('aco',5,'Suporte de balanço',[x+s*1100,20,-9000],[x,3000,-8900],140,140,{color:'#bc7252'});
   if(j<2)bar('aco',5,'Travessa de balanço',[x,2990,-8900],[x+4000,2990,-8900],150,150);
  }
  return;
 }
 if(id==='highline'){
  for(let i=0;i<11;i++)for(const s of [-1,1]){const x=(i-5)*w/11;b.footing(x,s*4200,1300);pole(x,0,s*4200,550,5700,'aco')}
  for(const s of [-1,1])box('aco',1,'Longarina ferroviária',0,5550,s*4200,w,1250,320);
  slab(0,6800,0,w,d);for(let i=0;i<50;i++){
   const x=((i+.5)/50-.5)*w,garden=(1+Math.sin(i*.38))*1100+1500;
   box('hfPiso',2,'Faixa de passeio',x,7000,0,w/50-22,75,d-2*garden);
   for(const s of [-1,1])box('canteiro',5,'Canteiro linear',x,7000,s*(d-garden)/2,w/50-30,400,garden);
   if(i%5===0)box('banco',5,'Banco ripado',x,7075,1900,2250,480,600);
  }
  for(const s of [-1,1])box('aco',3,'Trilho preservado',0,7440,-d*.36+s*720,w,120,78);
  b.bar('aco',2,'Acesso inclinado',[w*.35,0,d*.88],[w*.13,6900,d*.50],180,1700);return;
 }
 if(id==='masp'){
  slab(0,-250,0,w*1.12,d*1.3,0,'hfGranito',250);
  for(const x of [-w*.47,w*.47])for(const z of [-d*.47,d*.47])box('pilar',1,'Pilar do pórtico',x,0,z,1700,23900,2000,{color:'#c74b40'});
  for(const z of [-d*.47,d*.47])box('viga',1,'Viga vermelha longitudinal',0,20500,z,w,3400,2000,{color:'#c74b40'});
  for(let k=0;k<2;k++){
   const y=8400+k*5450;slab(0,y,0,w*.94,d*.90);
   for(const s of [-1,1]){
    for(let i=0;i<20;i++)screen((i-9.5)*w*.94/20,y+200,s*d*.45,w*.94/20-70,5200,30);
    screen(s*w*.47,y+200,0,d*.90,5200,30,{angle:90});
   }
  }
  slab(0,19300,0,w*.95,d*.93,4);for(let i=0;i<12;i++)box('expositor',5,'Cavalete expositivo',(i%6-2.5)*7500,14050,(Math.floor(i/6)-.5)*6000,1850,1850,90);
  return;
 }
 if(id==='mac'){
  box('disco',0,'Espelho d’água',0,-200,0,38500,220,38500,{color:'#85b3b5'});box('tamb',1,'Apoio central',0,20,0,6300,5600,6300);
  box('funil',3,'Volume do museu',0,5500,0,49200,8400,49200);box('anel',3,'Faixa panorâmica',0,11900,0,48400,2550,48400,{color:'#738e9b'});
  box('disco',4,'Disco de cobertura',0,14450,0,47800,780,47800);
  const ramp=t=>[(19000-7500*t)*Math.cos(-2.64+t*3.9)+16500,300+8700*t,(16000-4500*t)*Math.sin(-2.64+t*3.9)+9000];
  for(let i=0;i<32;i++)bar('modulo',2,'Passarela vermelha',ramp(i/32),ramp((i+1)/32),480,2400,{color:'#b75549'});return;
 }
 if(id==='metz'){
  slab(0,-350,0,w,d,0,'radier',350);
  for(let i=0;i<3;i++){const angle=i*61-25,y=4500+i*5800;
   grid(0,0,0,21000,18000,y,2);box('modulo',3,'Galeria transversal',0,y,0,w*.74,4650,11300,{ry:angle,color:'#d7d5c9'});
  }
  const knots=(a,r)=>[w*.51*r*Math.cos(a),23500+9000*Math.sin(3*a)*r*r+3800*(1-r),d*.52*r*Math.sin(a)];
  for(let i=0;i<48;i++)for(let j=1;j<=7;j++){
   const a=i*tau/48,c=(i+1)*tau/48,r=j/7;
   bar('vigaMad',4,'Trama da cobertura',knots(a,r),knots(c,r),340,390);
   bar('vigaMad',4,'Diagonal de madeira',knots(a,(j-1)/7),knots(c,r),390,450);
   bar('telha',4,'Escama da membrana',knots(a,r-.065),knots(c,r-.065),170,Math.min(w,d)*.074,{color:'#ded7bd'});
  }
  pole(0,0,0,650,65500,'aco');return;
 }
 // Seattle: volumes intermediários envidraçados ligam as cinco plataformas.
 const profile=[[-4500,1000,.83,.81],[1500,-3200,.98,.91],[-6200,1800,.78,.75],[3300,3200,.92,.86],[0,-4400,.67,.72]];
 slab(0,-350,0,w,d,0,'radier',350);
 const corners=([x,z,sx,sz])=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,c])=>[x+a*w*sx/2,z+c*d*sz/2]);
 for(let j=0;j<profile.length;j++){
  const [x,z,sx,sz]=profile[j],y=j*8100;slab(x,y,z,w*sx,d*sz,j===4?4:2);
  if(j===4)break;const low=corners(profile[j]),hi=corners(profile[j+1]);
  for(let face=0;face<4;face++){
   const f=(t,u)=>{const a=low[face],c=low[(face+1)%4],e=hi[face],g=hi[(face+1)%4];return [0,1].map(k=>(a[k]*(1-t)+c[k]*t)*(1-u)+(e[k]*(1-t)+g[k]*t)*u)};
   for(let i=0;i<12;i++){
    for(const swap of [0,1]){const a=f((i+swap)/12,0),c=f((i+1-swap)/12,1);bar('aco',3,'Malha losangular',[a[0],y,a[1]],[c[0],y+8100,c[1]],270,200)}
    const a=f((i+.5)/12,0),c=f((i+.5)/12,1);
    bar('modulo',3,'Painel facetado',[a[0],y+150,a[1]],[c[0],y+7950,c[1]],130,Math.hypot(low[face][0]-low[(face+1)%4][0],low[face][1]-low[(face+1)%4][1])/12*.91,{color:'#95b6bf'});
   }
  }
 }
}

