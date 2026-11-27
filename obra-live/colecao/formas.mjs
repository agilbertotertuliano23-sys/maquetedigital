// Superfícies normalizadas, orientadas nos dois sentidos para seções e cortes.
export function specialMeshes(){
 const out={};
 function surface(name,sections,bands,point){
  const tri=[];
  function side(a,b,c){
   const u=b.map((v,i)=>v-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n);
   if(len<1e-10)return;
   for(const p of [a,b,c])tri.push(...p,...n.map(a=>a/len),.5,.5);
  }
  for(let j=0;j<bands;j++)for(let i=0;i<sections;i++){
   const a=point(i/sections,j),b=point((i+1)/sections,j),c=point((i+1)/sections,j+1),d=point(i/sections,j+1);
   side(a,b,c);side(a,c,d);side(c,b,a);side(d,c,a);
  }
  out[name]=tri;
 }
 function lathe(name,rings){
  surface(name,36,rings.length-1,(u,j)=>[.5*rings[j][1]*Math.cos(u*Math.PI*2),rings[j][0]-.5,.5*rings[j][1]*Math.sin(u*Math.PI*2)]);
 }
 lathe('anel',[[0,.86],[0,1],[1,1],[1,.86],[0,.86]]);
 lathe('funil',[[0,.33],[.12,.46],[.70,1],[.88,.98],[1,.84],[1,.01]]);
 lathe('bulbo',[[0,.74],[.16,.94],[.35,1],[.55,.9],[.8,.49],[.94,.16],[1,.015]]);
 lathe('cupula',Array.from({length:14},(_,i)=>{const a=i/13*1.39;return [Math.sin(a),Math.cos(a)]}));
 const arch=[[.5,0,-.5],[.5,0,.5],[.397,0,.5],[.397,0,-.5],[.5,0,-.5]];
 surface('arco',18,4,(u,j)=>[Math.cos(u*Math.PI)*arch[j][0],-.5+2*arch[j][0]*Math.sin(u*Math.PI),arch[j][2]]);
 surface('oculo',32,4,(u,j)=>{
  const c=Math.cos(u*2*Math.PI),s=Math.sin(u*2*Math.PI),outer=j===1||j===2;
  const r=outer?.5/Math.max(Math.abs(c),Math.abs(s)):.255;
  return [c*r,s*r,j===0||j===1||j===4?-.5:.5];
 });
 surface('vela',20,12,(u,j)=>{const v=j/12, a=(v-.5)*Math.PI;return [u-.5,-.5+Math.sin(u*Math.PI*.5)*Math.cos(a)*(.68+.32*u),.5*Math.sin(a)*Math.sin(u*1.63)]});
 const points=[[-.5,-.5],[.5,-.5],[0,.5],[-.5,-.5]];
 surface('frontao',1,3,(u,j)=>[...points[j],u-.5]);
 for(const z of [-.5,.5])for(const idx of (z>0?[0,1,2]:[2,1,0]))out.frontao.push(...points[idx],z,0,0,Math.sign(z),.5,.5);
 return out;
}

