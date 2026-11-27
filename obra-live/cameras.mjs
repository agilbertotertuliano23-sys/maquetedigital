// Azimute 0° olha para a fachada principal. Elevação 90° olha verticalmente para baixo.
const exterior = (id, nome, az, el, zoom=1, alvo=[0,7.8,0]) => ({id,nome,az,el,zoom,alvo});
export const cameras = [
 exterior('geral','Vista geral',35,28,.84),
 exterior('frente','Fachada frontal reta',0,0,1.15),
 exterior('direita','Fachada lateral direita',90,0,1.15),
 exterior('fundos','Fachada posterior reta',180,0,1.15),
 exterior('esquerda','Fachada lateral esquerda',270,0,1.15),
 exterior('frente-direita','Frente e lateral direita',45,22),
 exterior('fundos-direita','Fundos e lateral direita',135,22),
 exterior('fundos-esquerda','Fundos e lateral esquerda',225,22),
 exterior('frente-esquerda','Frente e lateral esquerda',315,22),
 exterior('aerea','Vista aérea oblíqua',38,62),
 exterior('topo','Cobertura vista de cima',0,90,1.16,[0,13,0]),
 exterior('fachada-proxima','Detalhe da fachada',24,7,3.3,[6,6.5,15]),
 exterior('pergolado','Detalhe do pergolado',-32,31,2.65,[-14,15.5,0]),
 exterior('atrio','Átrio da cobertura',51,66,3,[3.5,14,0])
];
export const ambientes=[
 {id:'pavimento-aberto',nome:'Pavimento aberto em perspectiva',descricao:'Vista ilustrativa com o teto retirado, adaptada ao pavimento de escritórios.'},
 {id:'escritorio',nome:'Escritório à altura dos olhos',descricao:'Vista ilustrativa a partir da circulação entre as mesas.'},
 {id:'terraco',nome:'Terraço à altura dos olhos',descricao:'Vista ilustrativa ao longo do deck, sob o pergolado.'}
];
export const movimentos=[
 ['0–4 s','A câmera se aproxima das torres a partir da vista aérea do litoral.'],
 ['4–7 s','As fachadas das torres ocupam o enquadramento.'],
 ['7–9 s','A unidade aparece aberta por cima, em perspectiva oblíqua.'],
 ['9–15 s','A câmera desce da planta aberta para a sala e enquadra a cozinha.'],
 ['15–19 s','A apresentação alterna vistas próximas do interior e do terraço.'],
 ['19–32 s','A câmera retorna à implantação geral e se aproxima de pontos do entorno.']
];
