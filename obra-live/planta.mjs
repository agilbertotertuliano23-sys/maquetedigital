import {meshes,stride} from './cena.mjs';

const fmt=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:3});
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const palette=['#d7d2c6','#8e9ca6','#e7e1d3','#b6c6c8','#cfd6d9','#c8ae8d'];
const strokes=['#8c8679','#5d6d76','#938d7f','#698186','#7d888c','#83694b'];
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
 const W=xmax-xmin,D=zmax-zmin,scale=Math.min(815/Math.max(.1,W),430/Math.max(.1,D));
 const xx=x=>fixed(495+(x-(xmax+xmin)/2)*scale),zz=z=>fixed(288+(z-(zmax+zmin)/2)*scale);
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
   const tx=(x,y,z)=>{
    const profile=part.profile;
    if(profile?.[2]===1)z+=x*(profile[0]*(.5-z)+profile[1]*(.5+z));
    if(profile?.[2]===2)x+=z*(profile[0]*(.5-x)+profile[1]*(.5+x));
    return [0,1,2].map(i=>a[i]+x*a[i+3]+y*a[i+6]+z*a[i+9]);
   };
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
   if(fill)figures.push({y:Math.min(ceiling,max),path:'<path d="'+fill+'" fill="'+palette[part.stage]+'" stroke="'+(simple?strokes[part.stage]:'none')+'" stroke-width=".55"/>'});
   if(ink)cuts.push('<path d="'+ink+'" fill="'+(simple&&part.stage<4?'url(#cutHatch)':'none')+'" stroke="#233b34" stroke-width="1.35"/>');
  }
 }
 figures.sort((a,b)=>a.y-b.y);
 const x0=xx(xmin),x1=xx(xmax),z0=zz(zmin),z1=zz(zmax),dy=Math.max(46,z0-22),dx=Math.min(940,x1+24);
 const unit=10**Math.floor(Math.log10(Math.max(.01,105/scale))),bar=[1,2,5,10].map(n=>n*unit).filter(n=>n*scale<=120).at(-1)??unit,barPx=fixed(bar*scale),halfBar=fixed(barPx/2);
 const label=cutMm===null?'PLANTA DE COBERTURA E IMPLANTAÇÃO':'CORTE HORIZONTAL A '+fmt(cutMm)+' mm';
 const defs=`<defs>
  <pattern id="minorGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#e5e8df" stroke-width=".65"/></pattern>
  <pattern id="majorGrid" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="url(#minorGrid)"/><path d="M100 0H0V100" fill="none" stroke="#d3d9ce" stroke-width=".95"/></pattern>
  <pattern id="cutHatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#3a524b"/><line x1="0" y1="0" x2="0" y2="6" stroke="#c5d4ce" stroke-width="1.4"/></pattern>
 </defs>`;
 const dimension=`<g fill="none" stroke="#4d685f" stroke-width=".9">
  <path d="M${x0} ${z0-4}V${dy-6} M${x1} ${z0-4}V${dy-6}" stroke-dasharray="2 2" stroke-opacity=".55"/>
  <path d="M${x0} ${dy}H${x1} M${x0-4} ${dy+4}L${x0+4} ${dy-4} M${x1-4} ${dy+4}L${x1+4} ${dy-4}"/>
  <path d="M${x1+4} ${z0}H${dx+6} M${x1+4} ${z1}H${dx+6}" stroke-dasharray="2 2" stroke-opacity=".55"/>
  <path d="M${dx} ${z0}V${z1} M${dx-4} ${z0+4}L${dx+4} ${z0-4} M${dx-4} ${z1+4}L${dx+4} ${z1-4}"/>
 </g>
 <g font-size="11" font-weight="600" fill="#1e3c33">
  <rect x="${fixed((x0+x1)/2-34)}" y="${dy-18}" width="68" height="15" rx="4" fill="#faf9f3" stroke="#b9c6be" stroke-width=".7"/>
  <text x="${fixed((x0+x1)/2)}" y="${dy-7}" text-anchor="middle">${fmt(W)} m</text>
  <g transform="translate(${dx+14} ${fixed((z0+z1)/2)}) rotate(-90)">
   <rect x="-34" y="-11" width="68" height="15" rx="4" fill="#faf9f3" stroke="#b9c6be" stroke-width=".7"/>
   <text x="0" y="0" text-anchor="middle">${fmt(D)} m</text>
  </g>
 </g>`;
 const compass=`<g transform="translate(938 56)">
  <circle r="20" fill="#faf9f3" stroke="#aebcb3" stroke-width="1"/>
  <circle r="16" fill="none" stroke="#d0d8d1" stroke-width=".7" stroke-dasharray="2 2"/>
  <polygon points="0,-14 4,4 0,1 -4,4" fill="#a64b2a"/>
  <polygon points="0,14 4,-2 0,1 -4,-2" fill="#8fa39a"/>
  <text y="-23" text-anchor="middle" font-size="9.5" font-weight="700" fill="#233f36" letter-spacing=".08em">NORTE</text>
 </g>`;
 const titleBlock=`<g transform="translate(18 544)">
  <rect width="964" height="58" fill="#f2f3ec" stroke="#c3ccc2" stroke-width="1"/>
  <line x1="390" y1="0" x2="390" y2="58" stroke="#c3ccc2"/>
  <line x1="650" y1="0" x2="650" y2="58" stroke="#c3ccc2"/>
  <line x1="795" y1="0" x2="795" y2="58" stroke="#c3ccc2"/>
  <text x="16" y="20" font-size="9" font-weight="700" fill="#596e64" letter-spacing=".1em">PROJETO ARQUITETÔNICO · OFICINA STRACTO</text>
  <text x="16" y="42" font-size="16" font-weight="700" fill="#17332a">${escape(project.name)}</text>
  <text x="406" y="20" font-size="9" font-weight="700" fill="#596e64" letter-spacing=".1em">PLANO DE REPRESENTAÇÃO</text>
  <text x="406" y="41" font-size="12" font-weight="600" fill="#214036">${label}</text>
  <text x="666" y="20" font-size="9" font-weight="700" fill="#596e64" letter-spacing=".1em">IMPLANTAÇÃO / PEÇAS</text>
  <text x="666" y="41" font-size="11.5" font-weight="600" fill="#214036">${fmt(W)} × ${fmt(D)} m · ${parts.length.toLocaleString('pt-BR')} pç</text>
  <text x="811" y="19" font-size="9" font-weight="700" fill="#596e64" letter-spacing=".1em">ESCALA GRÁFICA</text>
  <g transform="translate(811 27)">
   <rect x="0" y="0" width="${halfBar}" height="6" fill="#1e3c33" stroke="#1e3c33" stroke-width=".8"/>
   <rect x="${halfBar}" y="0" width="${halfBar}" height="6" fill="#faf9f3" stroke="#1e3c33" stroke-width=".8"/>
   <text x="0" y="19" font-size="9.5" font-weight="600" fill="#214036">0</text>
   <text x="${barPx}" y="19" text-anchor="end" font-size="9.5" font-weight="600" fill="#214036">${fmt(bar)} m</text>
  </g>
 </g>`;
 const content=figures.map(f=>f.path).join('')+cuts.join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+escape(project.name+' · '+label)+'" viewBox="0 0 1000 620" font-family="Inter,Arial,sans-serif"><title>'+escape(project.name+' · '+label)+'</title>'+defs+'<rect width="1000" height="620" fill="#faf9f3"/><rect x="18" y="18" width="964" height="526" fill="url(#majorGrid)" stroke="#c3ccc2" stroke-width="1"/>'+dimension+content+compass+titleBlock+'</svg>';
}
