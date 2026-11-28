import {materials} from '../catalogo.mjs';
// Enquadra o conjunto completo de ambientes mobiliados do pavimento de referência (sala, jantar, cozinha, suítes, banho e varanda).
export function interiorView(parts,project){
 if(project?.rooms&&parts.length)return {bounds:[-project.w/2000,project.w/2000,.1,1.65,-project.d/2000,project.d/2000+(project.id==='casa-patio'?1.45:0)],cut:1.72};
 const items=parts.filter(p=>materials[p.mat].origin?.endsWith('.glb')||materials[p.mat].license==='CC0-1.0'||p.mat==='loft-seat');
 if(!items.length)return null;
 const first=items.find(p=>p.mat==='hfSofa')??items[0],floor=first.y-first.h/2;
 const group=items.filter(p=>Math.abs(p.y-p.h/2-floor)<380&&Math.hypot(p.x-first.x,p.z-first.z)<12500);
 const extent=axis=>group.flatMap(p=>[p[axis]/1000-Math.max(p.w,p.d)/2000,p[axis]/1000+Math.max(p.w,p.d)/2000]);
 const xs=extent('x'),zs=extent('z'),y=floor/1000;
 return {bounds:[Math.min(...xs)-1.1,Math.max(...xs)+1.1,y,y+1.85,Math.min(...zs)-1.1,Math.max(...zs)+1.1],cut:y+1.52};
}
