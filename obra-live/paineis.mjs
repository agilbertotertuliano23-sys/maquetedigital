import {projects} from './projetos.mjs';
import {basis,phases} from './catalogo.mjs';
import {decimal,raw} from './medicao.mjs';
import previews from './miniaturas.mjs';
const $=id=>document.getElementById(id);
export function download(name,content){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type:'text/csv;charset=utf-8'}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
const num=n=>n.toLocaleString('pt-BR');
export function panels({choose,inspect,panorama}){
 const dialog=$('dialog'),body=$('dialogBody');
 const show=(category,title)=>{$('dialogTop').textContent=category;$('dialogTitle').textContent=title;body.replaceChildren();if(!dialog.open)dialog.showModal()};
 $('close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 function searchable(list,placeholder,fn,filter=null){
  const inp=document.createElement('input');inp.type='search';inp.placeholder=placeholder;inp.setAttribute('aria-label',placeholder);
  const grid=document.createElement('div');grid.className='tiles';body.append(inp,grid);
  const norm=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function render(){grid.replaceChildren();list.filter(m=>(!filter||!filter.value||filter.value===(m.category??'Acervo inicial')||(filter.value==='Novas 40'&&m.category))&&norm([m.name,m.family,m.original,m.id,m.category,m.level,m.source].join(' ')).includes(norm(inp.value))).forEach(m=>grid.append(fn(m)));if(!grid.children.length)grid.textContent='Nenhum resultado.'}
  if(filter)filter.onchange=render;
  inp.oninput=render;render();
 }
 $('gallery').onclick=()=>{
  show('ACERVO DE CONSTRUÇÕES','Modelos');
  const filter=document.createElement('select');filter.setAttribute('aria-label','Filtrar modelos por coleção');filter.style.cssText='padding:7px;margin:0 0 10px;width:min(100%,300px)';
  for(const value of ['','Novas 40','Prédios e edifícios','Casas','Espaços públicos','Construções icônicas','Acervo inicial'])filter.add(new Option(value||'Todos os modelos',value));
  filter.value=new URLSearchParams(location.search).has('colecao')?'Novas 40':'';body.append(filter);
  const library=projects.filter(p=>p.id!=='livre');
  searchable(library,'Buscar obra, padrão ou instituição',p=>{
   const b=document.createElement('button');b.className='tile';
   b.innerHTML='<img alt=""><b></b><small></small>';b.querySelector('img').src=previews[p.id];b.querySelector('b').textContent=p.name;b.querySelector('small').textContent=p.level?p.category+' · '+p.level:p.original;
   b.onclick=()=>{dialog.close();choose(p.id)};return b;
  },filter);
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
   const tr=tbody.insertRow();for(const val of [phases[p.stage],[p.w,p.h,p.d].map(num).join(' × '),n,decimal(sum,row.m.unit)+' '+row.m.unit])tr.insertCell().textContent=val;
  }
  body.append(box);
  const btn=document.createElement('button');btn.textContent='Destacar na maquete';btn.onclick=()=>{dialog.close();inspect(row.m.id)};body.append(btn);
  const open=document.createElement('button');open.textContent='Panorama do material';open.onclick=()=>{dialog.close();panorama(row.m.id)};body.append(open);
 }};
}

