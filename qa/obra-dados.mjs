import {build} from '../obra-live/geometria.mjs';
import {projects} from '../obra-live/projetos.mjs';
import {sceneData,meshes,vertex,fragment,camera,sunCamera} from '../obra-live/cena.mjs';
import {tour} from '../obra-live/medicao.mjs';
import {textureBytes,textureNames} from '../obra-live/colecao/biblioteca.mjs';
import {interiorView} from '../obra-live/colecao/interiores.mjs';
const scenes=projects.slice(0,-1).map(p=>{
 const parts=build(p),focus=interiorView(parts,p);
 const interior=focus?{...camera(focus.bounds,.53,1.04,1,1.35),cut:focus.cut}:null;
 const scene=sceneData(p,parts);
 const close=p.rooms?.[0];
 const detail=close?{...camera(close[1],close[3],close[4],1,1.35),cut:close[2],roomClip:[...close[1].slice(0,2),...close[1].slice(4)]}:null;
 return {id:p.id,name:p.name,category:p.category||'',interior,detail,sun:sunCamera(scene.bounds),...scene};
});
const shots=scenes.map(s=>camera(s.bounds,.66,.56,.93,1.35));
const main=scenes[0],film=Array.from({length:2484},(_,i)=>{
 const t=i/60,{build,exploded}=tour(t);
 return {build,explode:exploded*7.7,...camera(main.bounds,.65+.10*Math.sin(t/41.4*2*Math.PI),.55+.07*exploded,.94,720/888)};
});
process.stdout.write(JSON.stringify({scenes,shots,film,meshes,vertex,fragment,texture:Buffer.from(textureBytes).toString('base64'),layers:textureNames.length}));

