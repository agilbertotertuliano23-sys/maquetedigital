"""Compacta a topologia dos GLBs e os albedos locais para a página autônoma."""
import base64
import json
from pathlib import Path
import struct
import numpy as np
from PIL import Image
root=Path(__file__).resolve().parents[1]
source=root.parents[1]/'WEB-Maquete3D-IlusaoDigital'
furniture=['b-sof1-sofa','b-chair-4','b-double-bed-1','b-single-bed-2','b-coffee-table-3','b-bath1-cabinet-sink','m-gs1-table','b-sunbed','b-sof1-armchair']
furniture+=['b-tv-stand-1','b-bedside-table-1','a-mdrn1-fridge','e-ks1-s1-ground-sink-a-b']
surfaces=['aged-small-bricks','cedar-red','american-cherry','clean-marble','concrete-wall','granite-crema','brushed-aluminium','herringbone-pavement','ipe','flat-stone-wall']
enc=lambda a:base64.b64encode(a.tobytes()).decode()
items={}
for name in furniture:
    blob=(source/'assets/mobilia-hf2'/f'{name}.glb').read_bytes()
    length=struct.unpack_from('<I',blob,12)[0]
    desc=json.loads(blob[20:20+length]);data=blob[28+length:]
    def array(i):
        a=desc['accessors'][i];v=desc['bufferViews'][a['bufferView']]
        dims={'SCALAR':1,'VEC3':3}[a['type']]
        typ={5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']]
        return np.ndarray((a['count'],dims),typ,buffer=data,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',np.dtype(typ).itemsize*dims),np.dtype(typ).itemsize))
    points=[];indices=[];slots=[];offset=0
    for node in desc['nodes']:
        if 'mesh' not in node:continue
        assert not any(k in node for k in ('matrix','translation','scale','rotation'))
        for prim in desc['meshes'][node['mesh']]['primitives']:
            vs=array(prim['attributes']['POSITION']);ids=array(prim['indices']).ravel()
            points.append(vs);indices.append(ids.astype('int32')+offset);offset+=len(vs)
            slots.append([len(ids),desc['materials'][prim['material']]['name'].removeprefix('slot:')])
    verts=np.vstack(points);low=verts.min(0);size=np.ptp(verts,axis=0)
    assert offset<65536 and min(size)>0
    quant=np.rint(((verts-low)/size-.5)*65534).astype('<i2')
    items[name]={'v':enc(quant),'i':enc(np.concatenate(indices).astype('<u2')),'slots':slots,'mm':np.rint(size*1000).astype(int).tolist()}
layers=[]
for slug in surfaces:
    src=source/'residencias-hf2/hf2-biblioteca-completa/materiais/superficies'/slug/'albedo.webp'
    im=Image.open(src).convert('L').resize((64,64),Image.Resampling.LANCZOS)
    a=np.asarray(im,dtype='float32');layers.append(np.clip(156+(a-a.mean())*1.2,10,250).astype('u1'))
output={'items':items,'surfaces':surfaces,'texels':enc(np.stack(layers))}
(root/'obra-live/colecao/hf2-dados.mjs').write_text('export default '+json.dumps(output,separators=(',',':')),encoding='utf8')

