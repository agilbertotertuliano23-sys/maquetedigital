import {markup} from './interface.mjs';
import {iconLabel} from './icones-ui.mjs';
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
import {showBudget} from './orcamento.mjs';
import {varanda} from './colecao/varanda.mjs';
import {constructionTime,constructionBuild,constructionDuration} from './medicao.mjs';
document.documentElement.lang='pt-BR';document.title='Oficina de maquetes';
const $=id=>document.getElementById(id);$('app').innerHTML=markup;
$('gallery').querySelector('b').textContent=projects.filter(p=>p.id!=='livre').length;
const interiorButton=document.createElement('button');interiorButton.id='interiorBtn';interiorButton.innerHTML=iconLabel('interior','Ver interior');$('section').after(interiorButton);
const roomPicker=document.createElement('select');roomPicker.id='roomPicker';roomPicker.setAttribute('aria-label','Enquadrar ambiente');interiorButton.after(roomPicker);
const canvas=$('model'),state={az:.66,el:.56,zoom:1,build:6.1,explode:0,cut:10000,environment:1,colors:0};
let project=projects[0],base=[],entries=[],parts=[],data,view,selected='',creative=false,frame=0,start=null,pausedAt=0,lastBill=0,warning='',msgTimer,lastInput=performance.now();
function feedback(text){$('msg').textContent=text||warning;clearTimeout(msgTimer);if(text)msgTimer=setTimeout(()=>$('msg').textContent=warning,4100)}
try{view=viewport(canvas)}catch(e){warning='Visualização 3D indisponível. '+e.message;feedback('')}
const flowUI=flowStudio({view,state,redraw:()=>renderSoon()});
const compassSvg=()=>$('northBtn')?.querySelector('.compass-ico');
const safeDraw=()=>{
 roomPicker.hidden=!project.rooms||!state.focus;
 if(view&&data&&!$('view').hidden){
  view.draw(state);
  const c=compassSvg();if(c)c.style.transform=`rotate(${((state.az-.66)*180/Math.PI).toFixed(1)}deg)`;
 }
};
function renderSoon(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;safeDraw()})}
const current=()=>({project,entries,data});
const editor=editing({current,refresh:()=>{stop();state.build=6.1;reload()},feedback,choose,viewMode});
const room=materialRoom({current,stop,useMaterial:id=>{setEdit(true);$('newPiece').click();editor.material(id)}});
const panelsUI=panels({choose,current,panorama:room.open,inspect:mat=>{sheetsUI.open('model');selected=selected===mat?'':mat;regen();feedback(selected?'Material destacado. Use ⌖ para restaurar a vista.':'Destaque removido.')}});
const sheetsUI=sheets({current,stop,redraw:renderSoon});
$('catalog').onclick=()=>room.open();
const constructionButton=document.createElement('button');
constructionButton.id='construction';constructionButton.innerHTML=iconLabel('fase1','Construção');constructionButton.setAttribute('aria-label','Construção · orçamento e montagem');
$('gallery').after(constructionButton);
constructionButton.onclick=()=>project.id===varanda.id?openBudget():choose(varanda.id);
function openBudget(){
 stop();
 showBudget(project,parts,()=>{
  if(creative)setEdit(false);
  sheetsUI.open('model');selected='';state.focus=null;state.explode=0;state.build=0;
  $('cutbox').hidden=true;$('section').setAttribute('aria-pressed','false');regen();update(true);$('play').click();
 });
}
function inspector(on){
 $('workInspector').hidden=!on;document.querySelector('.studio').classList.toggle('panel-open',on);
 $('inspector').setAttribute('aria-expanded',String(on));renderSoon();
}
$('inspector').onclick=()=>{if(creative){setEdit(false);inspector(true)}else inspector($('workInspector').hidden)};
$('hideInspector').onclick=()=>{setEdit(false);inspector(false);$('inspector').focus()};
function regen(){data=sceneData(project,parts,selected);if(view)view.load(data);syncCut();renderSoon()}
function reload(){entries=mergeParts(base,editor.changes());parts=entries.map(v=>v.p);state.focus=null;interiorButton.hidden=!interiorView(parts);interiorButton.setAttribute('aria-pressed','false');regen();update(true);if(sheetsUI.mode!=='model')sheetsUI.refresh()}
function choose(id){
 stop();project=projects.find(p=>p.id===id)||projects[0];base=build(project);flowUI.sync(project);
 state.az=.66;state.el=.56;state.zoom=1;state.explode=0;state.build=6.1;state.environment=1;selected='';
 $('env').setAttribute('aria-pressed','true');$('camera').innerHTML=iconLabel('cameraIso','Axonometria ▾');$('cutbox').hidden=true;$('section').setAttribute('aria-pressed','false');
 state.colors=project.id==='livre'?0:1;$('palette').setAttribute('aria-pressed',String(!!state.colors));
 $('name').textContent=project.name;$('origin').textContent=project.category?project.category.toUpperCase()+' · '+project.level.toUpperCase():project.id==='atlas'?'MODELO DA GRAVAÇÃO':project.id==='livre'?'PROJETO AUTORAL':'ESTUDO · RURAL STUDIO';
 if(project.stages)state.build=0;
 [...$('phaseNav').children].forEach((b,i)=>b.innerHTML=iconLabel('fase'+i,(project.tabs??titles)[i]));
 [...$('stage').options].forEach((option,i)=>option.textContent=(project.stages??phases)[i]);
 editor.reset();reload();if(id==='livre')setEdit(true);
 constructionButton.innerHTML=iconLabel('fase1',project.stages?'Orçamento':'Construção');
 if(project.stages){sheetsUI.open('model');openBudget()}
 roomPicker.replaceChildren(new Option('Planta mobiliada',''));
 for(const [i,room] of (project.rooms??[]).entries())roomPicker.add(new Option(room[0],String(i)));
 roomPicker.hidden=!project.rooms;
 if(project.category==='Interiores'&&!interiorButton.hidden)interiorButton.click();
}
function setEdit(on){
 creative=on;$('creative').classList.toggle('active',on);$('creative').setAttribute('aria-pressed',String(on));$('takePanel').hidden=on;$('editPanel').hidden=!on;if(!on)editor.clearPick();
 if(on){sheetsUI.open('model');inspector(true);stop();state.build=6.1;state.explode=0;update(true);renderSoon()}
}
$('creative').onclick=()=>setEdit(!creative);$('backBill').onclick=()=>setEdit(false);
const titles=['Fundação','Estrutura','Pisos','Fachadas','Cobertura','Equipamentos'];
for(let i=0;i<phases.length;i++){const b=document.createElement('button');b.innerHTML=iconLabel('fase'+i,titles[i]);b.onclick=()=>{stop();state.build=i+1.001;state.explode=0;update(true);renderSoon()};$('phaseNav').append(b)}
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
 const i=Math.min(5,Math.floor(state.build));$('phase').textContent=state.explode>.03?'Cobertura em vista explodida':state.build>=6?'Montagem completa':state.build===0?'Terreno e implantação':(project.stages??phases)[i];
 [...$('phaseNav').children].forEach((b,j)=>b.classList.toggle('sel',state.build<6&&i===j));
 $('explode').setAttribute('aria-pressed',String(state.explode>.03));
 if(force||($('scope').value==='visible'&&performance.now()-lastBill>200)){bill();lastBill=performance.now()}
}
function stop(){start=null;pausedAt=0;lastInput=performance.now();$('play').innerHTML=iconLabel('play','Reproduzir')}
function play(t){
 if(start===null)return;
 const seconds=(t-start)/1000,pose=project.stages?{build:constructionBuild(seconds),exploded:0}:tour(seconds);state.build=pose.build;state.explode=pose.exploded*Math.max(1,(data.bounds[3]-data.bounds[2])*.39);
 update();safeDraw();if(seconds<(project.stages?constructionDuration:41.4))requestAnimationFrame(play);else{stop();update(true)}
}
$('play').onclick=()=>{
 if(start!==null){pausedAt=(performance.now()-start)/1000;start=null;$('play').innerHTML=iconLabel('play','Continuar');update(true);return}
 if(project.stages&&!pausedAt&&state.build<6)pausedAt=constructionTime(state.build);
 start=performance.now()-pausedAt*1000;pausedAt=0;$('play').innerHTML=iconLabel('pause','Pausar');requestAnimationFrame(play);
};
for(const type of ['pointerdown','wheel','keydown'])document.addEventListener(type,e=>{
 lastInput=performance.now();if(start!==null&&!e.target.closest?.('#play'))stop();
},{capture:true,passive:true});
setInterval(()=>{
 if(view&&start===null&&!pausedAt&&!creative&&!state.focus&&!state.videoOn&&!document.hidden&&!document.querySelector('.flow-modal:not([hidden])')&&!$('dialog').open&&!$('panorama').open&&sheetsUI.mode==='model'&&!selected
 &&!project.stages&&$('cutbox').hidden&&state.build>=6&&!state.explode&&performance.now()-lastInput>25000
 &&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('play').click();
},1500);
$('scope').onchange=bill;
$('time').oninput=()=>{stop();state.build=Number($('time').value)/1000;state.explode=0;update(true);renderSoon()};
$('export').onclick=()=>{
 const subset=scoped(),ids=new Map(parts.map((p,i)=>[p,i+1]));
 const rows=detailRows(project.name,subset,project.stages);rows.forEach((r,i)=>r[1]=ids.get(subset[i]));
 download('pecas-'+project.id+'.csv',csv([detailHead,...rows]));
};
const totalsButton=document.createElement('button');totalsButton.className='wide secondary-wide';totalsButton.innerHTML=iconLabel('resumo','Resumo por material');
totalsButton.onclick=()=>download('quantitativo-'+project.id+'.csv',csv([
 ['Modelo','Material','Código','Peças','Quantidade líquida','Unidade','Medição'],
 ...takeoff(scoped()).map(r=>[project.name,r.m.name,r.m.id,r.count,decimal(r.amount,r.m.unit),r.m.unit,basis[r.m.measure]])
]));
$('export').after(totalsButton);
function viewMode(mode){
 stop();
 const cams={
  iso:[.66,.56,'Axonometria','cameraIso'],
  planta:[0,Math.PI/2-.0001,'Planta','cameraPlanta'],
  frente:[0,.001,'Fachada','cameraFrente']
 };
 const c=cams[mode]||cams.iso;state.az=c[0];state.el=c[1];
 $('camera').innerHTML=iconLabel(c[3],c[2]+' ▾');
 interiorButton.setAttribute('aria-pressed','false');
 renderSoon();
}
$('camera').onclick=()=>{const text=$('camera').textContent;viewMode(text.includes('Axon')?'planta':text.includes('Planta')?'frente':'iso')};
$('northBtn').onclick=()=>{state.focus=null;viewMode('iso');syncCut();feedback('Orientação axonométrica restaurada.')};
$('explode').onclick=()=>{stop();state.build=6.1;state.explode=state.explode?0:Math.max(1,(data.bounds[3]-data.bounds[2])*.39);update(true);renderSoon()};
$('section').onclick=()=>{stop();$('cutbox').hidden=!$('cutbox').hidden;$('section').setAttribute('aria-pressed',String(!$('cutbox').hidden));syncCut();renderSoon()};
$('cuts').oninput=()=>{syncCut();renderSoon()};
interiorButton.onclick=()=>{
 stop();
 if(state.focus){state.focus=null;interiorButton.setAttribute('aria-pressed','false');viewMode('iso');syncCut();update(true);return}
 roomPicker.value='';showRoom();
};
roomPicker.onchange=showRoom;
function showRoom(){
 stop();
 const preset=roomPicker.value===''?null:project.rooms?.[Number(roomPicker.value)];
 state.focus=preset?{bounds:preset[1],cut:preset[2],clip:[...preset[1].slice(0,2),...preset[1].slice(4)]}:interiorView(parts,project);if(!state.focus)return;
 state.el=preset?.[4]??1.04;state.az=preset?.[3]??.53;state.zoom=1;state.colors=1;state.explode=0;state.build=6.1;
 $('palette').setAttribute('aria-pressed','true');$('camera').innerHTML=iconLabel('interior','Interior ▾');
 interiorButton.setAttribute('aria-pressed','true');
 $('cutbox').hidden=true;$('section').setAttribute('aria-pressed','false');syncCut();update(true);renderSoon();
};
for(const id of ['camera','play','reset','section','explode','time','creative'])$(id).addEventListener('click',()=>{
 if(state.focus){state.focus=null;interiorButton.setAttribute('aria-pressed','false');syncCut();renderSoon()}
},{capture:true});
for(const [id,k] of [['env','environment'],['palette','colors']])$(id).onclick=()=>{state[k]=1-state[k];$(id).setAttribute('aria-pressed',String(!!state[k]));renderSoon()};
function zoom(f){state.zoom=Math.max(.25,Math.min(7,state.zoom*f));renderSoon()}
$('plus').onclick=()=>zoom(1.2);$('minus').onclick=()=>zoom(1/1.2);$('reset').onclick=()=>{viewMode('iso');state.zoom=1;state.explode=0;selected='';$('cutbox').hidden=true;$('section').setAttribute('aria-pressed','false');regen();update(true)};
let drag=null;
$('pick').addEventListener('click',()=>{if(canvas.classList.contains('placing')&&matchMedia('(max-width:760px)').matches)inspector(false)});
canvas.onpointerdown=e=>{if(!view)return;stop();if(editor.place(e,view)){if(creative)inspector(true);return}drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(!drag)return;state.az-=(e.clientX-drag[0])*.009;state.el=Math.min(1.55,Math.max(.02,state.el+(e.clientY-drag[1])*.007));drag=[e.clientX,e.clientY];$('camera').innerHTML=iconLabel('cameraOrbita','Órbita ▾');renderSoon()};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null;
canvas.addEventListener('wheel',e=>{e.preventDefault();stop();zoom(Math.exp(-e.deltaY*.0015))},{passive:false});
new ResizeObserver(renderSoon).observe(canvas);
const initial=new URLSearchParams(location.search);
choose(initial.get('modelo')??'atlas');
const initialRoom=project.rooms?.findIndex(room=>room[0].toLowerCase()===initial.get('ambiente')?.toLowerCase());
if(initialRoom>=0){roomPicker.value=String(initialRoom);showRoom()}
if(initial.has('interior')&&!state.focus&&!interiorButton.hidden)interiorButton.click();
if(initial.has('colecao'))$('gallery').click();
if(['planta','descricao'].includes(initial.get('vista')))sheetsUI.open(initial.get('vista')==='planta'?'plan':'description');
if(initial.get('vista')==='panorama')room.open(initial.get('material'));
