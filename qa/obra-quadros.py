"""Quadros-chave do Edifício do terraço por fase da obra, na mesma câmera, para servir de referência no Flow.

    python qa/obra-quadros.py            → saida/flow/referencias/fase-*.png (1280×720)

Usa a malha, os shaders e as texturas da Oficina (via qa/obra-render.py), sem navegador.
"""
import importlib.util
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('obra_render', ROOT / 'qa' / 'obra-render.py')
R = importlib.util.module_from_spec(spec)
spec.loader.exec_module(R)  # monta o contexto OpenGL e lê os dados da Oficina

W, H = 1280, 720
AZ, EL, ZOOM = .65, .55, .94  # mesma câmera do vídeo obra-montagem.mp4, sem a oscilação
FASES = [  # (nome do arquivo, valor de build)
    ('fase-1-fundacoes', 0.75),
    ('fase-2-ossatura', 1.75),
    ('fase-3-pisos', 2.75),
    ('fase-4-fechamentos', 3.75),
    ('fase-5-cobertura', 4.75),
    ('fase-6-pronto', 6.1),
]


def camera(bounds, az, el, zoom, aspect, min_size=3):
    """Cópia de camera() de obra-live/cena.mjs."""
    l, r, b, t, f, k = bounds
    w, h, d = r - l, t - b, k - f
    c, s, ce, se = math.cos(az), math.sin(az), math.cos(el), math.sin(el)
    size = max((w * abs(c) + d * abs(s)) / aspect, (w * abs(s) + d * abs(c)) * abs(se) + h * abs(ce), min_size) * 1.21 / zoom
    return dict(rightV=[c, 0, -s], upV=[-s * se, ce, -c * se], forwardV=[s * ce, se, c * ce],
                target=[(l + r) / 2, (b + t) / 2, (f + k) / 2], scaleV=[2 / (size * aspect), 2 / size])


def main():
    scene = R.data['scenes'][0]
    out = ROOT / 'saida' / 'flow' / 'referencias'
    out.mkdir(parents=True, exist_ok=True)
    groups = R.objects(scene)
    fbo = R.ctx.simple_framebuffer((W, H))
    cam = camera(scene['bounds'], AZ, EL, ZOOM, W / H)
    for nome, build in FASES:
        R.draw(fbo, groups, dict(build=build, **cam)).save(out / f'{nome}.png')
        print(out / f'{nome}.png')


# Vistas do prédio pronto, sem os vizinhos, para a projeção multi-vista (python qa/obra-quadros.py --vistas).
# az/el em radianos: 4 lados a 90° um do outro e o topo. A mesma tabela está em obra-live/flow.mjs.
VISTAS = [
    ('vista-1', .65, .42), ('vista-2', .65 + math.pi / 2, .42),
    ('vista-3', .65 + math.pi, .42), ('vista-4', .65 + 3 * math.pi / 2, .42),
    ('vista-topo', .65, 1.45),
]
VISTA_ZOOM = 1.0


def vistas():
    scene = R.data['scenes'][0]
    out = ROOT / 'saida' / 'flow' / 'referencias'
    out.mkdir(parents=True, exist_ok=True)
    groups = R.objects(scene)
    fbo = R.ctx.simple_framebuffer((W, H))
    for nome, az, el in VISTAS:
        cam = camera(scene['bounds'], az, el, VISTA_ZOOM, W / H)
        R.draw(fbo, groups, dict(build=6.1, environment=0., **cam)).save(out / f'{nome}.png')
        print(out / f'{nome}.png')


if __name__ == '__main__':
    import sys
    vistas() if '--vistas' in sys.argv else main()
