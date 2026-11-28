"""Câmera (az, el, zoom) de cada quadro da gravação da maquete, para o vídeo real seguir o mouse.

    python qa/obra-poses.py   → saida/flow/videos/maquete-real-poses.json

A gravação (saida/referencia-movimento/gravacao-170235.mp4) é a maquete sem materiais sendo girada; o vídeo real
(Higgsfield Genjutsu) repete esse movimento quadro a quadro. Renderiza a maquete numa grade de câmeras com o shader
da página (via qa/obra-render.py), compara cada quadro da gravação com a grade (imagem cinza reduzida, correlação
normalizada) e suaviza a sequência. A página usa o JSON para mostrar o quadro cuja câmera está mais perto da do usuário.
"""
import importlib.util
import json
import math
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('obra_render', ROOT / 'qa' / 'obra-render.py')
R = importlib.util.module_from_spec(spec)
spec.loader.exec_module(R)

GRAVACAO = ROOT / 'saida' / 'referencia-movimento' / 'gravacao-170235.mp4'
SAIDA = ROOT / 'saida' / 'flow' / 'videos' / 'maquete-real-poses.json'
W, H = 96, 48          # comparação em baixa resolução (proporção ~2:1 da gravação)
FPS = 8                # quadros analisados por segundo
AZ = np.radians(np.arange(0, 360, 7.5))
EL = np.array([.02, .12, .24, .36, .48, .60, .72, .86, 1.0, 1.15, 1.3, 1.45, 1.56])
ZOOM = np.array([.55, .68, .82, 1.0, 1.2, 1.45, 1.75, 2.1, 2.6, 3.2])


def camera(bounds, az, el, zoom, aspect, min_size=3):
    """Cópia de camera() de obra-live/cena.mjs."""
    l, r, b, t, f, k = bounds
    w, h, d = r - l, t - b, k - f
    c, s, ce, se = math.cos(az), math.sin(az), math.cos(el), math.sin(el)
    size = max((w * abs(c) + d * abs(s)) / aspect, (w * abs(s) + d * abs(c)) * abs(se) + h * abs(ce), min_size) * 1.21 / zoom
    return dict(rightV=[c, 0, -s], upV=[-s * se, ce, -c * se], forwardV=[s * ce, se, c * ce],
                target=[(l + r) / 2, (b + t) / 2, (f + k) / 2], scaleV=[2 / (size * aspect), 2 / size])


def assinatura(img):
    g = np.asarray(img.convert('L').resize((W, H), Image.BILINEAR).filter(ImageFilter.GaussianBlur(1)), np.float32)
    g = g - g.mean()
    return (g / (np.linalg.norm(g) + 1e-6)).ravel()


def quadros_gravacao():
    info = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                    'stream=width,height', '-of', 'csv=p=0', str(GRAVACAO)], text=True).split(',')
    gw, gh = int(info[0]), int(info[1])
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(GRAVACAO), '-vf', f'fps={FPS}',
                                   '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'])
    n = len(raw) // (gw * gh * 3)
    frames = np.frombuffer(raw[:n * gw * gh * 3], np.uint8).reshape(n, gh, gw, 3)
    return gw / gh, [Image.fromarray(f) for f in frames]


def main():
    aspect, frames = quadros_gravacao()
    scene = R.data['scenes'][0]
    groups = R.objects(scene)
    fbo = R.ctx.simple_framebuffer((W * 2, H * 2))
    grade, sig = [], []
    for z in ZOOM:
        for e in EL:
            for a in AZ:
                img = R.draw(fbo, groups, dict(build=6.1, real=0., **camera(scene['bounds'], float(a), float(e), float(z), aspect)))
                grade.append((float(a), float(e), float(z)))
                sig.append(assinatura(img))
    sig = np.stack(sig)
    print(f'grade: {len(grade)} câmeras; quadros: {len(frames)}')
    poses = []
    for i, f in enumerate(frames):
        s = assinatura(f)
        score = sig @ s
        k = int(score.argmax())
        a, e, z = grade[k]
        poses.append([i / FPS, a, e, z, float(score[k])])
    # suavização: mediana móvel de 5 quadros em az (desenrolado), el e zoom
    arr = np.array(poses)
    az = np.unwrap(arr[:, 1])
    for col, vals in ((1, az), (2, arr[:, 2]), (3, arr[:, 3])):
        sm = vals.copy()
        for j in range(len(vals)):
            sm[j] = np.median(vals[max(0, j - 2):j + 3])
        arr[:, col] = sm
    arr[:, 1] = np.mod(arr[:, 1], 2 * math.pi)
    out = [dict(t=round(r[0], 3), az=round(r[1], 4), el=round(r[2], 4), zoom=round(r[3], 3), conf=round(r[4], 3)) for r in arr]
    SAIDA.write_text(json.dumps(dict(fps=FPS, aspect=round(aspect, 4), poses=out), ensure_ascii=False), encoding='utf-8')
    print(SAIDA, 'confiança média', round(float(arr[:, 4].mean()), 3))


if __name__ == '__main__':
    main()
