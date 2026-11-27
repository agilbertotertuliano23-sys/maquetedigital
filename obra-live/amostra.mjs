import {sceneData} from './cena.mjs';
export function sampleScene(m,icon=false){
 const scale=icon?3200/Math.max(m.w,m.h,m.d):1;
 const dim=k=>Math.max(icon?100:1,Math.round(m[k]*scale));
 const w=dim('w'),h=dim('h'),d=dim('d');
 const p={mat:m.id,w,h,d,x:0,y:h/2,z:0,rx:0,ry:0,rz:0,stage:5,label:m.name};
 return sceneData({id:'amostra',w,d,n:1,h},[p],'',false);
}

