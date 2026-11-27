import {meshes,stride} from './cena.mjs';

const fmt=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:3});
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const palette=['#dad5ca','#959faa','#eae5d9','#bcc9c9','#d4d9dc','#cdb699'];
const edges=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
function hull(points){
 const a=points.map(v=>[v[0],v[2]]).sort((p,q)=>p[0]-q[0]||p[1]-q[1]);
 const side=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
 function half(list){const h=[];for(const v of list){while(h.length>1&&side(h.at(-2),h.at(-1),v)<=1e-11)h.pop();h.push(v)}h.pop();return h}
 return [...half(a),...half(a.reverse())];
}
const cross=(a,b,y)=>{const t=(y-a[1])/(b[1]-a[1]);return [a[0]+(b[0]-a[0])*t,y,a[2]+(b[2]-a[2])*t]};
const fixed=x=>Math.round(x*10)/10;
export function drawingLevels(parts,bounds){
 const max=bounds[3],min=bounds[2],surfaces=parts.filter(p=>p.stage===2&&Math.abs(p.rx)<1&&Math.abs(p.rz)<1&&p.h<1100&&p.w*p.d>2000000);
 const zs=[...new Set(surfaces.map(p=>Math.round(p.y+p.h/2)))].sort((a,b)=>a-b);
 const levels=[];for(const z of zs)if(!levels.length||z-levels.at(-1)>1750)levels.push(z);
 if(!levels.length||levels[0]>1500)levels.unshift(0);
 return {levels,min:Math.floor(min*1000),max:Math.ceil(max*1000)+1};
}
export function floorPlan(project,parts,data,cutMm){
 const [xmin,xmax,,ymax,zmin,zmax]=data.bounds,ceiling=cutMm===null?ymax+1:cutMm/1000;
 const W=xmax-xmin,D=zmax-zmin,scale=Math.min(835/Math.max(.1,W),455/Math.max(.1,D));
 const xx=x=>fixed(500+(x-(xmax+xmin)/2)*scale),zz=z=>fixed(310+(z-(zmax+zmin)/2)*scale);
 const pt=(x,z)=>xx(x)+','+zz(z);
 const path=points=>points.length>=3?'M'+points.map(([x,z])=>pt(x,z)).join('L')+'Z':'';
 const figures=[],cuts=[];
 for(const batch of data.batches){
  const instances=batch.instances,verts=meshes[batch.shape];
  for(let off=0;off<instances.length;off+=stride){
   const index=batch.partIndices[off/stride];if(index<0)continue;
   const part=parts[index],a=instances.slice(off,off+12);
   const ey=(Math.abs(a[4])+Math.abs(a[7])+Math.abs(a[10]))/2,min=a[1]-ey,max=a[1]+ey;
   if(min>ceiling)continue;
   const slices=ceiling<max&&ceiling>min;
   const tx=(x,y,z)=>[0,1,2].map(i=>a[i]+x*a[i+3]+y*a[i+6]+z*a[i+9]);
   let fill='',ink='',simple=false;
   if(batch.shape==='caixa'){
    simple=true;
    const corners=Array.from({length:8},(_,i)=>tx((i&1)-.5,((i>>1)&1)-.5,((i>>2)&1)-.5));
    const projected=corners.filter(p=>p[1]<=ceiling),intersections=[];
    if(slices)for(const [i,j] of edges){
     const v=corners[i],w=corners[j];if((v[1]<=ceiling)!==(w[1]<=ceiling))intersections.push(cross(v,w,ceiling));
    }
    fill=path(hull(projected.concat(intersections)));
    if(intersections.length>2)ink=path(hull(intersections));
   }else{
    const faces=[],segments=[];
    for(let i=0;i<verts.length;i+=24){
     const pts=[0,8,16].map(k=>tx(verts[i+k],verts[i+k+1],verts[i+k+2]));
     const poly=[],line=[];
     for(let j=0;j<3;j++){
      const v=pts[j],w=pts[(j+1)%3];
      if(v[1]<=ceiling)poly.push(v);
      if((v[1]<=ceiling)!==(w[1]<=ceiling)){const hit=cross(v,w,ceiling);poly.push(hit);line.push(hit)}
     }
     if(line.length===2)segments.push('M'+pt(line[0][0],line[0][2])+'L'+pt(line[1][0],line[1][2]));
     if(poly.length>=3){
      const [v,w,u]=pts,orient=(w[0]-v[0])*(u[2]-v[2])-(w[2]-v[2])*(u[0]-v[0]);
      if(orient>1e-10)faces.push(path(poly.map(v=>[v[0],v[2]])));
     }
    }
    fill=faces.join('');ink=segments.join('');
   }
   if(fill)figures.push({y:Math.min(ceiling,max),path:'<path d="'+fill+'" fill="'+palette[part.stage]+'" stroke="'+(simple?'#839193':'none')+'" stroke-width=".58"/>'});
   if(ink)cuts.push('<path d="'+ink+'" fill="'+(simple&&part.stage<4?'#52646b':'none')+'" stroke="#344a51" stroke-width="1.25"/>');
  }
 }
 figures.sort((a,b)=>a.y-b.y);
 const x0=xx(xmin),x1=xx(xmax),z0=zz(zmin),z1=zz(zmax),dy=Math.max(49,z0-21),dx=Math.min(952,x1+24);
 const unit=10**Math.floor(Math.log10(Math.max(.01,105/scale))),bar=[1,2,5,10].map(n=>n*unit).filter(n=>n*scale<=113).at(-1)??unit;
 const label=cutMm===null?'Implantação e coberturas':'Corte a '+fmt(cutMm)+' mm';
 const dimension='<g fill="none" stroke="#788b8f" stroke-width=".85"><path d="M'+x0+' '+dy+'H'+x1+' M'+x0+' '+(dy-4)+'v12 M'+x1+' '+(dy-4)+'v12 M'+dx+' '+z0+'V'+z1+' M'+(dx-4)+' '+z0+'h10 M'+(dx-4)+' '+z1+'h10"/></g><g fill="#3c555a" font-size="12"><text x="500" y="'+(dy-6)+'" text-anchor="middle">'+fmt(W)+' m</text><text transform="translate('+(dx+15)+' 310) rotate(-90)" text-anchor="middle">'+fmt(D)+' m</text></g>';
 const grid=Array.from({length:28},(_,i)=>'M39 '+(39+i*20)+'h922').join('');
 const content=figures.map(f=>f.path).join('')+cuts.join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+escape(project.name+' · '+label)+'" viewBox="0 0 1000 620" font-family="Arial,sans-serif"><title>'+escape(project.name+' · '+label)+'</title><rect width="1000" height="620" fill="#faf9f3"/><rect x="18" y="18" width="964" height="584" fill="none" stroke="#d4d9d1"/><path d="'+grid+'" fill="none" stroke="#c2cbc1" stroke-width="1" stroke-dasharray="1 19"/>'+dimension+content+'<g fill="#344e55"><text x="40" y="567" font-size="15" font-weight="bold">'+escape(project.name)+'</text><text x="40" y="587" font-size="12">'+label+'</text><path d="M789 565v5h'+fixed(bar*scale)+'v-5" stroke="#344e55" fill="none"/><text x="789" y="587" font-size="12">'+fmt(bar)+' m</text></g></svg>';
}

