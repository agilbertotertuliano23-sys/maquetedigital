import {floorStrips,stairs} from './geometria.mjs';
export function urban(b,{w,d,n,h}){
 const {add,bar,footing}=b,col=420,slab=180,dx=(w-col)/6,dz=(d-col)/4;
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
   for(const j of [1,3])add('mesa',5,'Mesa de trabalho',X(i)+1250,y,Z(j)+1000);
  }
 }
 const y=200+n*h;
 const perimeter=(x,z,len,angle)=>{
  const num=Math.ceil(len/1550);
  for(let i=0;i<num;i++){
   const t=-len/2+i*len/num;
   add('poste',4,'Montante do guarda-corpo',x+Math.cos(angle)*t,y,z-Math.sin(angle)*t,50,1050,50);
  }
  add('guarda',4,'Corrimão do terraço',x,y+1050,z,len,55,55,{ry:angle*180/Math.PI});
 };
 for(const sign of [-1,1]){
  perimeter(0,sign*(d/2-80),w-160,0);
  perimeter(sign*(w/2-80),0,d-160,Math.PI/2);
 }
 const z=-d*.30,pw=w-4000,pd=7800,rh=3050;
 for(const [a,c,f,g] of [court,stair]){
  for(const zz of [f,g])perimeter((a+c)/2,zz,c-a,0);
  for(const xx of [a,c])perimeter(xx,(f+g)/2,g-f,Math.PI/2);
 }
 for(let i=0;i<8;i++)for(const side of [-1,1]){
  add('pilarMad',4,'Pilar da pérgola',-pw/2+i*pw/7,y,z+side*pd/2,140,rh,140);
 }
 for(const side of [-1,1])add('vigaMad',4,'Frechal da pérgola',0,y+rh,z+side*pd/2,pw+500,210,160);
 for(let i=0;i<72;i++)add('ripa',4,'Lâmina da pérgola',-pw/2+i*pw/71,y+rh+210,z,pd+550,100,115,{ry:90});
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){
   const x=X(0)+3000+i*9000,zz=Z(2)+2100+j*7200;
   if(x+2600>court[0]&&x-1000<court[1]&&zz+1000>court[2]&&zz-1000<court[3])continue;
  add('canteiro',5,'Floreira do terraço',x,y,zz,1800,530,1500);
  add('arvore',5,'Árvore do terraço',x,y+530,zz,1450,1850,1450);
  add('banco',5,'Banco do terraço',x+1900,y,zz);
 }
 for(let i=0;i<3;i++)add('hvac',5,'Equipamento de cobertura',X(5)+i*2100,y,Z(0)+1100);
 for(let i=0;i<7;i++){
  add('mesa',5,'Mesa sob a pérgola',-pw/2+3000+i*5550,y,z);
  for(const sign of [-1,1])add('assento',5,'Cadeira de terraço',-pw/2+3000+i*5550,y,z+sign*720);
 }
 for(let i=0;i<4;i++)add('solar',4,'Painel sobre a pérgola',-pw/2+4600+i*9200,y+rh+355,z,4700,48,2200);
}

