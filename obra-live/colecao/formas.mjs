// Superfícies normalizadas de alta resolução, orientadas nos dois sentidos para seções e cortes.
export function specialMeshes(){
 const out={};
 function surface(name,sections,bands,point){
  const tri=[];
  function side(a,b,c,uva,uvb,uvc){
   const u=b.map((v,i)=>v-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n);
   if(len<1e-10)return;
   const pts=[a,b,c],uvs=[uva,uvb,uvc];
   for(let k=0;k<3;k++)tri.push(...pts[k],...n.map(x=>x/len),...uvs[k]);
  }
  for(let j=0;j<bands;j++)for(let i=0;i<sections;i++){
   const u0=i/sections,u1=(i+1)/sections,v0=j/bands,v1=(j+1)/bands;
   const a=point(u0,j),b=point(u1,j),c=point(u1,j+1),d=point(u0,j+1);
   side(a,b,c,[u0,v0],[u1,v0],[u1,v1]);side(a,c,d,[u0,v0],[u1,v1],[u0,v1]);
   side(c,b,a,[u1,v1],[u1,v0],[u0,v0]);side(d,c,a,[u0,v1],[u1,v1],[u0,v0]);
  }
  out[name]=tri;
 }
 function lathe(name,rings,segs=48){
  surface(name,segs,rings.length-1,(u,j)=>[.5*rings[j][1]*Math.cos(u*Math.PI*2),rings[j][0]-.5,.5*rings[j][1]*Math.sin(u*Math.PI*2)]);
 }
 lathe('anel',[[0,.86],[0,1],[1,1],[1,.86],[0,.86]],52);
 lathe('funil',[[0,.33],[.06,.39],[.16,.49],[.45,.78],[.70,1],[.82,.99],[.91,.92],[1,.84],[1,.01]],52);
 lathe('bulbo',[[0,.74],[.08,.85],[.18,.95],[.35,1],[.48,.95],[.62,.78],[.78,.51],[.90,.26],[.96,.10],[1,.015]],48);
 lathe('cupula',Array.from({length:22},(_,i)=>{const a=i/21*1.39;return [Math.sin(a),Math.cos(a)]}),52);
 // Perfil em meia-cana com faces interna, externa e bordas de topo.
 for(const [name,sign] of [['capaCer',1],['canalCer',-1]]){
  surface(name,20,4,(u,j)=>{
   const a=u*Math.PI,z=(j===1||j===2)?.5:-.5,outer=j<2||j===4;
   const r=outer?1:.86,taper=z>0?.88:1;
   return [.5*r*taper*Math.cos(a),sign*(r*Math.sin(a)-.5),z];
  });
 }
 const arch=[[.5,0,-.5],[.5,0,.5],[.397,0,.5],[.397,0,-.5],[.5,0,-.5]];
 surface('arco',28,4,(u,j)=>[Math.cos(u*Math.PI)*arch[j][0],-.5+2*arch[j][0]*Math.sin(u*Math.PI),arch[j][2]]);
 surface('oculo',44,4,(u,j)=>{
  const c=Math.cos(u*2*Math.PI),s=Math.sin(u*2*Math.PI),outer=j===1||j===2;
  const r=outer?.5/Math.max(Math.abs(c),Math.abs(s)):.255;
  return [c*r,s*r,j===0||j===1||j===4?-.5:.5];
 });
 surface('vela',28,16,(u,j)=>{const v=j/16, a=(v-.5)*Math.PI;return [u-.5,-.5+Math.sin(u*Math.PI*.5)*Math.cos(a)*(.68+.32*u),.5*Math.sin(a)*Math.sin(u*1.63)]});
 const points=[[-.5,-.5],[.5,-.5],[0,.5],[-.5,-.5]];
 surface('frontao',1,3,(u,j)=>[...points[j],u-.5]);
 for(const z of [-.5,.5])for(const idx of (z>0?[0,1,2]:[2,1,0]))out.frontao.push(...points[idx],z,0,0,Math.sign(z),.5,.5);
 // Tecido plissado pendurado no trilho, com barra inferior levemente irregular.
 surface('cortina',48,2,(u,j)=>{
  const fold=Math.cos(u*16*Math.PI);
  return [u-.5,j*.5-.5+(j===0?.012*(.5+.5*fold):0),fold*(.43+.035*(2-j))];
 });
 lathe('vasoBarro',[[0,.65],[.06,.65],[.91,.99],[1,1],[1,.88],[.89,.86],[.85,.02]],28);
 surface('folhaLarga',14,6,(u,j)=>{
  const side=j/3-1,span=Math.pow(Math.max(0,Math.sin(Math.PI*u)),.76);
  return [u-.5,-.5+.71*span+.14*u-.20*Math.abs(side)*span+.04*Math.sin(6*Math.PI*u)*side*span,.5*side*span];
 });
 const signedPower=(v,p)=>Math.sign(v)*Math.pow(Math.abs(v),p);
 surface('estofado',40,14,(u,j)=>{
  const az=u*2*Math.PI,el=(j/14-.5)*Math.PI,rad=signedPower(Math.cos(el),.32);
  return [.5*rad*signedPower(Math.cos(az),.28),.5*signedPower(Math.sin(el),.32),.5*rad*signedPower(Math.sin(az),.28)];
 });
 lathe('cuba',[[0,.52],[.13,.72],[.86,1],[1,.99],[1,.87],[.67,.75],[.19,.28],[.18,.01]],32);
 return out;
}
