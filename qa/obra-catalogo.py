"""Catálogo de pontos de vista do Edifício do terraço, no paradigma do reel de referência
(saida/referencia-reel): geral → aproximação → retas → topo → corte isométrico → próximas.

    python qa/obra-catalogo.py   → saida/catalogo-vistas/{id}-com.png, {id}-sem.png, catalogo.json, folha-*.jpg

Usa a malha, os shaders e as texturas reais da Oficina (via qa/obra-render.py), sem navegador.
Ângulos em radianos; az 0 olha a fachada principal; el 0 é horizontal, π/2 é de cima.
Fachadas retas saem sem o entorno (os vizinhos taparam a posterior). `foco` recorta a caixa enquadrada (frações da caixa do prédio: x0,x1,y0,y1,z0,z1); `corte` esconde acima de y (m).
"""
import glob
import importlib.util
import json
import math
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('obra_render', ROOT / 'qa' / 'obra-render.py')
R = importlib.util.module_from_spec(spec)
spec.loader.exec_module(R)

W, H = 1280, 720
INTEIRO = (0, 1, 0, 1, 0, 1)
VISTAS = [
    # id, nome, grupo, az, el, zoom, foco, corte
    ('01-aerea-geral', 'Aérea do conjunto', 'geral', .65, .55, .62, INTEIRO, None),
    ('02-aerea-aproximada', 'Aproximação aérea', 'geral', .65, .50, 1.15, INTEIRO, None),
    ('03-fachada-frontal', 'Fachada frontal reta', 'reta', 0.0, .015, 1.05, INTEIRO, None),
    ('04-fachada-lateral', 'Fachada lateral reta', 'reta', math.pi / 2, .015, 1.05, INTEIRO, None),
    ('05-fachada-posterior', 'Fachada posterior reta', 'reta', math.pi, .015, 1.05, INTEIRO, None),
    ('06-planta-topo', 'Vista de cima (planta)', 'topo', .0, 1.565, 1.0, INTEIRO, None),
    ('07-isometrica', 'Isométrica', 'isometrica', math.pi / 4, .615, 1.0, INTEIRO, None),
    ('08-corte-isometrico', 'Corte isométrico (casa de boneca)', 'isometrica', .65, .80, 1.15, INTEIRO, 'meio'),
    ('09-proxima-canto', 'Próxima · canto da fachada', 'proxima', .65, .22, 1.0, (.55, 1, 0, .7, .55, 1), None),
    ('10-proxima-cobertura', 'Próxima · cobertura e pérgola', 'proxima', 2.0, .75, 1.0, (0, 1, .75, 1, 0, .45), None),
    ('11-nivel-rua', 'Nível da rua', 'proxima', .4, .03, 1.0, (.2, .8, 0, .45, .6, 1), None),
]


def camera(bounds, az, el, zoom, aspect, min_size=3):
    """Cópia de camera() de obra-live/cena.mjs."""
    l, r, b, t, f, k = bounds
    w, h, d = r - l, t - b, k - f
    c, s, ce, se = math.cos(az), math.sin(az), math.cos(el), math.sin(el)
    size = max((w * abs(c) + d * abs(s)) / aspect, (w * abs(s) + d * abs(c)) * abs(se) + h * abs(ce), min_size) * 1.21 / zoom
    return dict(rightV=[c, 0, -s], upV=[-s * se, ce, -c * se], forwardV=[s * ce, se, c * ce],
                target=[(l + r) / 2, (b + t) / 2, (f + k) / 2], scaleV=[2 / (size * aspect), 2 / size])


def recorte(bounds, foco):
    l, r, b, t, f, k = bounds
    x0, x1, y0, y1, z0, z1 = foco
    return [l + (r - l) * x0, l + (r - l) * x1, b + (t - b) * y0, b + (t - b) * y1, f + (k - f) * z0, f + (k - f) * z1]


def main():
    scene = R.data['scenes'][0]
    out = ROOT / 'saida' / 'catalogo-vistas'
    out.mkdir(parents=True, exist_ok=True)
    groups = R.objects(scene)
    fbo = R.ctx.simple_framebuffer((W, H))
    fs = sorted(glob.glob(str(ROOT / 'saida' / 'flow' / 'texturas' / '*.jpg')))
    tex = R.ctx.texture_array((512, 512, len(fs)), 3, b''.join(Image.open(f).convert('RGB').tobytes() for f in fs))
    tex.build_mipmaps(); tex.use(location=2)
    b = scene['bounds']
    catalogo = []
    for vid, nome, grupo, az, el, zoom, foco, corte in VISTAS:
        caixa = recorte(b, foco)
        cut = 13.45 if corte == 'meio' else 10000.
        cam = camera(caixa, az, el, zoom, W / H)
        for sufixo, real in (('com', 1.), ('sem', 0.)):
            R.draw(fbo, groups, dict(build=6.1, real=real, photoMix=0., cut=cut, environment=0. if grupo == 'reta' else 1., **cam), scene['sun'] if real else None).save(out / f'{vid}-{sufixo}.png')
        catalogo.append(dict(id=vid, nome=nome, grupo=grupo, az=round(az, 4), el=round(el, 4), zoom=zoom,
                             foco=list(foco), corte_m=None if cut > 9999 else round(cut, 2)))
        print(vid)
    (out / 'catalogo.json').write_text(json.dumps(catalogo, ensure_ascii=False, indent=1), encoding='utf-8')
    for sufixo in ('com', 'sem'):
        folha = Image.new('RGB', (4 * 480, 3 * 270), 'white')
        for i, v in enumerate(VISTAS):
            folha.paste(Image.open(out / f'{v[0]}-{sufixo}.png').resize((480, 270)), ((i % 4) * 480, (i // 4) * 270))
        folha.save(out / f'folha-{sufixo}.jpg', quality=82)


if __name__ == '__main__':
    main()
