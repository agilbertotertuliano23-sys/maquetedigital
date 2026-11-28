import pack from './moveis-cc0.json' with {type:'json'};
import {registerPackedMesh} from './loft.mjs';

export const furnitureMaps=pack;
const catalog=[
 ['hfSofa','Sofá estofado de dois lugares','sofa_02','#a98c75'],
 ['hfPoltrona','Poltrona de couro e madeira','modern_arm_chair_01','#735d4e'],
 ['hfCentro','Mesa de centro com tampo de pedra','modern_coffee_table_01','#928877'],
 ['hfCadeira','Cadeira de jantar em madeira','dining_chair_02','#886340'],
 ['hfApoio','Mesa lateral de madeira','side_table_01','#866950'],
 ['hfCriado','Mesa de cabeceira','side_table_01','#866950'],
 ['hfAparador','Aparador com portas de madeira','modern_wooden_cabinet','#aa8d72'],
 ['hfEstante','Estante aberta de madeira','wooden_bookshelf_worn','#755944'],
 ['hfEscrivaninha','Escrivaninha metálica com gavetas','metal_office_desk','#777e7a'],
 ['acMesaRedonda','Mesa redonda de madeira','round_wooden_table_01','#ac8763'],
 ['acVaso','Vaso de cerâmica','ceramic_vase_04','#a48f76']
];
export function addFurniture(add){
 for(const [id,name,slug,color] of catalog){
  add(id,name,'Mobiliário · Acervo CC0',color,'un',pack.items[slug].mm,'acervo/'+slug,{origin:slug+'.gltf',license:'CC0-1.0'});
 }
}
export function registerFurniture(meshes){
 for(const [slug,piece] of Object.entries(pack.items))registerPackedMesh(meshes,'acervo/'+slug,piece);
}
