import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {projects} from '../obra-live/projetos.mjs';
import {build} from '../obra-live/geometria.mjs';
import {materials,basis,phases} from '../obra-live/catalogo.mjs';
import {raw,decimal,csv,takeoff,detailRows,detailHead,catalogRows,visibleParts,tour} from '../obra-live/medicao.mjs';
import {mergeParts,validPiece} from '../obra-live/editor.mjs';
import {sceneData,stride,meshes} from '../obra-live/cena.mjs';
import {interiorView} from '../obra-live/colecao/interiores.mjs';
const real=projects.filter(p=>p.id!=='livre'),studies=real.filter(p=>p.url&&!p.category),extra=real.filter(p=>p.category&&p.url);
assert.equal(new Set(real.map(p=>p.id)).size,65);
assert.equal(new Set(extra.map(p=>p.url)).size,40);
for(const category of ['Prédios e edifícios','Casas','Espaços públicos','Construções icônicas'])assert.equal(extra.filter(p=>p.category===category).length,10);
assert.equal(new Set(studies.map(p=>p.url)).size,20);
assert(studies.every(p=>p.url.startsWith('https://ruralstudio.org/project/')));
const out=new URL('../saida/levantamentos/',import.meta.url),rows=[detailHead],summary=[['Modelo','Código','Material','Unidade','Peças','Quantidade líquida','Critério']],refs=[['Modelo','Obra pesquisada','Fonte','Implantação X (mm)','Implantação Z (mm)','Decisão de modelagem']];
let total=0;
for(const p of real){
 const parts=build(p),take=takeoff(parts);
 assert(parts.every(validPiece),p.name);assert.equal(take.reduce((s,r)=>s+r.count,0),parts.length);
 assert.equal(visibleParts(parts,6.1).length,parts.length);assert.equal(visibleParts(parts,0).length,0);
 const scene=sceneData(p,parts);assert(scene.bounds.every(Number.isFinite));
 for(const b of scene.batches){assert(meshes[b.shape]?.length,p.name+' '+b.shape);assert.equal(b.instances.length%stride,0);assert(b.instances.every(Number.isFinite))}
 const view=interiorView(parts);if(p.stages)assert.equal(view,null);else assert(view&&view.bounds.every(Number.isFinite)&&Number.isFinite(view.cut),p.name);
 assert.equal(mergeParts(parts,{}).length,parts.length);
 assert.equal(mergeParts(parts,{b0:null}).length,parts.length-1);
 const change={...parts[0],w:parts[0].w+100};assert.deepEqual(mergeParts(parts,{b0:change})[0].p,change);
 assert.equal(mergeParts(parts,{u1:change}).length,parts.length+1);
 const r=detailRows(p.name,parts,p.stages);rows.push(...r);total+=parts.length;
 for(const item of take)summary.push([p.name,item.m.id,item.m.name,item.m.unit,item.count,decimal(item.amount,item.m.unit),basis[item.m.measure]]);
 refs.push([p.name,p.original,p.url??p.source??'Gravação de Tela 2026-11-27 143457.mp4 · 11 e 24 s',p.w,p.d,p.note,p.category??'Acervo inicial',p.level??'',p.source??(p.url?'Rural Studio':'Gravação do usuário')]);
}
const office=real.find(p=>p.id==='mini-office'),furniture=build(office);
assert.equal(furniture.length,104);
assert.equal(new Set(furniture.map(p=>p.shape)).size,104);
assert(furniture.some(p=>p.mat==='loft-glass'));
for(const part of furniture){
 const geometry=meshes[part.shape];
 assert.equal(geometry.length%24,0);
 assert(geometry.every(Number.isFinite));
}
const main=build(real[0]),count=id=>main.filter(p=>p.mat===id).length, amount=id=>main.filter(p=>p.mat===id).reduce((s,p)=>s+raw(p),0n);
assert.equal(count('sapata'),35);assert.equal(count('pilar'),140);assert.equal(count('viga'),(6*5+7*4)*4);
assert.equal(amount('pilar'),140n*420n*420n*3720n);
assert.equal(amount('radier'),45720n*30480n*200n);
const stairArea=(7550n-1300n)*(7515n-1500n),courtArea=(2n*7550n-1750n)*(7515n-1700n);
assert.equal(amount('laje'),180n*(4n*(45720n*30480n-stairArea)-courtArea));
assert.equal(visibleParts(main,2).filter(p=>p.stage===1).length,main.filter(p=>p.stage===1).length);
assert.deepEqual(tour(0),{build:6.1,exploded:0});assert.equal(tour(3).build,0);assert.equal(tour(31).exploded,1);assert.equal(tour(41.4).exploded,0);
if(process.argv.includes('--exportar')){
 fs.mkdirSync(out,{recursive:true});
 refs[0].push('Categoria','Padrão ou tipologia','Instituição');
 const names=new Set(extra.map(p=>p.name)),onlyNew=table=>table.filter((r,i)=>!i||names.has(r[0]));
 for(const [file,body] of [['catalogo.csv',catalogRows()],[`pecas-${real.length}-modelos.csv`,rows],[`quantitativo-${real.length}-modelos.csv`,summary],['referencias.csv',refs],['referencias-40.csv',onlyNew(refs)],['pecas-40-modelos.csv',onlyNew(rows)],['quantitativo-40-modelos.csv',onlyNew(summary)]])fs.writeFileSync(new URL(file,out),csv(body));
}
console.log(JSON.stringify({modelos:real.length,referencias:studies.length+extra.length,novas:extra.length,materiais:Object.keys(materials).length,pecas:total,principal:main.length,tiposPrincipal:takeoff(main).length,concretoPilaresM3:decimal(amount('pilar'),'m³'),volumeLajesM3:decimal(amount('laje'),'m³'),arquivos:fileURLToPath(out)}));

