import {materials} from './catalogo.mjs';
import {urban} from './urbano.mjs';
import {study} from './estudos.mjs';
import {buildings} from './colecao/edificios.mjs';
import {houses} from './colecao/casas.mjs';
import {publicWorks} from './colecao/publicos.mjs';
import {icons} from './colecao/icones.mjs';
import {buildLoft} from './colecao/loft.mjs';
import {buildAmbiente} from './colecao/ambientes.mjs';
import {buildVaranda} from './colecao/varanda.mjs';
const builders={'Prédios e edifícios':buildings,'Casas':houses,'Espaços públicos':publicWorks,'Construções icônicas':icons,'Interiores':buildAmbiente};

export function builder(){
 const parts=[];
 function add(mat,stage,label,x,bottom,z,w,h,d,opts={}){
  const m=materials[mat];
  if(!m)throw Error('Material desconhecido '+mat);
  const p={mat,stage,label,x,y:bottom+(h??m.h)/2,z,w:w??m.w,h:h??m.h,d:d??m.d,rx:0,ry:0,rz:0,...opts};
  for(const key of ['w','h','d'])p[key]=Math.round(p[key]);
  if(![p.w,p.h,p.d].every(v=>Number.isSafeInteger(v)&&v>0))throw Error('Seção inválida '+label);
  parts.push(p);return p;
 }
 function bar(mat,stage,label,a,b,height,depth,opts={}){
  const [dx,dy,dz]=b.map((v,i)=>v-a[i]);
  const length=Math.hypot(dx,dy,dz);
  return add(mat,stage,label,(a[0]+b[0])/2,(a[1]+b[1]-height)/2,(a[2]+b[2])/2,length,height,depth,
    {ry:-Math.atan2(dz,dx)*180/Math.PI,rz:Math.asin(dy/length)*180/Math.PI,...opts});
 }
 function footing(x,z,size=1100){
  add('lastro',0,'Regularização',x,-520,z,size+120,60,size+120);
  add('sapata',0,'Base isolada',x,-460,z,size,460,size);
 }
 return {parts,add,bar,footing};
}
export function build(p){
 const b=builder();
 if(p.id==='atlas')urban(b,p);
 else if(p.id==='mini-office')buildLoft(b);
 else if(p.id==='varanda-ceramica')buildVaranda(b);
 else if(p.category)builders[p.category](b,p);
 else if(p.id!=='livre')study(b,p);
 return b.parts;
}
export function floorStrips(add,mat,stage,label,x0,x1,z0,z1,y,h,hole){
 const rect=(a,b,c,d)=>{if(b>a&&d>c)add(mat,stage,label,(a+b)/2,y,(c+d)/2,b-a,h,d-c)};
 if(!hole)return rect(x0,x1,z0,z1);
 const [a,b,c,d]=hole;
 rect(x0,a,z0,z1);rect(b,x1,z0,z1);rect(a,b,z0,c);rect(a,b,d,z1);
}
export function stairs(b,x,z,y,rise,run,width,count,reverse=false,wood=false){
 const step=run/count, dy=rise/count;
 for(let i=0;i<count;i++){
  const t=reverse?count-i-.5:i+.5;
  b.add(wood?'degrauMad':'degrau',2,'Lance de escada',x,y+(i+1)*dy-(wood?45:Math.round(dy)),z+t*step,width,wood?45:Math.round(dy),Math.round(step));
 }
 const lo=[x-width*.43,y,z+(reverse?run:0)],hi=[lo[0],y+rise,z+(reverse?0:run)];
 for(const shift of [0,width*.86])b.bar('aco',2,'Longarina do lance',[lo[0]+shift,lo[1]-100,lo[2]],[hi[0]+shift,hi[1]-100,hi[2]],140,75);
}

