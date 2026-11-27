import hf from './hf2-dados.mjs';
export const textureNames=hf.surfaces;
export const textureBytes=Uint8Array.from(atob(hf.texels),c=>c.charCodeAt(0));
const finishes=[
 ['hfTijolo','Alvenaria de tijolo aparente','aged-small-bricks','#b57960','m²V'],
 ['hfCedro','Painel de cedro vermelho','cedar-red','#ae7961','m²V'],
 ['hfCereja','Piso de cerejeira','american-cherry','#bf9471','m²'],
 ['hfMarmore','Placa de mármore claro','clean-marble','#e4dcca','m²'],
 ['hfConcreto','Face de concreto aparente','concrete-wall','#bdbbb4','m²V'],
 ['hfGranito','Piso de granito creme','granite-crema','#d1bba2','m²'],
 ['hfAluminio','Chapa de alumínio escovado','brushed-aluminium','#aabec3','m²V'],
 ['hfPiso','Pavimento em espinha de peixe','herringbone-pavement','#bca38a','m²'],
 ['hfIpe','Deck de ipê','ipe','#9b7156','m²'],
 ['hfPedra','Vedação em pedra estratificada','flat-stone-wall','#9c8972','m²V']
];
const furniture=[
 ['hfSofa','Sofá estofado','b-sof1-sofa','#c5a795'],['hfCadeira','Cadeira de jantar','b-chair-4','#977654'],
 ['hfCasal','Cama de casal','b-double-bed-1','#c7b9a7'],['hfSolteiro','Cama de solteiro','b-single-bed-2','#c6ad97'],
 ['hfCentro','Mesa de centro','b-coffee-table-3','#aa845f'],['hfCuba','Gabinete com cuba','b-bath1-cabinet-sink','#ac9983'],
 ['hfMesa','Mesa de jantar','m-gs1-table','#af8a66'],['hfEspreg','Espreguiçadeira','b-sunbed','#bead95'],
 ['hfPoltrona','Poltrona','b-sof1-armchair','#ab8976'],['hfAparador','Aparador de sala','b-tv-stand-1','#997858'],
 ['hfCriado','Mesa de cabeceira','b-bedside-table-1','#b38e65'],['hfFrigo','Refrigerador','a-mdrn1-fridge','#adb7b7'],
 ['hfPia','Módulo de cozinha com pia','e-ks1-s1-ground-sink-a-b','#b8a286']
];
export function collectionMaterials(){
 const out={};
 function add(id,name,family,color,measure,size,shape='caixa',extra={}){
  const [w,h,d]=size;out[id]={id,name,family,color,measure,unit:measure.replace(/[VY]/g,''),w,h,d,shape,...extra};
 }
 for(const [id,name,slug,color,measure] of finishes)add(id,name,'Superfícies · Ilusão Digital',color,measure,measure==='m²'?[1200,30,600]:[1200,2400,120],'caixa',{texture:textureNames.indexOf(slug),origin:slug});
 for(const [id,name,slug,color] of furniture)add(id,name,'Mobiliário · Ilusão Digital',color,'un',hf.items[slug].mm,slug,{origin:slug+'.glb'});
 for(const [id,name,shape,color] of [
 ['anel','Anel pré-moldado','anel','#c7c6bc'],['disco','Plataforma circular','cilindro','#c9c6bd'],['tamb','Tambor arquitetônico','cilindro','#c8c7bd'],
 ['arco','Arcada moldada','arco','#d3c2a7'],['cupo','Casco com óculo','cupula','#c8bc9e'],['bulbo','Cúpula bulbosa','bulbo','#e7dfd0'],
 ['funil','Corpo circular alargado','funil','#dfded5'],['vela','Concha nervurada','vela','#e4dfd0'],['frontao','Frontão triangular','frontao','#c7b9a1'],
 ['modulo','Módulo arquitetônico','caixa','#c3c6c2'],['barraCircular','Coluna circular montada','cilindro','#cfcac0'],['grama','Placa de gramado','caixa','#7b9e6b'],['agua','Superfície de água cenográfica','caixa','#80b9bd']])
  add(id,name,'Componentes de maquete',color,'un',[1500,600,1500],shape);
 return out;
}
export function importedMeshes(){
 const out={};
 for(const [name,data] of Object.entries(hf.items)){
  const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
  const v=new Int16Array(bytes(data.v)),ids=new Uint16Array(bytes(data.i)),tri=[];
  const tones={Frame:1,Legs:2,Seat:3,'Bed Cloth':4,Matress:4,Pillows:3,Sink:4,Tap:5,Rubber:6,'Counter Top':1};
  let slot=0,slotEnd=data.slots[0][0];
  for(let i=0;i<ids.length;i+=3){
   if(i>=slotEnd){slot++;slotEnd+=data.slots[slot][0]}
   const tone=tones[data.slots[slot][1]]??0;
   const points=[0,1,2].map(j=>[0,1,2].map(k=>v[3*ids[i+j]+k]/65534));
   const [a,b,c]=points,u=b.map((n,k)=>n-a[k]),q=c.map((n,k)=>n-a[k]);
   const n=[u[1]*q[2]-u[2]*q[1],u[2]*q[0]-u[0]*q[2],u[0]*q[1]-u[1]*q[0]],len=Math.hypot(...n);
   if(len)for(const pt of points)tri.push(...pt,...n.map(x=>x/len),-1-tone,.5);
  }
  out[name]=tri;
 }
 return out;
}

