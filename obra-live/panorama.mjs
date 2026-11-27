import icons from './icones-materiais.mjs';
import {materials,basis} from './catalogo.mjs';
import {sampleScene} from './amostra.mjs';
import {sceneData} from './cena.mjs';
import {viewport} from './visor.mjs';
import {takeoff,decimal,csv,catalogRows} from './medicao.mjs';
import {download} from './paineis.mjs';
import previews from './miniaturas.mjs';
const $=id=>document.getElementById(id);
export function specimen(m,size=32){
 const img=new Image(size,size);img.alt='';img.className='specimen';img.src=icons[m.id];return img;
}
export function materialRoom({current,useMaterial,stop}){
 const dialog=$('panorama'),canvas=$('panoCanvas'),list=$('panoList'),query=$('panoQuery'),scope=$('panoScope'),mode=$('panoMode'),lens=$('panoLens');
 let view=null,failed=false,parts=[],usage=new Map(),selected=null,project=null,data,drag,turn=0,last=0,inFrame=0;
 const state={az:.66,el:.45,zoom:1,build:6.1,explode:0,cut:10000,environment:0,colors:1,eye:null,fov:59};
 function paint(){if(!view||!dialog.open||!data)return;view.draw(state)}
 function schedule(){if(!inFrame)inFrame=requestAnimationFrame(()=>{inFrame=0;paint()})}
 function spin(t){
  if(!dialog.open||!turn){last=0;return}
  if(last)state.az+=(t-last)*.00027;last=t;paint();turn=requestAnimationFrame(spin);
 }
 function still(){cancelAnimationFrame(turn);turn=0;last=0;$('panoTurn').setAttribute('aria-pressed','false')}
 function position(){
  const [x0,x1,y0,y1,z0,z1]=data.bounds,center=[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],r=Math.max(.2,Math.hypot(x1-x0,y1-y0,z1-z0)/2);
  state.az=.66;state.el=.43;state.zoom=1;state.fov=59;state.eye=null;
  if(lens.value==='360'){
   const rect=canvas.getBoundingClientRect(),aspect=Math.max(.25,rect.width/Math.max(1,rect.height));
   const distance=r*1.2/Math.sin(Math.min(.51,Math.atan(Math.tan(.51)*aspect)));
   state.eye=center.map((c,i)=>c+distance*[Math.sin(state.az)*Math.cos(state.el),Math.sin(state.el),Math.cos(state.az)*Math.cos(state.el)][i]);
  }
  schedule();
 }
 function render(){
  const row=usage.get(selected?.id);$('panoChosen').textContent=selected?.name??'Modelo completo';
  $('panoInfo').textContent=selected?(selected.family+' · '+(row?decimal(row.amount,selected.unit)+' '+selected.unit+' em '+row.count+' peças':'Disponível no catálogo')):'Todos os materiais aplicados';
  $('panoMeasure').textContent=selected?[selected.w,selected.h,selected.d].map(v=>v.toLocaleString('pt-BR')).join(' × ')+' mm · '+basis[selected.measure]:'';
  $('panoUse').disabled=!selected;
  mode.querySelector('[value="only"]').disabled=!row;mode.querySelector('[value="sample"]').disabled=!selected;
  if(mode.value==='sample'&&selected)data=sampleScene(selected);
  else if(mode.value==='only'&&row)data=sceneData(project,parts.filter(p=>p.mat===selected.id),'',false);
  else{mode.value='model';data=selected&&row?sceneData(project,parts,selected.id,false):current().data}
  state.minSize=mode.value==='sample'?.001:3;
  const fallback=$('panoFallback');fallback.hidden=!failed;
  if(failed){fallback.src=(mode.value==='sample'&&selected?icons[selected.id]:previews[project.id])??'';fallback.alt='Prévia de '+(selected?.name??project.name)}
  if(view)view.load(data);position();
 }
 function select(m){selected=m;mode.value=usage.has(m.id)?'model':'sample';rows();render()}
 function rows(){
  const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),filter=clean(query.value);
  list.replaceChildren();
  const all=Object.values(materials).filter(m=>(scope.value==='all'||usage.has(m.id))&&clean(m.name+' '+m.family+' '+m.id).includes(filter)).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
  for(const m of all){
   const btn=document.createElement('button');btn.type='button';btn.className='sample-row';btn.setAttribute('aria-pressed',String(selected?.id===m.id));
   btn.append(specimen(m,35));const name=document.createElement('span');name.textContent=m.name;const info=document.createElement('small');info.textContent=m.family;name.append(info);btn.append(name);
   btn.onclick=()=>select(m);list.append(btn);
  }
  if(!all.length)list.textContent='Nenhum material encontrado.';
 }
 function open(id){
  stop();still();const ctx=current();project=ctx.project;parts=ctx.entries.map(e=>e.p);usage=new Map(takeoff(parts).map(r=>[r.m.id,r]));
  selected=Object.hasOwn(materials,id)?materials[id]:null;scope.value=parts.length&&(!selected||usage.has(selected.id))?'used':'all';query.value='';
  lens.value='orbit';mode.value=selected&&!usage.has(selected.id)?'sample':'model';$('panoTitle').textContent=project.name;
  if(!dialog.open)dialog.showModal();
  if(!view&&!failed){try{view=viewport(canvas)}catch{failed=true;$('panoHint').textContent='Prévia estática · WebGL indisponível'}}
  rows();render();$('panoList').scrollTop=0;
 }
 $('panoClose').onclick=()=>dialog.close();dialog.onclose=()=>{still();drag=null;cancelAnimationFrame(inFrame);inFrame=0};
 query.oninput=rows;scope.onchange=rows;mode.onchange=render;lens.onchange=position;
 $('panoUse').onclick=()=>{const id=selected?.id;if(id){dialog.close();useMaterial(id)}};
 $('panoCsv').onclick=()=>download('catalogo-materiais.csv',csv(catalogRows()));
 $('panoHome').onclick=()=>{selected=null;mode.value='model';rows();render()};
 $('panoTurn').onclick=()=>{if(turn){still();return}if(view){$('panoTurn').setAttribute('aria-pressed','true');turn=requestAnimationFrame(spin)}};
 function zoom(f){if(state.eye)state.fov=Math.min(105,Math.max(25,state.fov/f));else state.zoom=Math.max(.28,Math.min(8,state.zoom*f));schedule()}
 $('panoPlus').onclick=()=>zoom(1.2);$('panoMinus').onclick=()=>zoom(1/1.2);
 canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.001))};
 canvas.onpointerdown=e=>{still();drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag){state.az-=(e.clientX-drag[0])*.008;state.el=Math.max(state.eye?-1.52:.01,Math.min(1.54,state.el+(e.clientY-drag[1])*.007));drag=[e.clientX,e.clientY];schedule()}};
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null;
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();state.az+=({'ArrowLeft':-.12,'ArrowRight':.12}[e.key]??0);state.el=Math.max(-1.5,Math.min(1.5,state.el+({'ArrowUp':.1,'ArrowDown':-.1}[e.key]??0)));schedule()}};
 new ResizeObserver(schedule).observe(canvas);
 return {open};
}

