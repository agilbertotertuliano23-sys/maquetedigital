// Ladrilhos periódicos autorais. O shader amostra em coordenadas locais, em metros.
export const surfaces=[
 ['acMadeira','Madeira de carvalho','#bc976f','m²'],
 ['acPedra','Pedra natural acetinada','#c2bda9','m²'],
 ['acReboco','Reboco mineral','#e6decd','m²V'],
 ['acTecido','Tecido de linho','#cec1a8','m²']
];
export function texels(){
 const size=64,out=new Uint8Array(size*size*surfaces.length);
 let seed=91;
 for(let k=0;k<surfaces.length;k++)for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const x=i*2*Math.PI/size,y=j*2*Math.PI/size,grain=seed/4294967296-.5;
  const value=[
   156+8*Math.sin(8*y+.36*Math.sin(x)+.11*Math.sin(3*x))+4*Math.cos(21*y+.24*Math.sin(2*x))+9*grain,
   157+8*Math.sin(2*x+Math.cos(3*y)) + 11*Math.exp(-9*Math.abs(Math.sin(x+2*y+.7*Math.cos(y))))+22*grain,
   155+12*grain+3*Math.cos(x)*Math.sin(2*y),
   156+15*Math.cos(24*x)+11*Math.cos(24*y)+10*grain
  ][k];
  out[(k*size+j)*size+i]=Math.round(value);
 }
 return out;
}
