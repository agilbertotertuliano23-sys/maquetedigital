import {markup} from './interface.mjs';
import {projects} from './projetos.mjs';
import {phases,basis} from './catalogo.mjs';
import {build} from './geometria.mjs';
import {interiorView} from './colecao/interiores.mjs';
import {sceneData} from './cena.mjs';
import {viewport} from './visor.mjs';
import {materialRoom,specimen} from './panorama.mjs';
import {sheets} from './pranchas.mjs';
import {editing,mergeParts} from './editor.mjs';
import {panels,download} from './paineis.mjs';
import {csv,takeoff,decimal,visibleParts,tour,detailHead,detailRows} from './medicao.mjs';
import {flowStudio} from './flow.mjs';
document.documentElement.lang='pt-BR';document.title='Oficina de maquetes';
const $=id=>document.getElementById(id);$('app').innerHTML=markup;
$('gallery').querySelector('b').textContent=projects.filter(p=>p.id!=='livre').length;
const interiorButton=document.createElement('button');interiorButton.textContent='Ver interior';$('section').after(interiorButton);
const canvas=$('model'),state={az:.66,el:.56,zoom:1,build:6.1,explode:0,cut:10000,environment:1,colors:0};
let project=projects[0],base=[],entries=[],parts=[],data,view,selected='',creative=false,frame=0,start=null,pausedAt=0,lastBill=0,warning='',msgTimer,lastInput=performance.now();
function feedback(text){$('msg').textContent=text||warning;clearTimeout(msgTimer);if(text)msgTimer=setTimeout(()=>$('msg').textContent=warning,4100)}
try{view=viewport(canvas)}catch(e){warning='Visualização 3D indisponível. '+e.message;feedback('')}
const flowUI=flowStudio({view,state,redraw:()=>renderSoon()});
const safeDraw=()=>{if(view&&data&&!$('view').hidden)view.draw(state)};
function renderSoon(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;safeDraw()})}
const current=()=>({project,entries,data});
const editor=editing({current,refresh:()=>{stop();state.build=6.1;reload()},feedback,choose,viewMode});
const room=materialRoom({current,stop,useMaterial:id=>{setEdit(true);$('newPiece').click();editor.material(id)}});
const panelsUI=panels({choose,panorama:room.open,inspect:mat=>{sheetsUI.open('model');selected=selected===mat?'':mat;regen();feedback(selected?'Material destacado. Use ⌖ para restaurar a vista.':'Destaque removido.')}});
const sheetsUI=sheets({current,stop,redraw:renderSoon});
$('catalog').onclick=()=>room.open();
function inspector(on){
 $('workInspector').hidden=!on;document.querySelector('.studio').classList.toggle('panel-open',on);
 $('inspector').setAttribute('aria-expanded',String(on));renderSoon();
}
$('inspector').onclick=()=>{if(creative){setEdit(false);inspector(true)}else inspector($('workInspector').hidden)};
$('hideInspector').onclick=()=>{setEdit(false);inspector(false);$('inspector').focus()};
function regen(){data=sceneData(project,parts,selected);if(view)view.load(data);syncCut();renderSoon()}
function reload(){entries=mergeParts(base,editor.changes());parts=entries.map(v=>v.p);state.focus=null;interiorButton.hidden=!interiorView(parts);regen();update(true);if(sheetsUI.mode!=='model')sheetsUI.refresh()}
function choose(id){
 stop();project=projects.find(p=>p.id===id)||projects[0];base=build(project);flowUI.sync(project);
 state.az=.66;state.el=.56;state.zoom=1;state.explode=0;state.build=6.1;state.environment=1;selected='';
 $('env').setAttribute('aria-pressed','true');$('camera').textContent='Axonometria ▾';$('cutbox').hidden=true;$('section').setAttribute('aria-pressed','false');
 state.colors=project.category?1:0;$('palette').setAttribute('aria-pressed',String(!!state.colors));
 $('name').textContent=project.name;$('origin').textContent=project.category?project.category.toUpperCase()+' · '+project.level.toUpperCase():project.id==='atlas'?'MODELO DA GRAVAÇÃO':project.id==='livre'?'PROJETO AUTORAL':'ESTUDO · RURAL STUDIO';
 editor.reset();reload();if(id==='livre')setEdit(true);
}
function setEdit(on){
 creative=on;$('creative').classList.toggle('active',on);$('creative').setAttribute('aria-pressed',String(on));$('takePanel').hidden=on;$('editPanel').hidden=!on;if(!on)editor.clearPick();
 if(on){sheetsUI.open('model');inspector(true);stop();state.build=6.1;state.explode=0;update(true);renderSoon()}
}
$('creative').onclick=()=>setEdit(!creative);$('backBill').onclick=()=>setEdit(false);
const titles=['Fundação','Estrutura','Pisos','Fachadas','Cobertura','Equipamentos'];
for(let i=0;i<phases.length;i++){const b=document.createElement('button');b.textContent=titles[i];b.onclick=()=>{stop();state.build=i+1.001;state.explode=0;update(true);renderSoon()};$('phaseNav').append(b)}
function scoped(){return $('scope').value==='visible'?visibleParts(parts,state.build):parts}
function bill(){
 const items=scoped(),rows=takeoff(items);$('pieceCount').textContent=items.length.toLocaleString('pt-BR');$('matCount').textContent=rows.length;
 $('bill').replaceChildren();for(const row of rows){
  const b=document.createElement('button');b.className='billrow';const s=document.createElement('span'),q=document.createElement('strong');s.textContent=row.m.name;
  const full=decimal(row.amount,row.m.unit),n=Number(full.replace(',','.'));q.textContent=(full.split(',')[1]?.length>3?'≈ ':'')+n.toLocaleString('pt-BR',{maximumFractionDigits:3})+' '+row.m.unit;
  const line=document.createElement('div');line.className='bill-line';const sample=document.createElement('button');sample.className='sample-link';sample.title='Panorama · '+row.m.name;sample.setAttribute('aria-label',sample.title);sample.append(specimen(row.m,28));sample.onclick=()=>room.open(row.m.id);
  b.title=full+' '+row.m.unit;b.append(s,q);b.onclick=()=>panelsUI.billDetail(row,items);line.append(sample,b);$('bill').append(line);
 }
 if(!rows.length)$('bill').textContent='Nenhuma peça neste escopo.';
}
function syncCut(){
 if(!data)return;
 const min=data.bounds[2]-.03,max=data.bounds[3]+.03;
 state.cut=state.focus?state.focus.cut:$('cutbox').hidden?10000:min+(max-min)*Number($('cuts').value)/100;
 $('cutvalue').textContent=Math.round(state.cut*1000).toLocaleString('pt-BR')+' mm';
}
function update(force=false){
 $('time').value=Math.round(state.build*1000);
 const i=Math.min(5,Math.floor(state.build));$('phase').textContent=state.explode>.03?'Cobertura em vista explodida':state.build>=6?'Montagem completa':state.build===0?'Terreno e implantação':phases[i];
 [...$('phaseNav').children].forEach((b,j)=>b.classList.toggle('sel',state.build<6&&i===j));
 $('explode').setAttribute('aria-pressed',String(state.explode>.03));
 if(force||($('scope').value==='visible'&&performance.now()-lastBill>200)){bill();lastBill=performance.now()}
}
function stop(){start=null;pausedAt=0;lastInput=performance.now();$('play').textContent='▶ Reproduzir'}
function play(t){
 if(start===null)return;
 const seconds=(t-start)/1000,pose=tour(seconds);state.build=pose.build;state.explode=pose.exploded*Math.max(1,(data.bounds[3]-data.bounds[2])*.39);
 update();safeDraw();if(seconds<41.4)requestAnimationFrame(play);else{stop();update(true)}
}
$('play').onclick=()=>{
 if(start!==null){pausedAt=(performance.now()-start)/1000;start=null;$('play').textContent='▶ Continuar';update(true);return}
 start=performance.now()-pausedAt*1000;pausedAt=0;$('play').textContent='Ⅱ Pausar';requestAnimationFrame(play);
};
for(const type of ['pointerdown','wheel','keydown'])document.addEventListener(type,e=>{
 lastInput=performance.now();if(start!==null&&!e.target.closest?.('#play'))stop();
},{capture:true,passive:true});
setInterval(()=>{
 if(view&&start===null&&!pausedAt&&!creative&&!state.focus&&!state.videoOn&&!document.hidden&&!document.querySelector('.flow-modal:not([hidden])')&&!$('dialog').open&&!$('panorama').open&&sheetsUI.mode==='model'&&!selected
 &&$('cutbox').hidden&&state.build>=6&&!state.explode&&performance.now()-lastInput>25000
 &&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('play').click();
},1500);
$('scope').onchange=bill;
$('time').oninput=()=>{stop();state.build=Number($('time').value)/1000;state.explode=0;update(true);renderSoon()};
$('export').onclick=()=>{
 const subset=scoped(),ids=new Map(parts.map((p,i)=>[p,i+1]));
 const rows=detailRows(project.name,subset);rows.forEach((r,i)=>r[1]=ids.get(subset[i]));
 download('pecas-'+project.id+'.csv',csv([detailHead,...rows]));
};
const totalsButton=document.createElement('button');totalsButton.className='wide';totalsButton.textContent='↓ Resumo por material';
totalsButton.onclick=()=>download('quantitativo-'+project.id+'.csv',csv([
 ['Modelo','Material','Código','Peças','Quantidade líquida','Unidade','Medição'],
 ...takeoff(scoped()).map(r=>[project.name,r.m.name,r.m.id,r.count,decimal(r.amount,r.m.unit),r.m.unit,basis[r.m.measure]])
]));
$('export').after(totalsButton);
function viewMode(mode){
 stop();const cams={iso:[.66,.56,'Axonometria'],planta:[0,Math.PI/2-.0001,'Planta'],frente:[0,.001,'Fachada']};
 const c=cams[mode]||cams.iso;state.az=c[0];state.el=c[1];$('camera').textContent=c[2]+' ▾';renderSoon();
}
$('camera').onclick=()=>{const text=$('camera').textContent;viewMode(text.startsWith('Axon')?'planta':text.startsWith('Planta')?'frente':'iso')};
$('explode').onclick=()=>{stop();state.build=6.1;state.explode=state.explode?0:Math.max(1,(data.bounds[3]-data.bounds[2])*.39);update(true);renderSoon()};
$('section').onclick=()=>{stop();$('cutbox').hidden=!$('cutbox').hidden;$('section').setAttribute('aria-pressed',String(!$('cutbox').hidden));syncCut();renderSoon()};
$('cuts').oninput=()=>{syncCut();renderSoon()};
interiorButton.onclick=()=>{
 stop();state.focus=interiorView(parts);if(!state.focus)return;
 state.el=1.04;state.az=.53;state.zoom=1;state.colors=1;state.explode=0;state.build=6.1;
 $('palette').setAttribute('aria-pressed','true');$('camera').textContent='Interior ▾';
 $('cutbox').hidden=true;$('section').setAttribute('aria-pressed','false');syncCut();update(true);renderSoon();
};
for(const id of ['camera','play','reset','section','explode','time','creative'])$(id).addEventListener('click',()=>{
 if(state.focus){state.focus=null;syncCut();renderSoon()}
},{capture:true});
for(const [id,k] of [['env','environment'],['palette','colors']])$(id).onclick=()=>{state[k]=1-state[k];$(id).setAttribute('aria-pressed',String(!!state[k]));renderSoon()};
function zoom(f){state.zoom=Math.max(.25,Math.min(7,state.zoom*f));renderSoon()}
$('plus').onclick=()=>zoom(1.2);$('minus').onclick=()=>zoom(1/1.2);$('reset').onclick=()=>{viewMode('iso');state.zoom=1;state.explode=0;selected='';$('cutbox').hidden=true;$('section').setAttribute('aria-pressed','false');regen();update(true)};
let drag=null;
$('pick').addEventListener('click',()=>{if(canvas.classList.contains('placing')&&matchMedia('(max-width:760px)').matches)inspector(false)});
canvas.onpointerdown=e=>{if(!view)return;stop();if(editor.place(e,view)){if(creative)inspector(true);return}drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(!drag)return;state.az-=(e.clientX-drag[0])*.009;state.el=Math.min(1.55,Math.max(.02,state.el+(e.clientY-drag[1])*.007));drag=[e.clientX,e.clientY];$('camera').textContent='Órbita ▾';renderSoon()};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null;
canvas.addEventListener('wheel',e=>{e.preventDefault();stop();zoom(Math.exp(-e.deltaY*.0015))},{passive:false});
new ResizeObserver(renderSoon).observe(canvas);
const initial=new URLSearchParams(location.search);
choose(initial.get('modelo')??'atlas');
if(initial.has('interior')&&!interiorButton.hidden)interiorButton.click();
if(initial.has('colecao'))$('gallery').click();
if(['planta','descricao'].includes(initial.get('vista')))sheetsUI.open(initial.get('vista')==='planta'?'plan':'description');
if(initial.get('vista')==='panorama')room.open(initial.get('material'));

