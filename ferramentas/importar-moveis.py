"""Compacta os glTF 1K da Poly Haven. Uso: python importar-moveis.py pasta-dos-modelos blender.exe"""
import base64
import io
import json
from pathlib import Path
import struct
import subprocess
import sys
import tempfile

# Meta de triângulos por peça e rotação para a convenção de frente em +Z da Oficina.
MODELS = {
    'sofa_02': (3500, 0), 'modern_arm_chair_01': (4500, 0),
    'modern_coffee_table_01': (2200, 90), 'dining_chair_02': (3200, 0),
    'round_wooden_table_01': (2600, 0), 'side_table_01': (1800, 0),
    'modern_wooden_cabinet': (4000, 0), 'wooden_bookshelf_worn': (3200, 0),
    'ceramic_vase_04': (1600, 0), 'metal_office_desk': (5200, 0)
}

def encoded(data):
    return base64.b64encode(data).decode()

def export_meshes(root, tmp):
    import bpy
    from mathutils import Matrix, Vector
    from math import radians
    records = {}
    tile = 0
    for slug,(budget,rotation) in MODELS.items():
        bpy.ops.wm.read_factory_settings(use_empty=True)
        src = root/slug/'model.gltf'
        desc = json.loads(src.read_bytes())
        # O importador do Blender pode sanear nomes. Identificadores por índice mantêm a relação com os mapas.
        for i,mat in enumerate(desc['materials']):
            mat['name'] = f'Oficina_{tile+i}'
        # O arquivo temporário usa buffers externos relativos ao glTF original.
        from urllib.parse import unquote
        for resource in desc['buffers']+desc['images']:
            resource['uri'] = (src.parent/unquote(resource['uri'])).as_posix()
        local = tmp/'model.gltf'
        local.write_text(json.dumps(desc))
        bpy.ops.import_scene.gltf(filepath=str(local))
        objs = [o for o in bpy.context.scene.objects if o.type=='MESH']
        total = sum(sum(len(f.vertices)-2 for f in o.data.polygons) for o in objs)
        ratio = min(1,budget/max(1,total))
        rows, ids = [], []
        spin = Matrix.Rotation(radians(rotation),3,'Y')
        def xyz(v):
            return spin @ Vector((v.x,v.z,-v.y))
        for obj in objs:
            if ratio<1 and len(obj.data.polygons)>80:
                mod=obj.modifiers.new('Malha para a maquete','DECIMATE')
                mod.ratio=ratio
            ev=obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
            mesh=ev.to_mesh()
            mesh.calc_loop_triangles()
            normals=ev.matrix_world.to_3x3().inverted_safe().transposed()
            uv=mesh.uv_layers.active.data
            for tri in mesh.loop_triangles:
                slot=int(mesh.materials[tri.material_index].name.split('_')[1])
                loops=tri.loops if ev.matrix_world.to_3x3().determinant()>0 else reversed(tri.loops)
                for li in loops:
                    v=xyz(ev.matrix_world @ mesh.vertices[mesh.loops[li].vertex_index].co)
                    n=xyz(normals @ mesh.corner_normals[li].vector).normalized()
                    rows.append((v,n,tuple(uv[li].uv),slot))
            ev.to_mesh_clear()
        lo,hi=[Vector([fn(v[k] for v,*_ in rows) for k in range(3)]) for fn in (min,max)]
        dims=hi-lo
        center=(hi+lo)/2
        lookup,verts={},bytearray()
        for pos,normal,uv,slot in rows:
            v=[round(32766*(pos[k]-center[k])/dims[k]) for k in range(3)]
            n=Vector([normal[k]*dims[k] for k in range(3)]).normalized()
            rec=struct.pack('<9h',*v,*(round(a*32767) for a in n),*(round(a*256) for a in uv),slot)
            if rec not in lookup:
                lookup[rec]=len(lookup)
                verts.extend(rec)
            ids.append(lookup[rec])
        records[slug]=dict(v=encoded(verts),i=encoded(struct.pack(f'<{len(ids)}H',*ids)),mm=[round(a*1000) for a in dims])
        tile+=len(desc['materials'])
    (tmp/'pieces.json').write_text(json.dumps(records))

def pack(root,blender):
    import numpy as np
    from PIL import Image
    with tempfile.TemporaryDirectory() as td:
        tmp=Path(td)
        subprocess.run([blender,'-b','-t','2','--factory-startup','--python-exit-code','1','--python',__file__,'--',str(root),td],check=True)
        pieces=json.loads((tmp/'pieces.json').read_bytes())
    cols=4
    colors,detail=[],[]
    for slug in MODELS:
        folder=root/slug
        doc=json.loads((folder/'model.gltf').read_bytes())
        def image_for(info,default):
            if not info:
                return Image.new('RGB',(512,512),default)
            image=doc['images'][doc['textures'][info['index']]['source']]
            return Image.open(folder/image['uri']).convert('RGB').resize((512,512),Image.Resampling.LANCZOS)
        for m in doc['materials']:
            pbr=m['pbrMetallicRoughness']
            c=image_for(pbr.get('baseColorTexture'),(255,255,255))
            norm=image_for(m.get('normalTexture'),(128,128,255))
            arm=image_for(pbr.get('metallicRoughnessTexture'),(255,190,0))
            if pbr.get('metallicRoughnessTexture'):
                idx=pbr['metallicRoughnessTexture']['index']
                path=doc['images'][doc['textures'][idx]['source']]['uri']
                if '_arm_' in path:
                    ao=np.asarray(arm.getchannel('R'),dtype='float32')/255
                    c=Image.fromarray((np.asarray(c)*(.55+.45*ao[:,:,None])).astype('uint8'))
            colors.append(c)
            detail.append(Image.merge('RGB',(norm.getchannel('R'),norm.getchannel('G'),arm.getchannel('G'))))
    rows=(len(colors)+cols-1)//cols
    def atlas(tiles,size,quality):
        canvas=Image.new('RGB',(cols*size,rows*size))
        for i,img in enumerate(tiles):
            canvas.paste(img.resize((size,size),Image.Resampling.LANCZOS),(i%cols*size,i//cols*size))
        out=io.BytesIO()
        canvas.save(out,'WEBP',quality=quality,method=5)
        return 'data:image/webp;base64,'+encoded(out.getvalue())
    data=dict(items=pieces,grid=[cols,rows],atlas=atlas(colors,512,91),detail=atlas(detail,256,92))
    dst=Path(__file__).resolve().parents[1]/'obra-live/colecao/moveis-cc0.json'
    dst.write_text(json.dumps(data,separators=(',',':')),encoding='utf8')

if __name__=='__main__':
    if '--' in sys.argv:
        export_meshes(*map(Path,sys.argv[-2:]))
    else:
        pack(Path(sys.argv[1]).resolve(),sys.argv[2])
