import {decimal,takeoff} from './medicao.mjs';
import previews from './miniaturas.mjs';
import {iconLabel} from './icones-ui.mjs';

const root='https://sites.seinfra.ce.gov.br/siproce/desonerada/html/';
const references={
 lastro:[30278,'C1609'],linhaMadeira:[2609,'C4467'],tijolo:[47,'C1807'],massa14:[36078,'C0171'],
 caibro50:[640,'C4467'],ripa10:[172,'C4467'],colonial:[71,'C4465']
};
const scale={'m³':1000000000n,'m²':1000000n,m:1000n,un:1n};
export function subtotal(amount,unit,cents){
 if(!Number.isSafeInteger(cents)||cents<0)return null;
 const div=scale[unit];
 return (amount*BigInt(cents)+div/2n)/div;
}
export function budgetRows(parts,overrides={}){
 const order=Object.keys(references);
 return takeoff(parts).map(row=>{
  const id=row.m.id,ref=references[id],price=Object.hasOwn(overrides,id)?overrides[id]:ref?.[0];
  return {...row,price,source:ref?.[1],cost:subtotal(row.amount,row.m.unit,price)};
 }).sort((a,b)=>(order.includes(a.m.id)?order.indexOf(a.m.id):99)-(order.includes(b.m.id)?order.indexOf(b.m.id):99));
}
const money=cents=>(Number(cents)/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const el=(tag,cls,txt)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(txt)node.textContent=txt;return node};
export function showBudget(project,parts,onStart){
 const dialog=document.getElementById('dialog'),body=document.getElementById('dialogBody');
 document.getElementById('dialogTop').textContent='MATERIAIS DE CONSTRUÇÃO';
 document.getElementById('dialogTitle').textContent='Orçamento da varanda';
 const key='oficina.precos.'+project.id;let changes={};
 try{changes=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const rows=budgetRows(parts,changes),card=el('section','budget-hero'),img=new Image();
 img.src=previews[project.id];img.alt='Varanda com alvenaria vazada e cobertura de telhas coloniais';
 const intro=el('div'),total=el('strong','budget-value'),caption=el('small');
 intro.append(el('h3',null,project.name),el('p',null,'5,20 × 3,40 m · Cobertura de uma água'),caption,total);
 card.append(img,intro);
 const wrap=el('div','budget-table'),table=el('table');wrap.append(table);
 table.innerHTML='<thead><tr><th>Material</th><th>Quantidade</th><th>R$ / unidade</th><th>Subtotal</th></tr></thead>';
 const tbody=table.createTBody(),outputs=[];
 function update(){
  let sum=0n,missing=0;
  rows.forEach((row,i)=>{if(row.cost===null)missing++;else sum+=row.cost;outputs[i].textContent=row.cost===null?'Pendente':money(row.cost)});
  caption.textContent=missing?'Subtotal · '+missing+' preço(s) pendente(s)':'Total dos materiais';
  total.textContent=money(sum);
 }
 for(const row of rows){
  const tr=tbody.insertRow(),name=el('th',null,row.m.name);name.scope='row';tr.append(name);
  tr.insertCell().textContent=decimal(row.amount,row.m.unit)+' '+row.m.unit;
  const input=el('input');input.type='number';input.min='0';input.max='99999999';input.step='0.01';input.inputMode='decimal';input.setAttribute('aria-label','Preço em reais por '+row.m.unit+' de '+row.m.name);
  if(row.price!=null)input.value=(row.price/100).toFixed(2);
  tr.insertCell().append(input);outputs.push(tr.insertCell());
  input.oninput=()=>{
   const cents=input.validity.valid&&input.value!==''?Math.round(input.valueAsNumber*100):null;
   changes[row.m.id]=cents;row.cost=subtotal(row.amount,row.m.unit,cents);update();
   try{localStorage.setItem(key,JSON.stringify(changes))}catch{}
  };
 }
 update();
 const note=el('p','budget-note','Quantidades líquidas da maquete. Concreto e argamassa incluem os insumos da mistura. O valor exclui perdas, fixações, frete e mão de obra.');
 const refs=el('details','budget-refs');refs.append(el('summary',null,'Preços de referência · Seinfra/CE, tabela 028.1'));
 refs.append(el('p',null,'Valores históricos em reais. Edite o preço unitário para usar sua cotação. As alterações ficam salvas neste navegador.'));
 for(const [code,label] of [['C1609','Lastro'],['C1807','Tijolo'],['C0171','Argamassa'],['C4467','Madeiras'],['C4465','Telhas']]){
  const a=el('a',null,label);a.href=root+code+'.html';a.target='_blank';a.rel='noopener';refs.append(a);
 }
 const actions=el('div','budget-actions'),btn=el('button');
 btn.innerHTML=iconLabel('play','Iniciar construção');btn.onclick=()=>{dialog.close();onStart()};actions.append(btn);
 body.replaceChildren(card,wrap,note,refs,actions);
 if(!dialog.open)dialog.showModal();body.scrollTop=0;
}
