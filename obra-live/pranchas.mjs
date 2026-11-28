import {drawingLevels,floorPlan} from './planta.mjs';
import {phases} from './catalogo.mjs';
import {takeoff} from './medicao.mjs';
import {iconsUI,iconLabel} from './icones-ui.mjs';
import previews from './miniaturas.mjs';
import reference from './referencia.mjs';
const num=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:3});
const el=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e};
function describe(host,p,parts,data){
 const intro=el('section',null,'dossier-intro'),copy=el('div');copy.append(el('small',p.category??(p.url?'Acervo Rural Studio':'Maquete de referência')),el('h2',p.name),el('p',p.note));
 if(p.url){
  const a=el('a',null,'ref-link');a.innerHTML=iconLabel('descricao','Consultar referência · '+(p.source??'Rural Studio')+' ↗');a.href=p.url;a.target='_blank';a.rel='noopener';copy.append(a);
 }else if(p.id==='atlas'){copy.append(el('p','O estudo adota quatro níveis de 3.900 mm. O comprimento de 45.720 mm parte da cota aparente de 150 pés na gravação.','quiet'))}
 intro.append(copy);if(previews[p.id]){const img=new Image();img.src=previews[p.id];img.alt='Vista da maquete de referência';intro.append(img)}host.append(intro);
 const stats=el('dl',null,'spec-grid');const [l,r,b,t,f,k]=data.bounds;
 const specEntries=[
  ['terreno','Implantação adotada',num(p.w/1000)+' × '+num(p.d/1000)+' m'],
  ['maquete','Extensão das peças',parts.length?[r-l,k-f,t-b].map(num).join(' × ')+' m':'—'],
  ['pecas','Peças na maquete',num(parts.length)],
  ['materiais','Materiais distintos',num(takeoff(parts).length)]
 ];
 for(const [ico,name,val] of specEntries){
  const cell=el('div'),dt=el('dt');dt.innerHTML=iconLabel(ico,name);cell.append(dt,el('dd',val));stats.append(cell);
 }
 host.append(stats);
 if(parts.length){
  const h3=el('h3');h3.style.cssText='display:flex;align-items:center;gap:7px;margin:14px 0 8px';h3.innerHTML=iconLabel('quantitativo','Composição construtiva por etapa');
  host.append(h3);
  const list=el('dl',null,'assembly-notes');
  for(let i=0;i<6;i++){
   const a=parts.filter(part=>part.stage===i);if(!a.length)continue;
   const names=takeoff(a).sort((a,b)=>b.count-a.count).slice(0,5).map(r=>r.m.name);
   const entry=el('div'),dt=el('dt');dt.innerHTML=iconLabel('fase'+i,(p.stages??phases)[i]);
   entry.append(dt,el('dd',names.join(' · ')),el('small',num(a.length)+' peças'));list.append(entry);
  }
  host.append(list);
 }
 host.append(el('p','A extensão corresponde a X × Z × altura da geometria atual. As cotas são as adotadas para a maquete.','quiet'));
 if(p.id==='atlas'){const d=el('details');d.append(el('summary','Quadro original da gravação'));const img=new Image();img.src=reference;img.alt='Edifício na gravação usada como referência';img.width=190;d.append(img);host.append(d)}
}
export function sheets({current,stop,redraw}){
 const $=id=>document.getElementById(id),host=$('sheetView'),tabs={model:$('modelTab'),plan:$('planTab'),description:$('about')};
 let mode='model',cached='',pending=0;
 function plan(p,parts,data){
  const range=drawingLevels(parts,data.bounds);
  const controls=el('div',null,'sheet-controls'),level=el('select'),height=el('input'),save=el('button');
  save.innerHTML=iconLabel('download','Baixar planta SVG');
  level.setAttribute('aria-label','Plano de representação');height.type='number';height.step='1';height.min=range.min;height.max=range.max;height.setAttribute('aria-label','Altura do corte em milímetros');
  level.add(new Option('Implantação e coberturas','all'));
  const heights=[];
  for(const base of range.levels){
   const cut=Math.min(range.max,base+1200);
   if(heights.includes(cut))continue;
   heights.push(cut);level.add(new Option('Piso em '+num(base/1000)+' m',String(cut)));
  }
  level.add(new Option('Cota personalizada','custom'));
  const chosen=p.category==='Construções icônicas'||['ponte','sombra','anfiteatro','torre','comercio','superkilen','highline','maracana','ninho','wembley'].includes(p.id)?'all':String(heights[0]??range.max);
  level.value=chosen;height.value=heights[0]??range.max;
  const hl=el('label');hl.innerHTML=iconsUI.corte+'<span>Corte (mm)</span>';hl.append(height);controls.append(level,hl,save);
  const sheet=el('div',null,'plan-paper');save.disabled=true;host.append(controls,sheet);
  function paint(){
   const all=level.value==='all';hl.hidden=all;
   const y=all?null:Math.max(range.min,Math.min(range.max,Math.round(Number(height.value)||0)));
   cached=floorPlan(p,parts,data,y);sheet.innerHTML=cached;save.disabled=false;
  }
  level.onchange=()=>{if(!['all','custom'].includes(level.value))height.value=level.value;paint()};
  height.onchange=()=>{level.value='custom';height.value=Math.max(range.min,Math.min(range.max,Math.round(Number(height.value)||0)));paint()};
  save.onclick=()=>{const url=URL.createObjectURL(new Blob([cached],{type:'image/svg+xml'})),a=el('a');a.href=url;a.download='planta-'+p.id+'.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)};
  const legend=el('div',null,'plan-legend');
  for(const [name,color] of [['Estrutura e vedação em corte','#3a524b'],['Pisos e projeção','#e7e1d3'],['Fechamentos e vidros','#b6c6c8'],['Mobiliário e equipamentos 3D','#c8ae8d']]){
   const label=el('span',name),dot=el('i');dot.style.background=color;label.prepend(dot);legend.append(label);
  }
  host.append(legend);pending=requestAnimationFrame(paint);
 }
 function open(next){
  cancelAnimationFrame(pending);mode=next;stop();
  const model=next==='model';$('view').hidden=!model;document.querySelector('.sequence').hidden=!model;host.hidden=model;host.replaceChildren();
  for(const [key,btn] of Object.entries(tabs))btn.setAttribute('aria-pressed',String(key===next));
  if(model){redraw();return}
  const {project,entries,data}=current(),parts=entries.map(e=>e.p);
  if(next==='plan')plan(project,parts,data);else describe(host,project,parts,data);
 }
 for(const [key,btn] of Object.entries(tabs))btn.onclick=()=>open(key);
 return {open,refresh:()=>open(mode),get mode(){return mode}};
}
