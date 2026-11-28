import data from './loft-dados.json' with {type:'json'};

const [w,h,d]=data.size;
export const loftProject={id:'mini-office',name:'Loft 18 · Mini Office',original:'Free Loft 18 Mini Office',source:'FBX fornecido',category:'Interiores',level:'Escritório com mezanino',w,d,h,n:1,note:'O escritório conserva os dois níveis, os postos de trabalho e as áreas de estar do FBX. As dimensões representam o modelo digital.'};
export const loftAtlas=data.atlas, loftGrid=data.grid;

const types={
 glass:['Vidro do mezanino','#a8bdc4'],base:['Base do loft','#c7c3bb'],floor:['Piso e circulação','#c2b9aa'],wall:['Parede e esquadria','#d8d3ca'],
 roof:['Coroamento do loft','#d4d0c8'],cabinet:['Marcenaria do escritório','#bb9c7f'],
 seat:['Assento do escritório','#978b80'],rug:['Tapete do escritório','#c1bcb0'],plant:['Paisagismo interno','#67835f']
};
function typeOf(p){
 if(p.name==='Plane')return ['base',0];
 if(p.material==='Material.004')return ['glass',3];
 if(p.name==='Cube')return ['floor',2];
 if(p.name==='Plane.017')return ['roof',4];
 if(p.material==='растительность'||p.material==='3об')return ['plant',5];
 if(p.material==='Material.006')return ['rug',5];
 if(p.name.startsWith('node_'))return ['seat',5];
 if(p.name.startsWith('Plane')&&p.size[1]>1400)return ['wall',3];
 return ['cabinet',5];
}
export function loftMaterials(){
 return Object.fromEntries(Object.entries(types).map(([key,[name,color]])=>{
  const id='loft-'+key;
  const p=data.pieces.find(p=>typeOf(p)[0]===key),[w,h,d]=p.size;
  return [id,{id,name,color,w,h,d,shape:'loft/'+p.name,unit:'un',measure:'un',family:'Loft 18 · Componentes importados'}];
 }));
}
export function buildLoft(b){
 for(const piece of data.pieces){
  const [type,stage]=typeOf(piece),[x,y,z]=piece.center,[w,h,d]=piece.size;
  b.add('loft-'+type,stage,types[type][0]+' · '+piece.name,x,y-h/2,z,w,h,d,{shape:'loft/'+piece.name});
 }
}
function decode(piece){
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
 const v=new Int16Array(bytes(piece.v)),indices=new Uint16Array(bytes(piece.i)),out=[];
 for(const index of indices){
  const i=index*9;
  out.push(v[i]/32766,v[i+1]/32766,v[i+2]/32766,v[i+3]/32767,v[i+4]/32767,v[i+5]/32767,
   (v[i+8]+1)*256+128+v[i+6]/256,v[i+7]/256);
 }
 return out;
}
export function registerPackedMesh(meshes,name,piece){
 let vertices;
 Object.defineProperty(meshes,name,{enumerable:true,get:()=>vertices??=decode(piece)});
}
export function registerLoftMeshes(meshes){
 for(const piece of data.pieces)registerPackedMesh(meshes,'loft/'+piece.name,piece);
}
