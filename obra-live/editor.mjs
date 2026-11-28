import {materials,phases} from './catalogo.mjs';
import {iconLabel} from './icones-ui.mjs';
const key='oficina-edicoes.v1',legado='oficina-teardown-edicoes.v1', $=id=>document.getElementById(id);
export function validPiece(p){
 return p&&Object.hasOwn(materials,p.mat)&&Number.isInteger(p.stage)&&p.stage>=0&&p.stage<6
 &&['w','h','d'].every(k=>Number.isInteger(p[k])&&p[k]>=1&&p[k]<=500000)
 &&['x','y','z','rx','ry','rz'].every(k=>Number.isFinite(p[k])&&Math.abs(p[k])<=1000000);
}
export function mergeParts(initial,changes){
 return initial.map((p,i)=>({key:'b'+i,p:Object.hasOwn(changes,'b'+i)?changes['b'+i]:p}))
 .concat(Object.entries(changes).filter(([k,p])=>k.startsWith('u')&&p).map(([key,p])=>({key,p})))
 .filter(x=>validPiece(x.p));
}
export function editing({current,refresh,feedback,choose,viewMode}){
 let stored={},history=[],editingKey=null,placing=false;
 try{stored=JSON.parse(localStorage.getItem(key)||localStorage.getItem(legado)||'{}')||{}}catch{feedback('O armazenamento local está indisponível.')}
 function changes(){return stored[current().project.id]??{}}
 function save(){try{localStorage.setItem(key,JSON.stringify(stored));$('saveState').textContent='Alterações salvas neste navegador.'}catch{$('saveState').textContent='Gravação local indisponível. Baixe o CSV para guardar as peças.'}}
 function clearPick(){placing=false;$('model').classList.remove('placing');$('pick').innerHTML=iconLabel('mira','Marcar X e Z na maquete')}
 function fresh(){editingKey=null;$('apply').innerHTML=iconLabel('mais','Adicionar peça');$('delPiece').disabled=true;$('pieceNum').value='';clearPick()}
 function commit(id,p){
  const old=changes();history.push(old);if(history.length>25)history.shift();
  stored[current().project.id]={...old,[id]:p};save();fresh();refresh();$('undo').disabled=false;
 }
 function reset(){history=[];fresh();$('undo').disabled=true;$('saveState').textContent='Edições ficam vinculadas ao modelo neste navegador.'}
 function numGroup(div,keys,labels,kind){
  keys.forEach((id,i)=>{const l=document.createElement('label');l.textContent=labels[i];
   const el=document.createElement('input');el.id=id;el.type='number';el.step=kind==='size'?'1':'any';el.min=kind==='size'?1:-1000000;el.max=kind==='size'?500000:1000000;el.value=0;el.required=true;l.append(el);$(div).append(l)});
 }
 numGroup('dims',['w','h','d'],['X','Y','Z'],'size');
 numGroup('coords',['x','baseY','z'],['Centro X','Base Y','Centro Z'],'coord');
 $('baseY').title='Cota do centro menos metade de Y antes da rotação.';
 numGroup('angles',['rx','ry','rz'],['X','Y','Z'],'angle');
 for(const m of Object.values(materials))$('material').add(new Option(m.name,m.id));
 phases.forEach((p,i)=>$('stage').add(new Option(p,String(i))));
 function material(id){$('material').value=id;for(const k of ['w','h','d'])$(k).value=materials[id][k]}
 $('material').onchange=()=>material($('material').value);material('pilarMad');$('stage').value=1;
 $('pieceForm').onsubmit=e=>{
  e.preventDefault();const num=id=>Number($(id).value);
  const old=current().entries.find(e=>e.key===editingKey)?.p;
  const p={...(old?.mat===$('material').value?old:{}),mat:$('material').value,stage:num('stage'),label:old?.label??'Peça autoral',x:num('x'),y:num('baseY')+num('h')/2,z:num('z')};
  for(const k of ['w','h','d','rx','ry','rz'])p[k]=num(k);
  if(!validPiece(p)){feedback('Confira as dimensões e as coordenadas.');return}
  const id=editingKey??('u'+Date.now().toString(36)+Math.random().toString(36).slice(2,7));
  commit(id,p);feedback('Peça registrada na maquete e no quantitativo.');
 };
 $('getPiece').onclick=()=>{
  const entry=current().entries[Number($('pieceNum').value)-1];
  if(!entry){feedback('Informe um número de peça do modelo completo.');return}
  editingKey=entry.key;const p=entry.p;material(p.mat);
  for(const k of ['stage','w','h','d','x','z','rx','ry','rz'])$(k).value=p[k];$('baseY').value=p.y-p.h/2;
  $('apply').innerHTML=iconLabel('mais','Aplicar à peça '+$('pieceNum').value);$('delPiece').disabled=false;
 };
 $('newPiece').onclick=fresh;$('delPiece').onclick=()=>{if(editingKey){commit(editingKey,null);feedback('Peça excluída. Você pode desfazer.')}};
 $('undo').onclick=()=>{if(!history.length)return;stored[current().project.id]=history.pop();save();fresh();refresh();$('undo').disabled=!history.length};
 $('blank').onclick=()=>choose('livre');$('pick').onclick=()=>{if(placing){clearPick();return}placing=true;viewMode('planta');$('model').classList.add('placing');$('pick').innerHTML=iconLabel('fechar','Cancelar marcação');feedback('Toque na planta para posicionar a peça.')};
 return {changes,reset,clearPick,material,place(e,view){
  if(!placing)return false;const [x,z]=view.hit(e.clientX,e.clientY,Number($('baseY').value));
  $('x').value=x;$('z').value=z;clearPick();feedback('Posição definida em mm. Confira e aplique a peça.');return true;
 }};
}
