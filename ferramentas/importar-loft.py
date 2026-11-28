"""python ferramentas/importar-loft.py arquivo.zip caminho/para/blender.exe"""
import base64
import io
import json
from pathlib import Path
import struct
import subprocess
import sys
import tempfile
import zipfile


def extract_scene(folder):
    import bpy
    from mathutils import Vector

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.wm.fbx_import(filepath=str(folder / 'loft.fbx'))
    objects = sorted((o for o in bpy.context.scene.objects if o.type == 'MESH'), key=lambda o: o.name)
    def axes(v):
        return Vector((v.x, v.z, -v.y))
    def bounds(points):
        return [Vector([fn(p[k] for p in points) for k in range(3)]) for fn in (min, max)]
    low, high = bounds([axes(o.matrix_world @ Vector(v)) for o in objects for v in o.bound_box])
    origin = (low + high) / 2
    origin.y = low.y
    swatches = []
    def surface(mat):
        bsdf = next((n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None) if mat else None
        color = bsdf.inputs['Base Color'] if bsdf else None
        image = color.links[0].from_node.image if color and color.is_linked else None
        if image:
            entry = image.name
            file = folder / entry
            if not file.exists():
                file.write_bytes(image.packed_file.data)
        else:
            linear = color.default_value if color else (.78, .75, .69)
            entry = [round(255 * (12.92*c if c <= .00313 else 1.055*c**(1/2.4)-.055)) for c in linear[:3]]
        if entry not in swatches:
            swatches.append(entry)
        return swatches.index(entry)

    pieces = []
    encode = lambda b: base64.b64encode(b).decode()
    for obj in objects:
        mesh = obj.data
        mesh.calc_loop_triangles()
        verts = [axes(obj.matrix_world @ v.co) - origin for v in mesh.vertices]
        lo, hi = bounds(verts)
        center = (lo + hi) / 2
        span = [max(.001, h-l) for l,h in zip(lo,hi)]
        points = [tuple(round((p[k]-center[k])/span[k]*32766) for k in range(3)) for p in verts]
        transform = obj.matrix_world.to_3x3().inverted_safe().transposed()
        slots = [surface(s.material) for s in obj.material_slots] or [surface(None)]
        uv = mesh.uv_layers.active
        packed, indices, lookup = bytearray(), bytearray(), {}
        for tri in mesh.loop_triangles:
            corners = tri.loops if obj.matrix_world.to_3x3().determinant() >= 0 else reversed(tri.loops)
            for loop in corners:
                normal = axes(transform @ mesh.corner_normals[loop].vector)
                normal = Vector([normal[k]*span[k] for k in range(3)]).normalized()
                tex = uv.data[loop].uv if uv else (0,0)
                record = struct.pack('<9h', *points[mesh.loops[loop].vertex_index],
                                     *(round(n*32767) for n in normal),
                                     *(round(t*256) for t in tex), slots[tri.material_index])
                if record not in lookup:
                    lookup[record] = len(lookup)
                    packed.extend(record)
                indices.extend(struct.pack('<H', lookup[record]))
        pieces.append(dict(name=obj.name,center=[round(c*1000) for c in center],
                           size=[max(1,round(n*1000)) for n in span],v=encode(packed),i=encode(indices),
                           material=obj.material_slots[0].name if obj.material_slots else ''))
    data = dict(size=[round(n*1000) for n in high-low],pieces=pieces,swatches=swatches)
    (folder/'scene.json').write_text(json.dumps(data), encoding='utf8')


def convert(archive, blender):
    from PIL import Image
    with tempfile.TemporaryDirectory() as temp:
        folder = Path(temp)
        with zipfile.ZipFile(archive) as z:
            fbx, = [n for n in z.namelist() if n.startswith('source/') and n.lower().endswith('.fbx')]
            (folder/'loft.fbx').write_bytes(z.read(fbx))
        subprocess.run([blender, '-b', '-t', '2', '--factory-startup', '--python-exit-code', '1',
                        '--python', __file__, '--', temp], check=True)
        data = json.loads((folder/'scene.json').read_text(encoding='utf8'))
        swatches = data.pop('swatches')
        tile = 512
        cols = 4
        rows = (len(swatches)+cols-1)//cols
        atlas = Image.new('RGBA',(cols*tile, rows*tile))
        for i,s in enumerate(swatches):
            patch = Image.open(folder/s).convert('RGBA') if isinstance(s,str) else Image.new('RGBA',(1,1),tuple(s))
            atlas.paste(patch.resize((tile,tile),Image.Resampling.LANCZOS),(i%cols*tile,i//cols*tile))
        stream = io.BytesIO()
        atlas.save(stream,'WEBP',quality=89,method=4)
        data.update(grid=[cols,rows],atlas='data:image/webp;base64,'+base64.b64encode(stream.getvalue()).decode())
        out = Path(__file__).resolve().parents[1]/'obra-live/colecao/loft-dados.json'
        out.write_text(json.dumps(data,separators=(',',':')),encoding='utf8')


if __name__=='__main__':
    if '--' in sys.argv:
        extract_scene(Path(sys.argv[-1]))
    else:
        convert(*sys.argv[1:])
