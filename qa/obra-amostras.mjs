import {materials} from '../obra-live/catalogo.mjs';
import {sampleScene} from '../obra-live/amostra.mjs';
import {camera,meshes,vertex,fragment} from '../obra-live/cena.mjs';
import {textureNames,textureBytes} from '../obra-live/colecao/biblioteca.mjs';
const scenes=Object.values(materials).map(m=>({id:m.id,...sampleScene(m,true)}));
const shots=scenes.map(s=>camera(s.bounds,.62,.53,1,1));
process.stdout.write(JSON.stringify({scenes,shots,meshes,vertex,fragment,texture:Buffer.from(textureBytes).toString('base64'),layers:textureNames.length}));

