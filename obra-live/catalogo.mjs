// Dimensões iniciais de estudo em mm nos eixos locais X, Y (vertical), Z.
// A base de medição também determina a memória de cálculo e os arquivos exportados.
import {collectionMaterials} from './colecao/biblioteca.mjs';
export const materials = collectionMaterials();
const families = [
 ['Terra e madeira','#965d40',[
 ['linhaMadeira','Linha de massaranduba · 6 × 12 cm','m',3000,120,60],
 ['caibro50','Caibro · 2 × 1 pol.','m',3000,50,25],
 ['ripa10','Ripa de peroba · 1 × 5 cm','m',3000,10,50]]],
 ['Cerâmica colonial','#bd714e',[['colonial','Telha colonial · capa e canal','un',200,62,440,'capaCer']]],
 ['Assentamento','#c4baa7',[['massa14','Argamassa de cimento e areia · 1:4','m³',200,10,86]]],
 ['Concreto e bases','#cbdce4',[
 ['sapata','Sapata isolada','m³',1500,550,1500],['lastro','Lastro de concreto magro','m³',1650,60,1650],['radier','Placa de fundação','m³',6000,200,4000],['pilar','Pilar de concreto','m³',420,3600,420],['viga','Viga de concreto','m³',5580,580,300],['laje','Painel de laje maciça','m³',6000,180,4000],['patamar','Patamar de escada','m³',3000,150,1400],['degrau','Degrau pré-moldado','un',1350,165,285],['meiofio','Guia de concreto','m',1000,300,150],['paver','Paver retangular','un',200,60,100],['banco','Banco pré-moldado','un',1800,440,500]]],
 ['Metais e perfis','#6f92a9',[
 ['aco','Barra maciça retangular de aço','m',4000,100,80],['montante','Montante de fachada','mY',65,3500,75],['travessa','Travessa de esquadria','m',1500,65,75],['chapa','Chapa de aço','m²',2000,5,1000],['guarda','Travessa de guarda-corpo','m',2000,55,55],['poste','Poste de guarda-corpo','mY',55,1050,55],['calha','Calha dobrada • conjunto','m',3000,150,180],['rufo','Rufo de borda • conjunto','m',3000,80,100],['gradil','Painel de gradil • conjunto','un',1600,1800,45],['portao','Portão seccional • conjunto','un',3400,3400,90]]],
 ['Madeiras e painéis','#ac9177',[
 ['pilarMad','Pilar de madeira','mY',180,3000,180],['vigaMad','Viga de madeira','m',4200,260,120],['caibro','Caibro aparelhado','m',3000,110,55],['ripa','Ripa de sombreamento','m',2400,55,45],['tabua','Prancha de piso','m²',2400,35,145],['clt','Painel de madeira maciça','m²V',2500,2800,120],['osb','Chapa OSB','m²V',1220,2440,15],['comp','Compensado','m²V',1220,2440,18],['cedro','Painel de réguas de cedro','m²V',1800,2400,32],['bambu','Vara roliça de bambu','mY',80,2500,80,'cilindro'],['tora','Tronco roliço','mY',120,2400,120,'cilindro'],['degrauMad','Degrau de madeira','un',1000,45,280]]],
 ['Vedações e divisórias','#d6cbbb',[
 ['alvenaria','Pano de alvenaria cerâmica','m²V',2400,2800,140],['tijolo','Tijolo maciço avulso','un',190,57,90],['bloco','Bloco de concreto avulso','un',390,190,140],['taipa','Painel de taipa','m³',1600,2400,350],['gesso','Placa de gesso','m²V',1200,2400,13],['parede','Divisória montada','m²V',2400,2800,100],['fibro','Placa cimentícia','m²V',1200,2400,10],['acustico','Painel acústico','m²V',1200,600,40],['porta','Porta com marco','un',900,2100,100],['veneziana','Veneziana montada','un',1200,900,65]]],
 ['Vidros e coberturas','#98bed2',[
 ['vidro','Vidro de fachada','m²V',1450,2600,12],['janela','Janela montada','un',1200,1200,80],['policarb','Painel de policarbonato vertical','m²V',1050,2400,16],['vidroT','Vidro de cobertura','m²',1600,12,1000],['telha','Painel metálico de cobertura','m²',3000,40,1000],['sanduiche','Painel termoacústico','m²',4000,60,1000],['telhaFib','Telha de fibrocimento','m²',2440,6,1100],['telhaCer','Telha cerâmica avulsa','un',400,55,240],['manta','Manta impermeável','m²',4000,4,1000],['isolante','Placa de isolamento','m²',1200,50,600],['claraboia','Claraboia modular','un',1200,180,1200]]],
 ['Pisos e acabamentos','#d1bda0',[
 ['porcel','Porcelanato','m²',600,10,600],['pedra','Placa de pedra','m²',600,30,400],['vinil','Régua vinílica','m²',1200,4,180],['pisoElev','Painel de piso elevado','un',600,35,600],['contrapiso','Contrapiso','m³',3000,50,3000],['deck','Módulo de deck','m²',1800,40,900],['forro','Forro mineral','m²',625,15,625],['rodape','Rodapé','m',2400,100,15],['brita','Camada de brita','m³',2000,100,1500],['areia','Camada de areia','m³',2000,50,1500]]],
 ['Instalações e equipamentos','#729da4',[
 ['tubo','Tubo de água • diâmetro externo','mY',32,3000,32,'cilindro'],['esgoto','Tubo de esgoto • diâmetro externo','mY',110,3000,110,'cilindro'],['eletro','Eletroduto • diâmetro externo','mY',25,3000,25,'cilindro'],['duto','Trecho de duto de ar','m',3000,350,550],['grelha','Grelha de retorno','un',600,30,300],['luminaria','Luminária linear','un',1200,65,80],['hvac','Condensadora • conjunto','un',1400,1050,850],['reserv','Reservatório • conjunto','un',1400,1600,1400,'cilindro'],['solar','Módulo fotovoltaico','un',2000,40,1100],['pia','Bancada com cuba','un',1500,900,600],['vaso','Bacia sanitária • conjunto','un',400,420,690]]],
 ['Mobiliário e paisagismo','#819f92',[
 ['canteiro','Floreira montada','un',2000,500,900],['solo','Substrato vegetal','m³',1800,300,700],['arvore','Árvore com torrão','un',1300,2200,1300,'copa'],['mesa','Mesa montada','un',1600,740,750],['assento','Assento modular','un',550,440,520],['estante','Estante montada','un',1000,2050,400],['balcao','Balcão montado','un',1900,920,650],['armario','Armário montado','un',900,1900,500],['expositor','Painel expositivo','un',1200,2000,100],['bancada','Bancada de oficina','un',2400,900,1000],['tambor','Tambor para massa térmica','un',585,880,585,'cilindro']]]
];
for(const [family,color,items] of families) for(const [id,name,measure,w,h,d,shape='caixa'] of items){
 materials[id]={id,name,family,color,measure,w,h,d,shape,unit:measure.replace(/[YV]/g,'')};
}
export const phases=['Fundações','Ossatura','Pisos e circulação','Fechamentos','Cobertura','Equipamentos'];
export const basis={'m³':'X × Y × Z','m²':'X × Z','m²V':'X × Y','m':'comprimento X','mY':'comprimento Y','un':'contagem'};
export function quantity(p){
 const {w,h,d}=p;
 switch(materials[p.mat].measure){
 case 'm³':return w*h*d/1e9;
 case 'm²':return w*d/1e6;
 case 'm²V':return w*h/1e6;
 case 'm':return w/1000;
 case 'mY':return h/1000;
 default:return 1;
 }
}

