import {floorStrips,stairs} from './geometria.mjs';
import {kit} from './colecao/pecas.mjs';
export function urban(b,{w,d,n,h}){
 const {add,bar,footing}=b,{item}=kit(b),col=420,slab=180,dx=(w-col)/6,dz=(d-col)/4;
 const X=i=>(i-3)*dx, Z=j=>(j-2)*dz;
 const stair=[X(5)+600,X(6)-700,Z(1)+750,Z(2)-750];
 const court=[X(2)+850,X(4)-900,Z(2)+1150,Z(3)-550];
 for(let i=0;i<=6;i++)for(let j=0;j<=4;j++)footing(X(i),Z(j),1500);
 add('radier',0,'Piso térreo',0,0,0,w,200,d);
 for(let k=0;k<n;k++){
  const y=200+k*h, top=y+h-slab;
  for(let i=0;i<=6;i++)for(let j=0;j<=4;j++){
   add('pilar',1,'Pilar P'+(1+i*5+j)+' · nível '+(k+1),X(i),y,Z(j),col,h-slab,col);
   if(i<6)add('viga',1,'Viga longitudinal · nível '+(k+1),X(i)+dx/2,top-550,Z(j),dx-col,550,300);
   if(j<4)add('viga',1,'Viga transversal · nível '+(k+1),X(i),top-550,Z(j)+dz/2,dz-col,550,300,{ry:90});
  }
  if(k===n-1){
   floorStrips(add,'laje',4,'Terraço com pátio aberto',X(0)-210,X(5),Z(0)-210,Z(4)+210,top,slab,court);
   floorStrips(add,'laje',4,'Cobertura da ala de circulação',X(5),X(6)+210,Z(0)-210,Z(4)+210,top,slab,stair);
  }else floorStrips(add,'laje',2,'Laje '+(k+1)+' com vão de escada',X(0)-210,X(6)+210,Z(0)-210,Z(4)+210,top,slab,stair);
  const [a,c,front,back]=stair,mid=(a+c)/2,sz=back-front-1400;
  stairs(b,mid-740,front,y,h/2,sz,1400,12);
  add('patamar',2,'Patamar intermediário',mid,y+h/2-150,back-700,2900,150,1400);
  stairs(b,mid+740,front,y+h/2,sz,1400,12,true);
  // Fachadas encaixadas entre pilares. Cada folha ocupa o vão livre entre perfis.
  function facade(x,z,len,angle,entry){
   const local=(u,v=0)=>[x+Math.cos(angle)*u+Math.sin(angle)*v,z-Math.sin(angle)*u+Math.cos(angle)*v];
   const place=(mat,label,u,yy,ww,hh,dd,v=0)=>{
    const [px,pz]=local(u,v);return add(mat,3,label,px,yy,pz,ww,hh,dd,{ry:angle*180/Math.PI});
   };
   const free=len-col, pitch=free/4, height=h-slab-65;
   for(let t=0;t<4;t++){
    const u=(t-1.5)*pitch;
    place('montante','Montante vertical',u-pitch/2+32.5,y,65,height,75);
    if(entry&&t===1){
     place('porta','Entrada envidraçada',u+32.5,y,pitch-65,2250,55);
     place('vidro','Bandeira sobre acesso',u+32.5,y+2315,pitch-65,height-2315,12);
    }else{
     place('vidro','Pano de vidro inferior',u+32.5,y,pitch-65,940,12);
     place('vidro','Pano de vidro superior',u+32.5,y+1005,pitch-65,height-1005,12);
     place('travessa','Travessa intermediária',u+32.5,y+940,pitch-65,65,75);
    }
   }
   place('travessa','Perfil de coroamento',0,y+height,free,65,75);
   if(k>0){
    place('fibro','Faixa de peitoril ventilada',0,y+85,free,490,35,105);
    for(const sign of [-1,1])place('montante','Aleta de fachada',sign*(free/2-140),y+680,72,height-780,235,115);
   }
  }
  for(let i=0;i<6;i++)for(const j of [0,4])facade(X(i)+dx/2,Z(j),dx,0,!k&&i===2&&j===4);
  for(let j=0;j<4;j++)for(const i of [0,6])facade(X(i),Z(j)+dz/2,dz,Math.PI/2,false);
  for(let i=1;i<5;i++){
   add('parede',3,'Divisória de sala',X(i)+260,y,Z(1)-1200,4900,2900,100,{ry:90});
   add('duto',5,'Distribuição de ar',X(i)+dx/2,y+h-850,Z(2)+500,dx,280,480);
   add('luminaria',5,'Luz linear',X(i)+dx/2,y+h-920,Z(2)+500);
  }
  for(let i=0;i<6;i++)for(const s of [2150,dx-2150]){
   const wx=X(i)+s;
   item('hfEscrivaninha',wx,y,Z(0)+2050,0,.88);
   item('hfCadeira',wx,y,Z(0)+2800,180,.88);
   item('hfEscrivaninha',wx,y,Z(0)+4950,180,.88);
   item('hfCadeira',wx,y,Z(0)+4200,0,.88);
   if(k>0||i!==2){
    item('hfEscrivaninha',wx,y,Z(4)-2050,180,.88);
    item('hfCadeira',wx,y,Z(4)-2800,0,.88);
   }
   item('hfEscrivaninha',wx,y,Z(4)-4950,0,.88);
   item('hfCadeira',wx,y,Z(4)-4200,180,.88);
  }
  for(const j of [1,2])for(const s of [2150,dz-2150]){
   const wz=Z(j)+s;
   item('hfEscrivaninha',X(0)+2050,y,wz,90,.88);
   item('hfCadeira',X(0)+2800,y,wz,-90,.88);
   item('hfEscrivaninha',X(0)+4950,y,wz,-90,.88);
   item('hfCadeira',X(0)+4200,y,wz,90,.88);
   if(j===2){
    item('hfEscrivaninha',X(6)-2050,y,wz,-90,.88);
    item('hfCadeira',X(6)-2800,y,wz,90,.88);
    item('hfEscrivaninha',X(6)-4950,y,wz,90,.88);
    item('hfCadeira',X(6)-4200,y,wz,-90,.88);
   }
  }
  if(k===n-1){
   add('hfCarvalho',2,'Assoalho do estúdio executivo',-7550,y,-3750,14200,22,6800);
   add('hfTapete',2,'Tapete do lounge executivo',-10600,y+22,-3750,5200,18,4200);
   item('hfSofa',-10600,y+22,-5100,0,1);
   item('hfSofaMod',-12600,y+22,-3450,90,.92);
   item('hfMesaVidro',-10600,y+22,-3650,0,.92);
   item('hfPoltrona',-8650,y+22,-4100,-75,.95);
   item('hfPoltrona',-8650,y+22,-2850,-105,.95);
   item('hfRackTV',-10600,y+22,-1950,180,.95);
   item('hfAparador',-7950,y+22,-5350,0,.92);
   item('hfPlanta',-12850,y+22,-5250,0,.95);
   item('hfPlanta',-8450,y+22,-1900,35,.92);
   add('vidro',3,'Fechamento de vidro da sala de conselho',-3775,y,-650,6800,2850,18);
   add('vidro',3,'Divisória lateral de vidro da reunião',-7150,y,-3750,6200,2850,18,{ry:90});
   add('hfTapete',2,'Tapete da sala de reunião',-3775,y+22,-3750,4800,18,3400);
   item('hfMesa',-4550,y+22,-3750,0,1);
   item('hfMesa',-2950,y+22,-3750,0,1);
   for(const cx of [-4950,-3750,-2550])for(const side of [-1,1]){
    item('hfCadeira',cx,y+22,-3750+side*840,side>0?180:0,.92);
   }
   item('hfEstante',-4650,y+22,-6550,0,.95);
   item('hfEstante',-2900,y+22,-6550,0,.95);
   item('hfEspada',-1550,y+22,-6400,0,.90);
   add('hfPorcelanato',2,'Piso da copa e café',3775,y,-4100,6400,20,5600);
   item('hfFrigo',1850,y+20,-5850,0,.95);
   item('hfPia',3250,y+20,-5900,0,.95);
   item('hfCubaInox',3150,y+460,-5860,0,.88);
   item('hfCooktop',4550,y+880,-5860,0,.88);
   add('hfMarmore',5,'Ilha de café em mármore',3650,y+20,-3550,3400,920,820);
   for(const bx of [2550,3650,4750])item('hfBanqueta',bx,y+20,-2800,180,.88);
   add('parede',3,'Fechamento do núcleo sanitário',11325,y,-2100,5600,2850,110);
   add('parede',3,'Divisória interna de sanitários',11325,y,-4450,4600,2850,100,{ry:90});
   for(const sx of [9650,10550,12850])item('hfCuba',sx,y,-3050,0,.90);
   for(const sx of [9750,12250])item('hfVaso',sx,y,-5750,180,.90);
   for(const i of [1,2,3,4]){
    const cx=X(i)+dx/2;
    item('hfEscrivaninha',cx-1450,y,Z(2)+2500,0,.88);
    item('hfCadeira',cx-1450,y,Z(2)+3250,180,.88);
    item('hfEscrivaninha',cx+1450,y,Z(2)+2500,0,.88);
    item('hfCadeira',cx+1450,y,Z(2)+3250,180,.88);
    item('hfEscrivaninha',cx-1450,y,Z(2)+5200,180,.88);
    item('hfCadeira',cx-1450,y,Z(2)+4450,0,.88);
    item('hfEscrivaninha',cx+1450,y,Z(2)+5200,180,.88);
    item('hfCadeira',cx+1450,y,Z(2)+4450,0,.88);
    item('hfEspada',X(i)+950,y,Z(2)+3850,0,.88);
   }
  }else{
   for(const i of [1,2]){
    const mx=X(i)+dx/2,mz=Z(1)+dz/2;
    item('hfMesa',mx,y,mz,0,.96);
    for(const a of [-1,1]){
     item('hfCadeira',mx+a*950,y,mz,a>0?90:-90,.90);
     item('hfCadeira',mx,y,mz+a*720,a>0?180:0,.90);
    }
    item('hfEstante',mx-1600,y,Z(1)+950,0,.92);
    item('hfEspada',mx+2100,y,Z(1)+1100,0,.86);
   }
   item('hfFrigo',X(3)+1800,y,Z(1)+1250,0,.92);
   item('hfPia',X(3)+3300,y,Z(1)+1200,0,.92);
   item('hfEstante',X(3)+5200,y,Z(1)+1150,0,.92);
   item('hfCuba',X(4)+2100,y,Z(1)+1400,0,.88);
   item('hfVaso',X(4)+3600,y,Z(1)+1400,0,.88);
   for(let i=1;i<5;i++){
    const cx=X(i)+dx/2;
    for(const s of [-1550,1550]){
     item('hfEscrivaninha',cx+s,y,Z(2)+2300,0,.88);
     item('hfCadeira',cx+s,y,Z(2)+3050,180,.88);
     item('hfEscrivaninha',cx+s,y,Z(2)+5100,180,.88);
     item('hfCadeira',cx+s,y,Z(2)+4350,0,.88);
    }
    item('hfEspada',X(i)+800,y,Z(2)+3700,0,.85);
   }
  }
 }
 const y=200+n*h;
 const perimeter=(x,z,len,angle)=>{
  const num=Math.ceil(len/1550);
  for(let i=0;i<num;i++){
   const t=-len/2+i*len/num;
   add('poste',4,'Montante do guarda-corpo',x+Math.cos(angle)*t,y,z-Math.sin(angle)*t,50,1050,50);
  }
  add('vidro',4,'Painel de vidro do guarda-corpo',x,y+90,z,len,920,16,{ry:angle*180/Math.PI});
  add('guarda',4,'Corrimão do terraço',x,y+1050,z,len,55,55,{ry:angle*180/Math.PI});
 };
 for(const sign of [-1,1]){
  perimeter(0,sign*(d/2-80),w-160,0);
  perimeter(sign*(w/2-80),0,d-160,Math.PI/2);
 }
 const z=-d*.30,pw=w-4000,pd=7800,rh=3050;
 add('hfIpe',4,'Deck de ipê da pérgola',0,y,z,pw+400,45,pd+400);
 for(const [a,c,f,g] of [court,stair]){
  for(const zz of [f,g])perimeter((a+c)/2,zz,c-a,0);
  for(const xx of [a,c])perimeter(xx,(f+g)/2,g-f,Math.PI/2);
 }
 for(let i=0;i<8;i++)for(const side of [-1,1]){
  const px=-pw/2+i*pw/7,pz=z+side*pd/2;
  add('pilarMad',4,'Pilar da pérgola',px,y,pz,140,rh,140);
  if(px>stair[0]-600&&pz>stair[2]-400)continue;
  add('canteiro',5,'Floreira linear da pérgola',px,y+45,pz-side*420,1320,420,460);
  item('hfSamambaia',px-260,y+465,pz-side*420,side*25,.85);
  item('hfPalmeira',px+260,y+465,pz-side*420,0,.82);
 }
 for(const side of [-1,1])add('vigaMad',4,'Frechal da pérgola',0,y+rh,z+side*pd/2,pw+500,210,160);
 for(let i=0;i<72;i++)add('ripa',4,'Lâmina da pérgola',-pw/2+i*pw/71,y+rh+210,z,pd+550,100,115,{ry:90});
 for(let i=0;i<6;i++){
  const tx=-pw/2+(i+.5)*pw/7;
  item('hfMesa',tx,y+45,z,0,.95);
  for(const a of [-1,1]){
   item('hfCadeira',tx+a*960,y+45,z,a>0?90:-90,.90);
   item('hfCadeira',tx,y+45,z+a*740,a>0?180:0,.90);
  }
 }
 const lx=-pw/2+6.5*pw/7;
 item('hfSofa',lx,y+45,z-1250,0,.94);
 item('hfCentroCirc',lx,y+45,z-50,0,.90);
 for(const side of [-1,1])item('hfPoltronaExt',lx+side*1350,y+45,z+150,side<0?75:-75,.92);
 item('hfPoltronaExt',lx,y+45,z+1150,180,.92);
 for(const [hx,hz] of [[-11500,3200],[11500,3200],[-3600,10600],[3600,10600]]){
  for(const s of [-860,860])add('hvac',5,'Chiller de cobertura',hx+s,y,hz,1560,1320,1360);
  for(const s of [-2250,2250]){
   add('hvac',5,'Base de exaustão',hx+s,y,hz,760,580,760);
   add('tamb',5,'Turbina de exaustão cilíndrica',hx+s,y+580,hz,680,520,680);
  }
 }
 for(const [px,pz] of [[-18200,2200],[-18200,10200],[-11500,10600],[11500,10600],[18200,3200],[18200,10200]]){
  add('canteiro',5,'Floreira do terraço',px,y,pz,1800,530,1500);
  add('arvore',5,'Árvore do terraço',px,y+530,pz,1450,1850,1450);
  item('hfSamambaia',px-520,y+500,pz+360,0,.88);
  item('hfSamambaia',px+520,y+500,pz-360,180,.88);
  add('banco',5,'Banco do terraço',px+(px>0?-1850:1850),y,pz);
 }
 for(let i=0;i<4;i++)add('solar',4,'Painel sobre a pérgola',-pw/2+4600+i*9200,y+rh+355,z,4700,48,2200);
}

