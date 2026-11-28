// As dimensões descrevem as interpretações construídas nesta oficina.
import {collection} from './colecao/referencias.mjs';
import {loftProject} from './colecao/loft.mjs';
import {ambientes} from './colecao/ambientes.mjs';
import {varanda} from './colecao/varanda.mjs';
const entries=[
 ['atlas','Edifício do terraço','Gravação de referência','',45720,30480,4,3900,'Pórticos regulares, fachada modulada, caixa de escada lateral e terraço com pérgola. A leitura aproximada de 150 pés orienta o comprimento. As demais cotas e materiais são adotados.'],
 ['biblioteca','Biblioteca de Newbern','Newbern Library','newbern-library',12800,7200,1,3500,'O antigo banco de tijolos recebeu uma biblioteca e um jardim de leitura. O estudo reúne a casca de alvenaria, estantes e um deck lateral.'],
 ['bombeiros','Quartel de Newbern','Newbern Firehouse','newbern-fire-station',21000,12000,1,6100,'Três viaturas compartilham um galpão com treliças, fechamento translúcido e proteção de madeira. A maquete abre os três vãos frontais.'],
 ['prefeitura','Prefeitura de Newbern','Newbern Town Hall','newbern-town-hall',21600,7400,1,3400,'Paredes de cipreste e beirais profundos definem o salão cívico. A montagem destaca as camadas horizontais e os apoios da cobertura.'],
 ['escoteiros','Sede dos escoteiros','Lions Park Scout Hut','lions-park-scout-hut',15600,8500,1,3900,'Pórticos de madeira recebem peças de pequeno diâmetro. A fachada lateral da maquete é composta de toras individuais.'],
 ['sombra','Pérgolas do Lions Park','Lions Park Shade Pavilions','lions-park-shade',15600,7200,1,3200,'A sombra se distribui ao longo da trilha e deixa o céu visível. O estudo divide a cobertura vazada em três ilhas intercaladas.'],
 ['torre','Torre de observação','Perry Lakes Park Birding Tower','perry-lakes-park-birding-tower',6500,6500,8,3810,'A torre reaproveitada alcança 100 pés. O estudo adota 30.480 mm até o mirante e representa contraventamento e lances alternados.'],
 ['ponte','Passarela coberta','Perry Lakes Park Covered Bridge','perry-lakes-park-covered-bridge',24000,3600,1,3800,'Três trechos triangulados formam a travessia original. Na maquete o tabuleiro passa entre duas treliças e sob a cobertura metálica.'],
 ['mercado','Mercado de Thomaston','Thomaston Farmer’s Market','thomaston-farmers-market',21600,11200,1,3800,'A cobertura borboleta deixa livres os acessos para veículos. O modelo conserva o vale central e distribui bancas pelos apoios.'],
 ['deposito','Armazém da fazenda','Rural Studio Farm Storehouse','rural-studio-farm-storehouse',8000,6500,1,3100,'O armazém separa produtos secos, lavagem e conservação a frio. O estudo distribui essas funções em recintos sob a mesma cobertura.'],
 ['estufa','Estufa solar','Rural Studio Farm 2011','rural-studio-farm-2011',18600,10000,1,3400,'Uma face inclinada capta luz e os tambores acumulam calor. O estudo combina uma água envidraçada, bancada de cultivo e fileira de tambores.'],
 ['abrigo','Abrigo de animais','Hale County Animal Shelter','hale-county-animal-shelter',22400,12600,1,2900,'A cobertura lamelar de madeira vence o vão do abrigo. O estudo facetado cruza diagonais sobre duas fileiras de baias.'],
 ['capela','Capela de vidro','Glass Chapel','glass-chapel',13200,6800,1,3200,'A cobertura original reutiliza vidros de automóveis sobre taipa. O estudo simplifica o vidro em placas planas numa água da cobertura.'],
 ['anfiteatro','Anfiteatro Bodark','Bodark Amphitheater','bodark-amphitheater',18400,14400,1,2300,'O teatro ao ar livre recebe encontros e formaturas. A interpretação organiza fileiras escalonadas em leque diante de um palco baixo.'],
 ['museu','Museu Safe House','Safe House Black History Museum','safe-house-black-history-museum',15000,14000,1,3000,'O museu liga duas casas estreitas por uma recepção. O estudo conserva os dois telhados independentes e a conexão envidraçada.'],
 ['oficina','Pavilhão de fabricação','Rural Studio Fabrication Pavilion','rural-studio-fabrication-pavillion',20000,13600,1,5000,'Um grande plano de trabalho coberto recebeu proteções contra o tempo. O estudo inclui telas laterais, armazenamento e bancadas de montagem.'],
 ['compacta','Casa 18 × 18','18×18 House','18x18-house',5486,5486,2,2850,'A implantação publicada mede 18 pés de lado, equivalentes a 5.486,4 mm. A maquete arredonda para 5.486 mm e sobrepõe dois pavimentos.'],
 ['banhos','Torres de banho','Thinnings Bathhouse','thinnings-bathhouse',16200,3600,1,4900,'Três sanitários e dois chuveiros ocupam cinco torres vazadas. O estudo individualiza as cinco cabines e sua trama externa de madeira.'],
 ['centro','Centro de Faunsdale','Faunsdale Community Center','faunsdale-community-center',17400,8000,1,4000,'Três paredes antigas envolvem a nova intervenção. O estudo diferencia a alvenaria perimetral, o salão livre e o pano de vidro dos fundos.'],
 ['loft','Casa com mezanino','20K Loft Home','20k-loft-home',10600,5400,1,5000,'O dormitório se instala sobre cozinha e banheiro, deixando a sala com pé-direito duplo. A maquete mantém o piso superior parcial.'],
 ['festival','Pavilhão de Moundville','Moundville Archaeological Park Community Pavilion','moundville-archaeological-park-community-pavilion',18000,12000,1,3800,'O abrigo reúne telhado de duas águas e forro borboleta. A vista explodida revela os dois planos com inclinações opostas.']
];
export const projects=entries.map(([id,name,original,slug,w,d,n,h,note])=>({id,name,original,w,d,n,h,note,url:slug?'https://ruralstudio.org/project/'+slug+'/':null}));
projects.push(...collection,loftProject,...ambientes,varanda);
projects.push({id:'livre',name:'Terreno livre',original:'Projeto autoral',w:16000,d:12000,n:1,h:3000,note:'Escolha um material, defina a seção e coloque a primeira peça pelas coordenadas ou sobre a planta.'});

