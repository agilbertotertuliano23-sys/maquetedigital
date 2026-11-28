"""Compacta a topologia dos GLBs e os albedos locais da biblioteca Ilusão Digital (HF2) para a página autônoma."""
import base64
import json
import math
from pathlib import Path
import struct
import numpy as np
from PIL import Image

root = Path(__file__).resolve().parents[1]
source = root.parent / 'WEB-Maquete3D-IlusaoDigital'

# Modelos de assets/mobilia-hf2 (28) + modelos extras de residencias-hf2 (6) + variante b-tv-rack com TV (35 total)
mobilia_names = [
    'b-sof1-sofa', 'b-ms1-sofa-b', 'b-sof1-armchair', 'm-gs1-armchair', 'b-sunbed',
    'b-coffee-table-3', 'm-gs1-small-circular-table', 'm-gsb-small-table', 'b-tv-stand-1',
    'm-gs1-table', 'm-gws1-table', 'b-chair-4', 'b-chair-8',
    'b-double-bed-1', 'b-single-bed-2', 'b-bedside-table-1', 'm-drs-cabinet-door-c', 'm-drs-cabinet-a',
    'e-ks1-s1-ground-sink-a-b', 'b-sink-inset-1', 'a-mdrn1-induction-stovetop', 'a-mdrn1-fridge', 'a-mdrn1-washing-machine',
    'b-bath1-cabinet-sink', 'b-toilet-3', 'b-shower-box-a', 'b-monstera-a', 's-fern-a',
]
extra_paths = {
    'a-bathtub-a': source / 'residencias-hf2/hf2-biblioteca-completa/modelos-3d/ambientes-mobilia/a-bathtub-a.glb',
    'b-fs1-fireplace-10': source / 'residencias-hf2/hf2-biblioteca-completa/modelos-3d/ambientes-mobilia/b-fs1-fireplace-10.glb',
    'palm-small-l': source / 'residencias-hf2/assets/models-hf2/palm-small-l.glb',
    'sansevieria': source / 'residencias-hf2/assets/models-hf2/sansevieria.glb',
    'coffee-table-glass': source / 'residencias-hf2/assets/models-hf2/coffee-table-glass.glb',
    'wall-lamp': source / 'residencias-hf2/assets/models-hf2/wall-lamp.glb',
}
potted_plants = {'b-monstera-a', 'palm-small-l', 'sansevieria'}

surfaces = [
    'aged-small-bricks', 'cedar-red', 'american-cherry', 'clean-marble', 'concrete-wall',
    'granite-crema', 'brushed-aluminium', 'herringbone-pavement', 'ipe', 'flat-stone-wall',
    'stucco', 'black-walnut-striped', 'european-ash', 'concrete-pavement', 'terrazzo-gray',
    'fluffy-carpet', 'mosaic-monochromatic', 'slate-raw',
]

enc = lambda a: base64.b64encode(a.tobytes()).decode()


def make_pot_mesh(cx, cz, y0, pot_h, r_top, r_bot, segs=12):
    """Gera vaso tronco-cônico fechado para plantas ornamentais (como em casasMobilia3d.js)."""
    pts = []
    ids = []
    for i in range(segs):
        a0 = 2 * math.pi * i / segs
        a1 = 2 * math.pi * (i + 1) / segs
        p00 = [cx + r_bot * math.cos(a0), y0, cz + r_bot * math.sin(a0)]
        p10 = [cx + r_bot * math.cos(a1), y0, cz + r_bot * math.sin(a1)]
        p11 = [cx + r_top * math.cos(a1), y0 + pot_h, cz + r_top * math.sin(a1)]
        p01 = [cx + r_top * math.cos(a0), y0 + pot_h, cz + r_top * math.sin(a0)]
        top_c = [cx, y0 + pot_h * 0.92, cz]
        base = len(pts)
        pts.extend([p00, p10, p11, p01, top_c])
        ids.extend([base, base + 1, base + 2, base, base + 2, base + 3, base + 3, base + 2, base + 4])
    return np.asarray(pts, dtype='<f4'), np.asarray(ids, dtype='int32')


def make_box_mesh(x0, x1, y0, y1, z0, z1):
    """Gera caixa 3D simples (usada para a tela fina da TV sobre o rack)."""
    pts = np.asarray([
        [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
        [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1],
    ], dtype='<f4')
    ids = np.asarray([
        0, 2, 1, 0, 3, 2,
        4, 5, 6, 4, 6, 7,
        0, 4, 7, 0, 7, 3,
        1, 2, 6, 1, 6, 5,
        3, 7, 6, 3, 6, 2,
        0, 1, 5, 0, 5, 4,
    ], dtype='int32')
    return pts, ids


def normalize_slot(name, raw_slot):
    s = raw_slot.removeprefix('slot:')
    if name == 'b-toilet-3' and s in ('Frame', 'Seat'):
        return 'Sink'
    if name == 'b-shower-box-a' and s == 'Frame':
        return 'Metal'
    if name in ('a-bathtub-a', 'a-mdrn1-washing-machine') and s == 'Base':
        return 'Sink'
    if name in ('a-mdrn1-fridge', 'b-sink-inset-1') and s == 'Base':
        return 'Metal'
    if name in ('a-mdrn1-induction-stovetop', 'b-fs1-fireplace-10') and s == 'Base':
        return 'Rubber'
    return s


def load_glb_entry(name, path, with_tv=False):
    blob = path.read_bytes()
    length = struct.unpack_from('<I', blob, 12)[0]
    desc = json.loads(blob[20:20 + length])
    data = blob[28 + length:]

    def array(i):
        a = desc['accessors'][i]
        v = desc['bufferViews'][a['bufferView']]
        dims = {'SCALAR': 1, 'VEC3': 3}[a['type']]
        typ = {5126: '<f4', 5123: '<u2', 5125: '<u4'}[a['componentType']]
        return np.ndarray(
            (a['count'], dims), typ, buffer=data,
            offset=v.get('byteOffset', 0) + a.get('byteOffset', 0),
            strides=(v.get('byteStride', np.dtype(typ).itemsize * dims), np.dtype(typ).itemsize),
        )

    points, indices, slots = [], [], []
    offset = 0
    for node in desc['nodes']:
        if 'mesh' not in node:
            continue
        assert not any(k in node for k in ('matrix', 'translation', 'scale', 'rotation'))
        for prim in desc['meshes'][node['mesh']]['primitives']:
            vs = array(prim['attributes']['POSITION']).astype('<f4')
            ids = array(prim['indices']).ravel().astype('int32')
            raw_slot = desc['materials'][prim['material']]['name']
            slot = normalize_slot(name, raw_slot)
            points.append(vs)
            indices.append(ids + offset)
            offset += len(vs)
            slots.append([len(ids), slot])

    verts = np.vstack(points)
    low = verts.min(0)
    high = verts.max(0)
    size = high - low

    if name in potted_plants:
        pot_h = max(0.16, float(min(size[0], size[2])) * 0.34)
        verts[:, 1] += pot_h * 0.82
        r_top = float(min(size[0], size[2])) * 0.32
        cx, cz = float((low[0] + high[0]) * 0.5), float((low[2] + high[2]) * 0.5)
        p_vs, p_ids = make_pot_mesh(cx, cz, float(low[1]), pot_h, r_top, r_top * 0.76)
        verts = np.vstack([verts, p_vs])
        indices.append(p_ids + offset)
        offset += len(p_vs)
        slots.append([len(p_ids), 'Vaso'])
        low = verts.min(0)
        high = verts.max(0)
        size = high - low

    if with_tv:
        # Televisor de tela fina sobre o rack (como em casasMobilia3d.js)
        tv_w = float(size[0]) * 0.76
        tv_h = min(0.72, tv_w * 0.56)
        cx = float((low[0] + high[0]) * 0.5)
        y0 = float(high[1]) + 0.05
        z_back = float(low[2]) + float(size[2]) * 0.18
        # Suporte central + painel da tela
        s_vs, s_ids = make_box_mesh(cx - 0.12, cx + 0.12, float(high[1]), y0 + 0.04, z_back - 0.04, z_back + 0.04)
        t_vs, t_ids = make_box_mesh(cx - tv_w * 0.5, cx + tv_w * 0.5, y0, y0 + tv_h, z_back - 0.02, z_back + 0.02)
        verts = np.vstack([verts, s_vs, t_vs])
        indices.append(s_ids + offset)
        offset += len(s_vs)
        slots.append([len(s_ids), 'Metal'])
        indices.append(t_ids + offset)
        offset += len(t_vs)
        slots.append([len(t_ids), 'Rubber'])
        low = verts.min(0)
        high = verts.max(0)
        size = high - low

    assert min(size) > 0
    quant = np.rint(((verts - low) / size - 0.5) * 65534).astype('<i2')
    all_ids = np.concatenate(indices).astype('int32')
    # Desduplica vértices quantizados idênticos para reduzir o arquivo final em ~70%
    uniq_v, inv = np.unique(quant, axis=0, return_inverse=True)
    dedup_ids = inv[all_ids].astype('<u2')
    assert len(uniq_v) < 65536
    return {
        'v': enc(uniq_v),
        'i': enc(dedup_ids),
        'slots': slots,
        'mm': np.rint(size * 1000).astype(int).tolist(),
    }


items = {}
for name in mobilia_names:
    items[name] = load_glb_entry(name, source / 'assets/mobilia-hf2' / f'{name}.glb')
for name, path in extra_paths.items():
    items[name] = load_glb_entry(name, path)
items['b-tv-rack'] = load_glb_entry('b-tv-stand-1', source / 'assets/mobilia-hf2/b-tv-stand-1.glb', with_tv=True)

layers = []
for slug in surfaces:
    src = source / 'residencias-hf2/hf2-biblioteca-completa/materiais/superficies' / slug / 'albedo.webp'
    im = Image.open(src).convert('L').resize((64, 64), Image.Resampling.LANCZOS)
    a = np.asarray(im, dtype='float32')
    layers.append(np.clip(156 + (a - a.mean()) * 1.2, 10, 250).astype('u1'))

output = {'items': items, 'surfaces': surfaces, 'texels': enc(np.stack(layers))}
out_file = root / 'obra-live/colecao/hf2-dados.mjs'
out_file.write_text('export default ' + json.dumps(output, separators=(',', ':')), encoding='utf8')
print(f'Gerado {out_file} ({out_file.stat().st_size / 1024:.1f} KB) com {len(items)} modelos 3D e {len(surfaces)} superfícies.')
