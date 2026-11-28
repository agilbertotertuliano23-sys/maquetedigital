export const varanda={
 id:'varanda-ceramica',name:'Varanda de tijolos',category:'Materiais de construção',level:'Alvenaria e telhado colonial',
 original:'Estudo autoral de varanda',source:'Oficina de maquetes',w:5200,d:3400,n:1,h:3200,
 note:'Varanda com entrada aberta, painéis vazados de tijolo maciço e cobertura de uma água. Os canais recolhem a água e as capas recobrem o encontro entre os canais.',
 stages:['Lastro de concreto','Pórticos de madeira','Fiadas de tijolos','Caibros','Ripamento','Telhas de capa e canal'],
 tabs:['Lastro','Pórticos','Tijolos','Caibros','Ripas','Telhas']
};
const argila=['#ab593e','#be704e','#c4805d','#b6674c','#ac644b','#be7755'];
const barro=['#b66846','#c17b56','#ae6348','#c7835e','#bc7052'];
export function buildVaranda({add,bar}){
 add('lastro',0,'Plataforma da varanda',0,-150,0,5200,150,3400,{color:'#b9ad9c'});
 const roof=z=>2520+.30*z;
 for(const z of [-1230,1230]){
  for(const x of [-2270,0,2270]){
   bar('linhaMadeira',1,'Pilar 6 × 12 cm',[x,0,z],[x,roof(z)-120,z],120,60);
   for(const dir of [-1,1]){
    if(Math.abs(x+dir*400)>2270)continue;
    bar('linhaMadeira',1,'Mão-francesa',[x,roof(z)-505,z],[x+dir*385,roof(z)-120,z],120,60);
   }
  }
  add('linhaMadeira',1,'Frechal longitudinal',0,roof(z)-120,z,4890,120,60);
 }
 // Módulos vazados em amarração alternada, com argamassa apenas nas áreas de contato.
 function screen(cx,cz,side,course,count){
  const pitch=250,shift=course%2?pitch/2:0,base=-count*pitch/2+pitch/2;
  const coord=t=>[cx+(side?0:t),cz+(side?t:0)];
  for(let j=0;j<count-(course%2);j++){
   const pos=base+shift+j*pitch,[x,z]=coord(pos),y=course*65;
   const rot={ry:side?90:0};
   const pads=course===0?[0]:[-62.5,62.5].filter(offset=>{
    const last=base+(course%2?0:pitch/2);
    return pos+offset>=last-100&&pos+offset<=last+(count-1-((course-1)%2))*pitch+100;
   });
   for(const pad of pads){
    const [px,pz]=coord(pos+pad);
    add('massa14',2,'Junta horizontal',px,y,pz,course===0?196:71,10,86,rot);
   }
   add('tijolo',2,'Tijolo maciço · fiada '+(course+1),x,y+10,z,200,55,95,
    {...rot,color:argila[(j*7+course*13+Math.abs(cx))%argila.length]});
  }
 }
 for(let i=0;i<30;i++){
  for(const x of [-1135,1135])screen(x,-1230,false,i,9);
  if(i<17)screen(-2270,0,true,i,9);
  if(i<10)screen(2270,0,true,i,9);
 }
 for(let col=0;col<=16;col++){
  const x=(col-8)*312;
  bar('caibro50',3,'Caibro no sentido da queda',[x,roof(-1650)+25,-1650],[x,roof(1650)+25,1650],50,25);
 }
 const tilt=-Math.atan(.30)*180/Math.PI;
 for(let row=0;row<10;row++){
  const z=-1510+row*333;
  add('ripa10',4,'Ripa de apoio '+(row+1),0,roof(z)+51,z,5160,10,50,{rx:tilt});
 }
 // Fileiras do beiral baixo para o alto. Uma capa protege a junta de dois canais.
 for(let row=0;row<10;row++)for(let cover=0;cover<2;cover++)for(let col=0;col<26-cover;col++){
  const x=(col-12.5+cover*.5)*202,z=-1550+row*333;
  add('colonial',5,cover?'Capa cerâmica':'Canal cerâmico',x,roof(z)+62+cover*54+(row%2)*2,z,cover?158:200,62,440,
   {shape:cover?'capaCer':'canalCer',rx:tilt,color:barro[(col*7+row*3+cover)%barro.length]});
 }
}
