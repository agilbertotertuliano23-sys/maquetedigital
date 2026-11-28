import {materials,basis,phases} from './catalogo.mjs';
export function raw(p){
 const [a,b,c]=[p.w,p.h,p.d].map(BigInt);
 switch(materials[p.mat].measure){
 case 'm³':return a*b*c;
 case 'm²':return a*c;
 case 'm²V':return a*b;
 case 'm':return a;
 case 'mY':return b;
 default:return 1n;
 }
}
export function decimal(raw,unit,mark=','){
 const places={'m³':9,'m²':6,'m':3,'un':0}[unit];
 if(!places)return String(raw);
 const s=String(raw).padStart(places+1,'0'),tail=s.slice(-places).replace(/0+$/,'');
 return s.slice(0,-places)+(tail?mark+tail:'');
}
export function takeoff(parts){
 const summary=new Map;
 for(const p of parts){
  const row=summary.get(p.mat)??{m:materials[p.mat],count:0,amount:0n};
  row.count++;row.amount+=raw(p);summary.set(p.mat,row);
 }
 return [...summary.values()].sort((a,b)=>a.m.name.localeCompare(b.m.name,'pt-BR'));
}
export function csv(rows){return '\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(';')).join('\r\n')+'\r\n'}
export function detailRows(name,parts,labels=phases){
 return parts.map((p,i)=>{const m=materials[p.mat];return [name,i+1,p.label,m.id,m.name,labels[p.stage],p.w,p.h,p.d,Number(p.x.toFixed(3)),Number(p.y.toFixed(3)),Number(p.z.toFixed(3)),p.rx,p.ry,p.rz,basis[m.measure],decimal(raw(p),m.unit),m.unit]});
}
export const detailHead=['Modelo','Peça','Aplicação','Código','Material','Etapa','X local (mm)','Y local (mm)','Z local (mm)','Centro X (mm)','Centro Y (mm)','Centro Z (mm)','Rotação X (°)','Rotação Y (°)','Rotação Z (°)','Base de medição','Quantidade líquida','Unidade'];
export const catalogRows=()=>[['Código','Família','Material','X nominal (mm)','Y nominal (mm)','Z nominal (mm)','Critério','Unidade','Recurso da biblioteca Ilusão Digital'],...Object.values(materials).map(m=>[m.id,m.family,m.name,m.w,m.h,m.d,basis[m.measure],m.unit,m.origin??''])];
export function visibleParts(parts,build){
 const count=Array(6).fill(0),seq=Array(6).fill(0);
 for(const p of parts)count[p.stage]++;
 return parts.filter(p=>build>p.stage+(seq[p.stage]+++.1)/(count[p.stage]+.2)*.94);
}
const stageTimes=[0,1.6,5.5,17.5,21,24,36];
export const constructionDuration=stageTimes.at(-1);
export function constructionBuild(seconds){
 if(seconds>=constructionDuration)return 6.1;
 const t=Math.max(0,seconds),i=stageTimes.findIndex(edge=>edge>t)-1;
 return i+(t-stageTimes[i])/(stageTimes[i+1]-stageTimes[i]);
}
export function constructionTime(build){
 if(build>=6)return constructionDuration;
 const i=Math.max(0,Math.floor(build));
 return stageTimes[i]+(stageTimes[i+1]-stageTimes[i])*(Math.max(0,build)-i);
}
export function tour(seconds){
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 const t=Math.max(0,Math.min(41.4,seconds));
 let build=t<3?6.1*(1-smooth(t/3)):t<25?6.1*smooth((t-3)/22):6.1;
 const exploded=smooth((t-25)/5)*(1-smooth((t-35)/5));
 return {build,exploded};
}

