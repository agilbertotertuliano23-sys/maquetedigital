import {meshes,vertex,fragment,stride,camera,sunCamera} from './cena.mjs';
import {textureBytes,textureNames} from './colecao/biblioteca.mjs';
import {loftAtlas} from './colecao/loft.mjs';
import {furnitureMaps} from './colecao/moveis.mjs';
export function viewport(canvas){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:true});
 if(!gl)throw Error('Ative a aceleração gráfica ou consulte o filme da montagem.');
 const program=gl.createProgram();
 for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,'#version 300 es\n'+source);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);
 gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.R8,64,64,textureNames.length,0,gl.RED,gl.UNSIGNED_BYTE,textureBytes);
 gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 const layer=gl.getUniformLocation(program,'layer');
 gl.uniform1i(gl.getUniformLocation(program,'albedos'),0);gl.uniform1i(gl.getUniformLocation(program,'photo'),1);
 const realLoc=gl.getUniformLocation(program,'real');
 const refLoc=Object.fromEntries(['Right','Up','Forward','Target','Scale'].map(k=>[k,gl.getUniformLocation(program,'ref'+k)]));
 let photos=[],photoCam=null,materials=null,videoTex=null;
 function setPhotos(urls,cam,onReady){
  photoCam=cam;
  urls.forEach((url,i)=>{const img=new Image();img.onload=()=>{
   gl.activeTexture(gl.TEXTURE1);const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.activeTexture(gl.TEXTURE0);photos[i]=texture;onReady?.();
  };img.src=url});
 }
 // Quadro atual de um vídeo do Flow feito com a câmera da foto: projetado no lugar do prédio (Montagem no local).
 function setVideoFrame(video,cam){
  photoCam=cam;
  gl.activeTexture(gl.TEXTURE1);
  if(!videoTex){videoTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,videoTex);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
  else gl.bindTexture(gl.TEXTURE_2D,videoTex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,video);gl.activeTexture(gl.TEXTURE0);
 }
 gl.uniform1i(gl.getUniformLocation(program,'realTex'),2);
 const photoMixLoc=gl.getUniformLocation(program,'photoMix');
 // Texturas reais (saida/flow/texturas): uma camada por material, 512 px, repetidas pelo tamanho real da amostra.
 function setMaterials(urls,onReady,onError){
  const t=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY,10,gl.RGB8,512,512,urls.length);gl.activeTexture(gl.TEXTURE0);
  let n=0,failed=false;
  function fail(){if(!failed){failed=true;gl.deleteTexture(t);onError?.()}}
  urls.forEach((url,i)=>{const img=new Image();img.onerror=fail;img.onload=()=>{
   if(failed)return;
   if(img.naturalWidth!==512||img.naturalHeight!==512){fail();return}
   gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);
   gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,512,512,1,gl.RGB,gl.UNSIGNED_BYTE,img);
   if(++n===urls.length){gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);materials=t}
   gl.activeTexture(gl.TEXTURE0);onReady?.(n,urls.length)};img.src=url});
 }
 const lens=gl.getUniformLocation(program,'panoramaLens');
 const roomClip=gl.getUniformLocation(program,'roomClip');
 const locations=Object.fromEntries(['rightV','upV','forwardV','target','scaleV','build','explode','cut','environment','colors'].map(k=>[k,gl.getUniformLocation(program,k)]));
 const buf=data=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);return b};
 const solids={};
 // O atlas e as malhas do escritório só ocupam memória de vídeo quando usados.
 const neutral=gl.createTexture();
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,neutral);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([220,215,207,255]));
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.uniform1i(gl.getUniformLocation(program,'loftAtlas'),3);
 gl.uniform1i(gl.getUniformLocation(program,'sunMap'),4);
 const loadedUnits=new Set();
 for(const [name,unit] of [['furnitureAtlas',5],['furnitureDetail',6]]){
  gl.uniform1i(gl.getUniformLocation(program,name),unit);
  gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,neutral);
 }
 let lastState=null,shadowKey='';
 function loadAtlas(unit,source){
  if(loadedUnits.has(unit))return;
  loadedUnits.add(unit);const img=new Image();
  img.onload=()=>{
   gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);
   gl.activeTexture(gl.TEXTURE0);shadowKey='';if(lastState&&canvas.clientWidth)draw(lastState);
  };
  img.src=source;
 }
 const resolution=1536,sunTexture=gl.createTexture(),shadowFbo=gl.createFramebuffer();
 gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,sunTexture);
 gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,resolution,resolution);
 for(const param of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,param,gl.NEAREST);
 for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE);
 gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFbo);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,sunTexture,0);
 gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
 const canShadow=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE0);
 const sunLoc=Object.fromEntries(['hasSun','sunBias','sunRight','sunUp','sunDepth','sunTarget'].map(k=>[k,gl.getUniformLocation(program,k)]));
 function setCamera(cam){
  for(const [k,v] of Object.entries(cam))gl[v.length===2?'uniform2fv':'uniform3fv'](locations[k],v);
 }
 function paint(depthOnly){
  for(const b of batches){
   if(depthOnly&&b.glass)continue;
   if(b.texture===-3||b.texture<=-5)gl.disable(gl.CULL_FACE);else gl.enable(gl.CULL_FACE);
   gl.uniform1f(layer,b.texture);gl.depthMask(!b.glass);gl.bindVertexArray(b.vao);
   gl.drawArraysInstanced(gl.TRIANGLES,0,b.vertices,b.count);
  }
 }
 let batches=[],bounds,view;
 const attr=(loc,n,s,o,divisor)=>{gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,s*4,o*4);gl.vertexAttribDivisor(loc,divisor)};
 function load(data){
  for(const b of batches){gl.deleteVertexArray(b.vao);gl.deleteBuffer(b.inst)}
  shadowKey='';bounds=data.bounds;batches=data.batches.map(b=>{
   if(b.texture===-3||b.texture===-5)loadAtlas(3,loftAtlas);
   if(b.texture===-6){loadAtlas(5,furnitureMaps.atlas);loadAtlas(6,furnitureMaps.detail)}
   solids[b.shape]??=buf(meshes[b.shape]);
   const vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,solids[b.shape]);
   attr(0,3,8,0,0);attr(1,3,8,3,0);attr(2,2,8,6,0);
   const inst=buf(b.instances);for(let i=0;i<8;i++)attr(3+i,3,stride,i*3,1);
   return {vao,inst,glass:b.glass,texture:b.texture,count:b.instances.length/stride,vertices:meshes[b.shape].length/8};
  });gl.bindVertexArray(null);
 }
 function draw(state){
  lastState=state;
  const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2.25);
  const w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  gl.viewport(0,0,w,h);gl.clearColor(.92,.951,.964,1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  view=camera(state.focus?.bounds??bounds,state.az,state.el,state.zoom,w/h,state.minSize);
  if(state.eye){
   const focal=1/Math.tan(state.fov*Math.PI/360);
   view.target=state.eye;view.scaleV=[focal*h/w,focal];
  }
  gl.uniform1f(lens,state.eye?1:0);
  const phase=Math.min(5,Math.max(0,Math.floor(state.build)));
  const photoTex=state.real && !state.eye && !state.focus && !state.explode && state.cut>=10000 && (state.videoOn?videoTex:photos[phase]);
  gl.uniform1f(realLoc,state.real&&materials?state.real:0);gl.uniform1f(photoMixLoc,0);
  if(materials){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D_ARRAY,materials);gl.activeTexture(gl.TEXTURE0)}
  if(photoTex&&materials){
   const ref=camera(bounds,photoCam.az,photoCam.el,photoCam.zoom,photoCam.aspect);
   gl.uniform3fv(refLoc.Right,ref.rightV);gl.uniform3fv(refLoc.Up,ref.upV);gl.uniform3fv(refLoc.Forward,ref.forwardV);gl.uniform3fv(refLoc.Target,ref.target);gl.uniform2fv(refLoc.Scale,ref.scaleV);
   gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,photoTex);gl.activeTexture(gl.TEXTURE0);
   // A foto do Flow só vale perto da câmera em que foi feita: some aos poucos quando a maquete gira ou inclina.
   const v=camera(bounds,state.az,state.el,1,1),c=v.forwardV.reduce((s,x,i)=>s+x*ref.forwardV[i],0);
   gl.uniform1f(photoMixLoc,state.eye?0:Math.max(0,Math.min(1,(c-.985)/.013)));
  }
  setCamera(view);
  const area=state.focus?.clip??[0,0,0,0];gl.uniform4fv(roomClip,area);
  for(const k of ['build','explode','cut','environment','colors'])gl.uniform1f(locations[k],state[k]);
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  const shadows=canShadow&&(state.colors||state.real);
  if(shadows){
   const key=[state.build,state.cut,state.explode,state.environment,...area].join('/');
   if(key!==shadowKey){
    const sun=sunCamera(bounds,state.explode);
    setCamera(sun.cam);gl.uniform1f(lens,0);
    for(const k of ['sunRight','sunUp','sunDepth','sunTarget'])gl.uniform3fv(sunLoc[k],sun[k]);
    gl.uniform1f(sunLoc.sunBias,sun.sunBias);gl.uniform1f(sunLoc.hasSun,0);
    gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,neutral);
    gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFbo);gl.viewport(0,0,resolution,resolution);
    gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);paint(true);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);
    gl.bindTexture(gl.TEXTURE_2D,sunTexture);gl.activeTexture(gl.TEXTURE0);
    setCamera(view);gl.uniform1f(lens,state.eye?1:0);shadowKey=key;
   }
  }
  gl.uniform1f(sunLoc.hasSun,shadows?1:0);paint(false);
  gl.depthMask(true);gl.bindVertexArray(null);
 }
 function hit(clientX,clientY,y){
  const r=canvas.getBoundingClientRect(),sx=((clientX-r.left)/r.width*2-1)/view.scaleV[0],sy=(1-(clientY-r.top)/r.height*2)/view.scaleV[1];
  const a=view.target.map((v,i)=>v+sx*view.rightV[i]+sy*view.upV[i]),t=(y/1000-a[1])/view.forwardV[1];
  return [a[0]+view.forwardV[0]*t,a[2]+view.forwardV[2]*t].map(v=>Math.round(v*1000));
 }
 return {load,draw,hit,setMaterials,setPhotos,setVideoFrame};
}

