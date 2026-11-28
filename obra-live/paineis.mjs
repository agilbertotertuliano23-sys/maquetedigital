import {projects} from './projetos.mjs';
import {basis,phases} from './catalogo.mjs';
import {decimal,raw} from './medicao.mjs';
import {iconLabel} from './icones-ui.mjs';
import previews from './miniaturas.mjs';
const $=id=>document.getElementById(id);
export function download(name,content){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type:'text/csv;charset=utf-8'}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
const num=n=>n.toLocaleString('pt-BR');
export function panels({choose,current,inspect,panorama}){
 const dialog=$('dialog'),body=$('dialogBody');
 const show=(category,title)=>{$('dialogTop').textContent=category;$('dialogTitle').textContent=title;body.replaceChildren();if(!dialog.open)dialog.showModal()};
 $('close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 function searchable(list,placeholder,fn,filter=null,chips=null){
  const inp=document.createElement('input');inp.type='search';inp.placeholder=placeholder;inp.setAttribute('aria-label',placeholder);
  const grid=document.createElement('div');grid.className='tiles';body.append(inp,grid);
  const norm=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function render(){
   if(chips&&filter)[...chips.children].forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.val===filter.value)));
   grid.replaceChildren();
   list.filter(m=>(!filter||!filter.value||filter.value===(m.category??'Acervo inicial')||(filter.value==='Novas 40'&&m.category&&m.url))&&norm([m.name,m.family,m.original,m.id,m.category,m.level,m.source].join(' ')).includes(norm(inp.value))).forEach(m=>grid.append(fn(m)));
   if(!grid.children.length)grid.textContent='Nenhum resultado.';
  }
  if(filter)filter.onchange=render;
  inp.oninput=render;render();
 }
 $('gallery').onclick=()=>{
  const library=projects.filter(p=>p.id!=='livre');
  show('ACERVO DE CONSTRUÇÕES · '+library.length+' MAQUETES','Modelos');
  const filter=document.createElement('select');filter.setAttribute('aria-label','Filtrar modelos por coleção');filter.hidden=true;
  const categories=[
   ['','Todos','modelos'],
   ['Novas 40','Coleção 40','materiais'],
   ['Prédios e edifícios','Edifícios','maquete'],
   ['Casas','Casas','interior'],
   ['Interiores','Interiores','interior'],
   ['Materiais de construção','Materiais de construção','fase1'],
   ['Espaços públicos','Espaços públicos','entorno'],
   ['Construções icônicas','Ícones','explodir'],
   ['Acervo inicial','Rural Studio & Atlas','fase1']
  ];
  const chipBar=document.createElement('div');chipBar.className='filter-chips';
  for(const [value,label,ico] of categories){
   filter.add(new Option(label,value));
   const chip=document.createElement('button');chip.type='button';chip.className='chip-btn';chip.dataset.val=value;
   chip.innerHTML=iconLabel(ico,label);
   chip.onclick=()=>{filter.value=value;filter.dispatchEvent(new Event('change'))};
   chipBar.append(chip);
  }
  filter.value=new URLSearchParams(location.search).has('colecao')?'Novas 40':'';
  body.append(chipBar,filter);
  searchable(library,'Buscar obra, arquiteto, tipologia ou instituição...',p=>{
   const b=document.createElement('button');b.className='tile';
   b.innerHTML='<div class="tile-thumb"><img alt=""><span class="tile-badge">Interior 3D</span></div><b></b><small></small>';
   b.querySelector('img').src=previews[p.id];
   if(p.stages)b.querySelector('.tile-badge').textContent='Orçamento e montagem';
   b.querySelector('b').textContent=p.name;
   b.querySelector('small').textContent=p.level?p.category+' · '+p.level:p.original;
   b.onclick=()=>{dialog.close();choose(p.id)};return b;
  },filter,chipBar);
 };
 return {billDetail(row,parts){
  show(row.m.family.toUpperCase(),row.m.name);
  const groups=new Map;
  for(const p of parts.filter(p=>p.mat===row.m.id)){
   const k=[p.stage,p.w,p.h,p.d].join('/'),v=groups.get(k)||{p,n:0,sum:0n};v.n++;v.sum+=raw(p);groups.set(k,v);
  }
  const intro=document.createElement('p');intro.textContent='Medição por '+basis[row.m.measure]+'. Total líquido de '+decimal(row.amount,row.m.unit)+' '+row.m.unit+' em '+num(row.count)+' peças.';body.append(intro);
  const box=document.createElement('div');box.className='tablewrap';
  box.innerHTML='<table><thead><tr><th>Etapa</th><th>X × Y × Z (mm)</th><th>Peças</th><th>Quantidade</th></tr></thead><tbody></tbody></table>';
  const tbody=box.querySelector('tbody');
  for(const {p,n,sum} of groups.values()){
   const tr=tbody.insertRow();for(const val of [(current().project.stages??phases)[p.stage],[p.w,p.h,p.d].map(num).join(' × '),n,decimal(sum,row.m.unit)+' '+row.m.unit])tr.insertCell().textContent=val;
  }
  body.append(box);
  const actions=document.createElement('div');actions.className='dialog-actions';
  const btn=document.createElement('button');btn.innerHTML=iconLabel('destacar','Destacar na maquete');btn.onclick=()=>{dialog.close();inspect(row.m.id)};
  const open=document.createElement('button');open.innerHTML=iconLabel('materiais','Panorama do material');open.onclick=()=>{dialog.close();panorama(row.m.id)};
  actions.append(btn,open);body.append(actions);
 }};
}
