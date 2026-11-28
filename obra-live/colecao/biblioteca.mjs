import hf from './hf2-dados.mjs';
import {loftMaterials} from './loft.mjs';
import {addFurniture} from './moveis.mjs';
import {surfaces,texels} from './superficies.mjs';
export const textureNames=hf.surfaces.concat(surfaces.map(s=>s[0]));
export const textureBytes=new Uint8Array(textureNames.length*4096);
textureBytes.set(Uint8Array.from(atob(hf.texels),c=>c.charCodeAt(0)));
textureBytes.set(texels(),hf.surfaces.length*4096);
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
 ['hfPedra','Vedação em pedra estratificada','flat-stone-wall','#9c8972','m²V'],
 ['hfEstuque','Estuque branco arquitetônico','stucco','#f0ece3','m²V'],
 ['hfNogueira','Painel ripado de nogueira','black-walnut-striped','#785f4b','m²V'],
 ['hfCarvalho','Assoalho de freijó claro','european-ash','#d8c2a3','m²'],
 ['hfPorcelanato','Porcelanato acetinado','concrete-pavement','#dfdcd5','m²'],
 ['hfTerrazzo','Mosaico granilite cinza','terrazzo-gray','#c4c6c7','m²'],
 ['hfTapete','Tapete de trama macia','fluffy-carpet','#d6cec2','m²'],
 ['hfMosaicoAgua','Pastilha cerâmica de piscina','mosaic-monochromatic','#4da3ad','m²'],
 ['hfArdosia','Pedra ardósia escura','slate-raw','#484e54','m²']
];
const furniture=[
 ['hfSofa','Sofá estofado','b-sof1-sofa','#c5a795'],
 ['hfSofaMod','Módulo de sofá em L','b-ms1-sofa-b','#cbb5a2'],
 ['hfPoltrona','Poltrona','b-sof1-armchair','#ab8976'],
 ['hfPoltronaExt','Poltrona de varanda','m-gs1-armchair','#bfa07a'],
 ['hfEspreg','Espreguiçadeira','b-sunbed','#bead95'],
 ['hfCentro','Mesa de centro','b-coffee-table-3','#aa845f'],
 ['hfCentroCirc','Mesa de centro circular','m-gs1-small-circular-table','#b48d67'],
 ['hfMesaVidro','Mesa de centro com vidro','coffee-table-glass','#9d7c5d'],
 ['hfApoio','Mesa lateral de apoio','m-gsb-small-table','#bc986e'],
 ['hfAparador','Aparador de sala','b-tv-stand-1','#997858'],
 ['hfRackTV','Rack com televisor','b-tv-rack','#8c6d4e'],
 ['hfMesa','Mesa de jantar','m-gs1-table','#af8a66'],
 ['hfEscrivaninha','Escrivaninha de estudo','m-gws1-table','#a6815c'],
 ['hfCadeira','Cadeira de jantar','b-chair-4','#977654'],
 ['hfBanqueta','Banqueta alta de ilha','b-chair-8','#a37f5b'],
 ['hfCasal','Cama de casal','b-double-bed-1','#c7b9a7'],
 ['hfSolteiro','Cama de solteiro','b-single-bed-2','#c6ad97'],
 ['hfCriado','Mesa de cabeceira','b-bedside-table-1','#b38e65'],
 ['hfArmario','Guarda-roupa alto','m-drs-cabinet-door-c','#a8835e'],
 ['hfEstante','Estante com vitrine','m-drs-cabinet-a','#9e7955'],
 ['hfPia','Módulo de cozinha com pia','e-ks1-s1-ground-sink-a-b','#b8a286'],
 ['hfCubaInox','Cuba de inox com misturador','b-sink-inset-1','#c3c9cc'],
 ['hfCooktop','Cooktop de indução','a-mdrn1-induction-stovetop','#2b2d30'],
 ['hfFrigo','Refrigerador','a-mdrn1-fridge','#adb7b7'],
 ['hfLavadora','Lavadora frontal','a-mdrn1-washing-machine','#e5e7e6'],
 ['hfCuba','Gabinete com cuba','b-bath1-cabinet-sink','#ac9983'],
 ['hfVaso','Bacia sanitária acoplada','b-toilet-3','#f0eee9'],
 ['hfBox','Box de banho envidraçado','b-shower-box-a','#bfd4db'],
 ['hfBanheira','Banheira de imersão','a-bathtub-a','#f3f1ec'],
 ['hfLareira','Lareira contemporânea','b-fs1-fireplace-10','#35373a'],
 ['hfArandela','Arandela arquitetônica','wall-lamp','#d9c39a'],
 ['hfPlanta','Costela-de-adão em vaso','b-monstera-a','#5a8350'],
 ['hfSamambaia','Samambaia de floreira','s-fern-a','#638d56'],
 ['hfPalmeira','Palmeira ornamental em vaso','palm-small-l','#547d49'],
 ['hfEspada','Espada-de-são-jorge em vaso','sansevieria','#608754']
];
export function collectionMaterials(){
 const out=loftMaterials();
 function add(id,name,family,color,measure,size,shape='caixa',extra={}){
  const [w,h,d]=size;out[id]={id,name,family,color,measure,unit:measure.replace(/[VY]/g,''),w,h,d,shape,...extra};
 }
 for(const [id,name,slug,color,measure] of finishes)add(id,name,'Superfícies · Ilusão Digital',color,measure,measure==='m²'?[1200,30,600]:[1200,2400,120],'caixa',{texture:textureNames.indexOf(slug),origin:slug});
 for(const [id,name,slug,color] of furniture)add(id,name,'Mobiliário · Ilusão Digital',color,'un',hf.items[slug].mm,slug,{origin:slug+'.glb'});
 addFurniture(add);
 for(const [id,name,color,measure] of surfaces)add(id,name,'Acabamentos da Oficina',color,measure,[1000,30,600],'caixa',{texture:textureNames.indexOf(id)});
 add('cortina','Cortina de linho em trilho','Acabamentos têxteis','#ddd5c6','m²V',[1250,2400,92],'cortina');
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
 const tones={
  Frame:1,Drawer:1,Doors:1,Front:1,_Main:1,
  Legs:2,'Base A':2,'Details A':2,
  Seat:3,Pillows:3,
  'Bed Cloth':4,Matress:4,Sink:11,Interior:11,
  Tap:5,Armature:5,Metal:5,Details:5,
  Rubber:6,'Details B':6,
  'Counter Top':7,Vaso:7,
  'fol:monstera':8,'fol:fern':8,'fol:palms-atlas':8,'fol:sansevieria':8,
  'mat:glass':9,
  'mat:emission':10,'Lamp Shade':10,'Details G':10
 };
 for(const [name,data] of Object.entries(hf.items)){
  const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
  const v=new Int16Array(bytes(data.v)),ids=new Uint16Array(bytes(data.i)),tri=[];
  let slot=0,slotEnd=data.slots[0][0];
  for(let i=0;i<ids.length;i+=3){
   while(i>=slotEnd&&slot+1<data.slots.length){slot++;slotEnd+=data.slots[slot][0]}
   const slotName=data.slots[slot][1],tone=tones[slotName]??0;
   const points=[0,1,2].map(j=>[0,1,2].map(k=>v[3*ids[i+j]+k]/65534));
   const [a,b,c]=points,u=b.map((n,k)=>n-a[k]),q=c.map((n,k)=>n-a[k]);
   const n=[u[1]*q[2]-u[2]*q[1],u[2]*q[0]-u[0]*q[2],u[0]*q[1]-u[1]*q[0]],len=Math.hypot(...n);
   if(len){
    for(const pt of points)tri.push(...pt,...n.map(x=>x/len),-1-tone,.5);
    if(slotName.startsWith('fol:'))for(const pt of [c,b,a])tri.push(...pt,...n.map(x=>-x/len),-1-tone,.5);
   }
  }
  out[name]=tri;
 }
 return out;
}
