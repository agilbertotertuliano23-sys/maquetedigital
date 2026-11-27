import {materials} from '../catalogo.mjs';
// Enquadra o conjunto de móveis ao redor do sofá, ou do primeiro item da unidade.
export function interiorView(parts){
 const items=parts.filter(p=>materials[p.mat].origin?.endsWith('.glb'));
 if(!items.length)return null;
 const first=items.find(p=>p.mat==='hfSofa')??items[0],floor=first.y-first.h/2;
 const group=items.filter(p=>Math.abs(p.y-p.h/2-floor)<300&&Math.hypot(p.x-first.x,p.z-first.z)<8000);
 const extent=axis=>group.flatMap(p=>[p[axis]/1000-Math.max(p.w,p.d)/2000,p[axis]/1000+Math.max(p.w,p.d)/2000]);
 const xs=extent('x'),zs=extent('z'),y=floor/1000;
 return {bounds:[Math.min(...xs)-1,Math.max(...xs)+1,y,y+1.8,Math.min(...zs)-1,Math.max(...zs)+1],cut:y+1.46};
}

