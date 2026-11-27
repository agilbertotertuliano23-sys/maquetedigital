import {kit,tau} from './pecas.mjs';
export function icons(b,p){
 const {id,w,d}=p,{box,bar,slab,pole,ringBeam,grid}=kit(b);
 if(id==='eiffel'){
  const levels=[[0,58000],[16000,51500],[36000,41300],[57000,32200],[85000,23000],[115000,16500],[162000,10300],[211000,6700],[250000,4600],[276000,3500],[296000,2300]];
  for(const sx of [-1,1])for(const sz of [-1,1]){
   b.footing(sx*58000,sz*58000,14500);
   for(let j=0;j<levels.length-1;j++){
    const [y,r]=levels[j],[v,s]=levels[j+1],thick=Math.max(620,6600*(1-j/11));
    bar('aco',1,'Pé da torre',[sx*r,y,sz*r],[sx*s,v,sz*s],thick,thick,{color:'#97745d'});
    for(const direction of [0,1]){
     const pt=(sign,Y,R)=>direction?[sign*R,Y,sz*R]:[sx*R,Y,sign*R];
     if((direction?sx:sz)>0){
      bar('aco',1,'Travessa de nível',pt(-1,v,s),pt(1,v,s),thick*.38,thick*.4,{color:'#987c68'});
      if(j>1)for(const sig of [-1,1])bar('aco',1,'Contraventamento',pt(sig,y,r),pt(-sig,v,s),thick*.28,thick*.35,{color:'#92745f'});
     }
    }
   }
  }
  for(const [y,r] of [[57000,32200],[115000,16500],[276000,3500]])slab(0,y,0,r*2.23,r*2.23,2,'deck',1500);
  for(const s of [-1,1])for(const axis of [0,1]){
   const pt=t=>{const a=Math.PI*t,v=47500*Math.cos(a),z=s*(53000-16000*Math.sin(a));return axis?[z,48000*Math.sin(a),v]:[v,48000*Math.sin(a),z]};
   for(let i=0;i<18;i++)bar('aco',3,'Arco inferior',pt(i/18),pt((i+1)/18),1950,1350,{color:'#a58163'});
  }pole(0,296000,0,1450,34000,'aco');return;
 }
 if(id==='sydney'){
  for(let i=0;i<4;i++)slab(-i*950,i*1100,0,w-i*5400,d-i*5600,i===0?0:2,'hfGranito',1100);
  for(const [cx,cz,L,D,H,rot] of [[-18000,-16500,42000,29800,43500,2],[8000,-16500,41000,29000,51000,1],[34000,-16500,34500,27200,37000,180],[-26000,17200,36100,25000,34000,0],[-4800,17200,33000,26500,41000,-5],[21500,17200,28500,23500,30000,175],[62000,10500,19300,17000,20200,180]]){
   box('modulo',3,'Sala de espetáculos',cx,4400,cz,L*.64,9000,D*.62,{color:'#9c8e7f'});
   box('vela',4,'Concha do auditório',cx,5200,cz,L,H,D,{ry:rot});
   for(let j=0;j<6;j++){
    const a=(j/5-.5)*Math.PI*.72,angle=rot*Math.PI/180;
    const pt=t=>{const x=(t-.5)*L,z=.5*Math.sin(a)*Math.sin(t*1.63)*D;
     return [cx+x*Math.cos(angle)+z*Math.sin(angle),5200+H*Math.sin(t*Math.PI*.5)*Math.cos(a)*(.68+.32*t),cz-x*Math.sin(angle)+z*Math.cos(angle)]};
    for(let k=0;k<5;k++)bar('aco',4,'Nervura da concha',pt(k/5),pt((k+1)/5),300,280,{color:'#d9d2bd'});
   }
  }return;
 }
 if(id==='pantheon'){
  const r=21650,z=-8400;box('disco',0,'Fundação da rotunda',0,-650,z,2*r+3800,650,2*r+3800);
  box('anel',1,'Tambor da rotunda',0,0,z,2*r+2200,21100,2*r+2200,{color:'#ac947c'});
  box('cupo',4,'Calota com óculo aberto',0,21100,z,2*r+1500,r,2*r+1500);
  slab(0,-100,22800,33800,20000,2,'hfMarmore',750);
  for(let j=0;j<3;j++)for(let i=0;i<8;i++)if(j===2||i%2===0){
   const x=(i-3.5)*4070,zz=16000+j*6200;box('barraCircular',1,'Coluna do pórtico',x,650,zz,1500,13500,1500);
   box('modulo',1,'Capitel do pórtico',x,14150,zz,2020,740,2020);
  }
  box('frontao',4,'Frontão do pronaos',0,14900,22300,34300,6500,18000);return;
 }
 if(id==='pisa'){
  const tilt=3.9*Math.PI/180,starts=[0,11000,17700,24400,31100,37800,44500,51200],mid=8000;
  function put(mat,s,label,x,y,z,W,H,D){
   const cx=x*Math.cos(tilt)-(y+H/2)*Math.sin(tilt),cy=x*Math.sin(tilt)+(y+H/2)*Math.cos(tilt);
   box(mat,s,label,cx,cy-H/2,z,W,H,D,{rz:3.9});
  }
  box('disco',0,'Sapata circular',0,-1000,0,20000,1000,20000);
  for(let i=0;i<starts.length;i++){
   const y=starts[i],H=i===0?11000:i===7?5300:6700,R=i===7?5800:mid;
   put('tamb',1,'Cilindro interior',0,y,0,R*1.56,H,R*1.56);
   for(let j=0;j<(i?24:16);j++){
    const a=tau*j/(i?24:16);put('barraCircular',3,'Coluna da galeria',R*Math.cos(a),y+350,R*Math.sin(a),i?350:570,H-950,i?350:570);
   }
   put('anel',4,'Cornija circular',0,y+H-600,0,R*2.18,600,R*2.18);
  }return;
 }
 if(id==='coliseu'){
  const rx=w/2,rz=d/2,N=64;box('disco',0,'Implantação elíptica',0,-650,0,w,650,d,{color:'#c2b19b'});
  for(let i=0;i<N;i++){
   const a=(i+.5)*tau/N,c=Math.cos(a),s=Math.sin(a),rot=-Math.atan2(rz*c,-rx*s)*180/Math.PI;
   const bay=Math.hypot(rx*s,rz*c)*tau/N,levels=(i<12?2:i<22?3:4);
   for(let j=0;j<levels;j++){
    const x=rx*c,z=rz*s,y=j*11250;
    box('arco',3,'Arcada do anfiteatro',x,y+3400,z,bay+80,7800,4100,{ry:rot});
    box('modulo',1,'Pilar de travertino',rx*Math.cos(i*tau/N),y,rz*Math.sin(i*tau/N),bay*.24,4900,4300,{ry:rot,color:'#b6a28b'});
    box('modulo',2,'Cornija entre ordens',x,y+10600,z,bay+90,650,4450,{ry:rot,color:'#cbbba3'});
   }
   for(let j=0;j<8;j++){
    const rad=.54+j*.048;
    box('modulo',2,'Degrau da cávea',rx*c*rad,500+j*2300,rz*s*rad,bay*rad,650,4000,{ry:rot,color:'#c4ad92'});
   }
  }box('disco',2,'Arena',0,30,0,84500,200,54000,{color:'#d7bd92'});return;
 }
 if(id==='taj'){
  slab(0,-600,0,w,d,0,'hfMarmore',4700);
  box('modulo',1,'Corpo do mausoléu',0,4100,0,54300,24000,54300,{color:'#e2d9c8'});
  for(const s of [-1,1])for(const axis of [0,1]){
   const x=axis?s*27800:0,z=axis?0:s*27800,rot=axis?90:0;
   box('arco',3,'Iwan central',x,4500,z,18500,24800,4200,{ry:rot});
   box('modulo',3,'Sombra do nicho',x,4500,z,12800,16000,320,{ry:rot,color:'#998779'});
  }
  box('tamb',1,'Tambor central',0,28100,0,23300,6700,23300);box('bulbo',4,'Cúpula de mármore',0,34800,0,27100,24600,27100);
  pole(0,59400,0,520,6800,'aco');
  for(const s of [-1,1])for(const q of [-1,1]){
   const x=s*44300,z=q*44300;
   box('tamb',1,'Minarete',x,4100,z,4300,35800,4300);
   for(let i=1;i<=3;i++)box('disco',2,'Balcão do minarete',x,4100+i*11100,z,5500,570,5500);
   box('bulbo',4,'Cúpula de minarete',x,39900,z,4800,4600,4800);
   box('tamb',3,'Pavilhão secundário',s*18200,28100,q*18200,6400,4600,6400);
   box('bulbo',4,'Cúpula secundária',s*18200,32700,q*18200,7200,5500,7200);
  }return;
 }
 if(id==='guggen'){
  const cx=-6000;box('disco',0,'Base da rotunda',cx,-450,0,27200,450,27200);
  box('modulo',3,'Ala ortogonal',15800,0,-3400,15200,21700,20500,{color:'#dedacb'});
  const rings=6,N=32,pt=t=>{const r=11700+5500*t;return [cx+r*Math.cos(t*tau*rings),350+t*25700,r*Math.sin(t*tau*rings)]};
  for(let i=0;i<N*rings;i++){
   const a=pt(i/(N*rings)),c=pt((i+1)/(N*rings));
   bar('modulo',2,'Rampa helicoidal',a,c,360,4100,{color:'#c8bca8'});
   const rim=v=>[cx+(v[0]-cx)*1.12,v[1]+1450,v[2]*1.12];bar('modulo',3,'Parapeito helicoidal',rim(a),rim(c),2850,680,{color:'#e8e3d3'});
  }
  box('anel',4,'Coroamento do átrio',cx,25850,0,38900,1500,38900);box('disco',4,'Claraboia',cx,27350,0,32000,370,32000,{color:'#a9c3c8'});return;
 }
 if(id==='khufu'){
  slab(0,-800,0,w+8000,d+8000,0,'hfGranito',800);
  const levels=116,height=146500;
  for(let j=0;j<levels;j++){
   const span=w*(1-j/levels),y=j*height/levels;
   box('modulo',j<10?1:j>110?4:3,'Fiada quadrada '+(j+1),0,y,0,span,height/levels,span,{color:j%4?'#cdb184':'#d3ba91'});
  }return;
 }
 if(id==='golden'){
  const main=1280000,deckY=69000,red='#af563e';
  for(const s of [-1,1]){
   const x=s*main/2;box('sapata',0,'Base da torre',x,-2000,0,31000,6000,48500);
   for(const q of [-1,1])box('pilar',1,'Perna da torre',x,4000,q*20500,8100,222000,6100,{color:red});
   for(let i=0;i<4;i++)box('viga',1,'Travessa do portal',x,88000+i*41000,0,41000,6400,7500,{ry:90,color:red});
  }
  const cable=x=>x< -main/2||x>main/2?226000-(Math.abs(x)-main/2)*.61:deckY+9200+147800*(x/(main/2))**2;
  const N=106;
  for(let i=0;i<N;i++){
   const x=-w/2+i*w/N,nx=x+w/N;
   slab((x+nx)/2,deckY,0,w/N,d,2,'laje',1150);
   for(const s of [-1,1]){
    const z=s*d*.51;
    bar('aco',4,'Cabo principal',[x,cable(x),z],[nx,cable(nx),z],1050,1050,{color:red});
    if(cable(x)>deckY)box('aco',3,'Pendurais',(x+nx)/2,deckY+1100,z,Math.max(1,cable((x+nx)/2)-deckY-1100),240,240,{rz:90,y:(cable((x+nx)/2)+deckY+1100)/2,color:red});
    bar('aco',1,'Treliça do tabuleiro',[x,deckY-4100,z],[nx,deckY,z],550,400,{color:red});
   }
  }return;
 }
 // Burj Khalifa. Cada braço recua em uma ordem distinta até a ponta.
 slab(0,-950,0,w*.66,d*.66,0,'radier',950);
 for(let j=0;j<30;j++){
  const y=j*24000,level=1-j/33,inner=12200*level+2500;
  box('tamb',1,'Núcleo vertical',0,y,0,inner*2,24000,inner*2,{color:'#9eafb7'});
  for(let a=0;a<3;a++){
   const angle=a*tau/3,step=Math.floor((j+a*2)/4),len=Math.max(3800,62000-step*7700),W=inner*1.6,cx=Math.cos(angle)*len/2,cz=Math.sin(angle)*len/2;
   box('modulo',3,'Ala da planta em Y',cx,y,cz,len,24000,W,{ry:-a*120,color:'#a4bbc3'});
   for(let f=0;f<6;f++)box('laje',2,'Faixa de pavimento',cx,y+f*4000,cz,len+250,290,W+320,{ry:-a*120});
   box('tamb',3,'Ponta arredondada da ala',2*cx,y,2*cz,W,24000,W,{color:'#9eb9c2'});
  }
 }
 box('tamb',4,'Coroa escalonada',0,720000,0,6900,47000,6900);
 pole(0,767000,0,1800,61000,'aco');
}

