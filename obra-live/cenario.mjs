import {builder} from './geometria.mjs';
export function context(p,ground=-900){
 const b=builder();
 const box=(x,y,z,w,h,d,color,shape='caixa')=>b.add('radier',0,'Entorno',x,y,z,w,h,d,{color,shape,env:true});
 const W=p.w,D=p.d,urban=p.id==='atlas',ink='#92b0c0';
 const surface=urban?-900:ground-4;
 box(0,surface-150,0,Math.max(W,D)*8,150,Math.max(W,D)*8,urban?'#ebf2f5':'#eeebe5');
 if(urban){
  // Calçada perimetral com meio-fio e grelhas das árvores
  box(0,-330,0,W+7000,260,D+6600,'#d3e0e7');
  box(0,-310,0,W+6600,300,D+6200,'#e4edf1');
  const trace=(x,z,w,d)=>{const v=box(x,207,z,w,8,d,'#759ab5');v.trace=true};
  for(let i=0;i<=6;i++){
   const x=(i-3)*(W-420)/6;
   trace(x,0,35,D+2100);
   for(let j=0;j<=4;j++){
    const z=(j-2)*(D-420)/4;
    for(const s of [-1,1]){trace(x+s*210,z,36,420);trace(x,z+s*210,420,36)}
   }
  }
  for(let j=0;j<=4;j++)trace(0,(j-2)*(D-420)/4,W+2200,35);
  for(let i=0;i<4;i++){
   const x=(i-2.5)*(W-420)/6;
   trace(x,D*.27,50,D*.39);trace(x+1900,D*.075,3800,50);
   trace(x+900,-D*.2,1800,50);trace(x,-D*.22,50,1400);
  }
  for(const s of [-1,1]){
   box(0,-875,s*(D/2+6500),W*5,120,7000,'#aebfce');
   box(s*(W/2+6500),-870,0,6800,120,D*5,'#aebfce');
   for(let j=-7;j<=7;j++){
    box(j*5100,-745,s*(D/2+6500),2000,12,95,'#e7eff3');
    box(s*(W/2+6500),-737,j*5100,95,12,2000,'#e7eff3');
   }
   // Faixas de pedestres nas esquinas
   for(const cx of [-1,1])for(let k=-2;k<=2;k++){
    box(cx*(W/2+3800),-742,s*(D/2+6500)+k*1050,2400,14,420,'#eef4f7');
   }
   // Veículos esculpidos com carroceria, cabine, rodas e faróis
   for(let j=-3;j<=3;j++){
    const x=j*6100+s*1000,z=s*(D/2+8200);
    const tones=['#9eb8c9','#8da8ba','#b3c7d4','#7e99ab'],bodyCol=tones[(j+3)%4];
    box(x,-660,z,3550,540,1560,bodyCol);
    box(x-160,-150,z,1950,480,1380,'#c6d8e3');
    box(x-160,-130,z,2010,360,1420,'#7b99ac');
    for(const wx of [-1120,1120])for(const wz of [-740,740]){
     box(x+wx,-755,z+wz,560,540,160,'#4f6473');
    }
   }
  }
  for(const [x,z,ww,dd,hh] of [[-38000,-32000,15500,12000,32000],[-13500,-38000,17000,13500,42000],[10000,-39000,18000,15000,27000],[36000,-36000,12500,12500,36000],[-42000,-6000,13000,16000,22000],[-46000,15500,11000,13500,16000]]){
   box(x,-820,z,ww,hh,dd,'#c0d2dd');
   box(x,hh-820,z,ww+360,260,dd+360,'#9fb4c3');
   box(x,hh-560,z,ww*.38,1800,dd*.38,'#b3c6d2');
   for(let yy=2000;yy<hh;yy+=2900)box(x,yy-820,z,ww+110,140,dd+110,'#aabdcb');
   for(let j=1;j<7;j++)box(x-ww/2+j*ww/7,-750,z+dd/2,115,hh,160,'#e3ebef');
   for(let floor=1;floor<hh/2900;floor++)for(let bay=0;bay<6;bay++){
    box(x-ww/2+(bay+.5)*ww/6,floor*2900-1500,z+dd/2+25,ww/6-470,1450,90,'#9ab6ca');
    box(x+ww/2+25,floor*2900-1500,z-dd/2+(bay+.5)*dd/6,90,1450,dd/6-400,'#9ab6ca');
   }
  }
  for(let j=-3;j<=3;j++)for(const s of [-1,1]){
   const x=j*5800,z=s*(D/2+2110);
   box(x,-18,z,960,24,960,'#8fa8b7');
   box(x,-570,z,165,1650,165,ink,'cilindro');
   box(x,780,z,1650,1750,1550,'#a2c1c8','copa');
   box(x,1580,z,1150,1150,1100,'#b0cdd3','copa');
   if(j%2===0){
    const lx=x+2900;
    box(lx,-10,z,95,3100,95,'#6b8799','cilindro');
    box(lx,2980,z+s*320,240,90,720,'#6b8799');
   }
  }
 }else{
  const len=Math.max(W,D,14000)*1.8,step=Math.max(len>35000?3000:1500,Math.ceil(len/80/1000)*1000);
  for(let i=-Math.ceil(len/2/step);i<=Math.ceil(len/2/step);i++){
   box(i*step,surface+12,0,15,8,len,'#b8cdd8').guide=true;
   box(0,surface+12,i*step,len,8,15,'#b8cdd8').guide=true;
  }
 }
 return b.parts;
}
