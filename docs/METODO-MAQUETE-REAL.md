# Método: maquete 3D manipulável com material real (3D procedural + Google Flow)

Guia de construção para **qualquer** sistema que precise de um modelo 3D que se gira, inclina e aproxima
com a mão **e** que pareça real: prédios, máquinas, produtos, plantas industriais, cenários. Foi destilado
do Edifício do terraço desta Oficina (27/11/2026). Cada regra tem o parâmetro usado e o script que a demonstra.

---

## 1. A ideia em uma frase

**A geometria é sempre do código; a aparência vem da IA; quem liga as duas é a câmera.**
O 3D procedural garante medidas, fases, explosão e manipulação. O Flow fornece o que código não faz bem
(textura, luz, sujeira, reflexo, gente, vídeo). Tudo o que vem do Flow nasce de um quadro **renderizado do
próprio 3D**, com câmera conhecida, para poder voltar ao 3D alinhado.

```
geometria (código)  ──render com câmera fixa──▶  referência PNG  ──Flow──▶  foto/vídeo real
        ▲                                                                        │
        └──────────── projeção pela MESMA câmera  ◀── ou ── textura por material ◀┘
```

## 2. As quatro camadas de realidade (escolha pela necessidade)

| Camada | O que é | Funciona girando? | Custo Flow | Quando usar |
|---|---|---|---|---|
| A. Projeção de foto | foto do Flow projetada no 3D pela câmera em que foi feita | só perto daquela câmera (±7°) | 0 (imagem) | vista de apresentação, cada fase da obra |
| B. Textura por material | amostras contínuas (concreto, vidro, madeira…) mapeadas por metro | **sim, qualquer ângulo e de perto** | 0 (imagem) | base obrigatória de toda maquete manipulável |
| C. Vídeo com quadros A→B | Omni Flash entre dois quadros do 3D | não (é vídeo) | 7 créditos/4 s; 15/10 s | contar a construção, entrar no prédio |
| D. Vídeo "arrastável" e 360° | órbita reencodada só com quadros-chave; panorama em cilindro | sim, no caminho gravado | 7–15 | vitrine do produto pronto, interior |

**Norma:** B é a base; A entra por cima e **some** quando a câmera se afasta; D fica em painel.
**C também pode acontecer no lugar ("Montagem no local"):** como os vídeos A→B usam a câmera da foto, cada
quadro do vídeo é enviado como a textura da camada A (`setVideoFrame`), a maquete é levada a essa câmera e a
fase do 3D anda com o tempo do vídeo (`build = b0 + (b1−b0)·t/duração`; trechos .75→1.75, 1.75→3.75, 3.75→6.1).
A obra se monta no lote real, com o entorno do modelo; ao terminar, a maquete fica pronta e livre para girar.
Prova offline: `saida/flow/teste-montagem-local.jpg` (quadro do vídeo × mesmo quadro projetado no 3D).
Nunca tente fazer o 3D girar só com fotos de várias vistas (ver §8, falha 1).

## 3. Parâmetros fixos (copie e ajuste por projeto)

### 3.1 Câmera de referência
| Parâmetro | Valor | Onde |
|---|---|---|
| Projeção | ortográfica (axonométrica), igual ao visor | `obra-live/cena.mjs: camera()` |
| `az` (azimute) | 0,65 rad | `qa/obra-quadros.py`, `obra-live/flow.mjs: PHOTO_CAMERA` |
| `el` (elevação) | 0,55 rad (aérea); 1,45 (topo); 0,42 (lados) | idem |
| `zoom` | 0,94 (com entorno) · 1,0 (só o objeto) | idem |
| Proporção | **16:9**, 1280×720 no render | o Flow só gera 16:9, 1:1, 9:16, 3:4, 4:3 |
| Mesma câmera em todos os quadros de uma sequência | obrigatório | senão a projeção e o A→B quebram |

### 3.2 Fases (valor de `build` no shader)
Fundações 0,75 · Ossatura 1,75 · Pisos 2,75 · Fechamentos 3,75 · Cobertura 4,75 · Pronto 6,1.
Regra: renderizar **no meio** da fase (x,75), nunca na borda (as peças entram com `clamp((build-meta.x)*14)`).

### 3.3 Materiais reais (camada B)
| Camada | Material | Amostra (m) | Atribuído a |
|---|---|---|---|
| 0 | concreto aparente | 2,0 | peças claras (lajes, pilares) |
| 1 | metal escuro escovado | 1,0 | caixilhos, estrutura escura |
| 2 | pele de vidro (1 vão) | 3,6 | toda peça com opacidade < 0,99 |
| 3 | vegetação | 1,2 | verdes (jardineiras, copas) |
| 4 | fachada de prédio vizinho | 9,0 | entorno, faces verticais |
| 5 | piso de concreto claro | 4,0 | entorno, horizontais altos (tetos) e calçada |
| 6 | madeira | 1,6 | marrons (pérgola, deque) |
| 7 | piso de pedra | 2,4 | bege |
| 8 | chapa galvanizada | 1,0 | equipamentos |
| 9 | asfalto | 6,0 | entorno, horizontais abaixo de 1,5 m e escuros |

Regras: textura **512 px**, RGB, uma camada por material num `sampler2DArray`; coordenada = tamanho da
face em **metros** ÷ amostra (`materialUV/TILE`). Atribuição pela **cor natural** da peça (vizinho mais próximo
na paleta) + opacidade + normal + altura. Num sistema novo, defina a paleta junto com a geometria:
**cada material do modelo tem uma cor única** — é ela que vira o índice do material real.
Costura: misturar a amostra com a cópia deslocada meia volta, peso zero nas bordas (feito no preparo das texturas).

### 3.4 Mistura foto × material (camada A sobre B)
`photoMix = clamp((dot(frente_atual, frente_da_foto) − 0,985) / 0,013, 0, 1)` → foto inteira dentro de ~5°,
some até ~10°. Peso por face: `smoothstep(0,02; 0,25; dot(normal, frente_da_foto))·0,92 + 0,08`
(faces de costas para a foto não recebem foto). Entorno recebe 0,85.

### 3.5 Vídeo e panorama
| Item | Valor |
|---|---|
| Vídeo de construção | Omni 1.1 Flash, 720p, 4 s, quadros Início/Fim = fotos de fases vizinhas |
| Vídeo arrastável | reencodar `ffmpeg -i in.mp4 -an -c:v libx264 -g 1 -keyint_min 1 -crf 23` (todo quadro é chave → busca instantânea) |
| Arrasto | largura do vídeo = duração inteira; `playbackRate` 0,5 quando gira sozinho |
| Panorama | Flow entrega ~180° em 16:9 → cilindro com `MIRRORED_REPEAT` (a outra metade é o espelho, sem emenda); `v = 0,5 − (y/‖xz‖)·razão/π`; inclinação limitada a ±0,6 rad |
| Imagens web | fotos 2048×1152 q84; panoramas 2752 px q84; texturas 512 q88 |

## 4. Normas de prompt (Flow, em inglês, um objetivo por pedido)

**Foto de fase** (anexo: o render da fase):
> Use the attached image as the exact reference: it is a 3D clay model … seen from a fixed isometric aerial
> camera. Turn it into a photorealistic aerial photograph of the SAME scene … keeping the camera angle,
> framing, perspective, the outline of the lot, the street grid and the position of every element aligned
> with the reference. Phase N, <nome>: <materiais e o que está acontecendo>. … No text. Generate 1 image, 16:9.

**Vídeo A→B** (anexos: foto da fase A, foto da fase B):
> Generate ONE 16:9 VIDEO with Omni 1.1 Flash, 720p, 4 seconds, using the first attached image as the FIRST
> frame and the second as the LAST frame. … completely locked-off aerial camera, absolutely no camera movement,
> no pan, no zoom, no reframing at any moment. The motion starts on the very first frame … Ends exactly on the last frame.

**Textura** (sem anexo; em lote de até 5):
> square 1:1 surface swatches … flat close-up photo of a material filling the whole frame, even soft light,
> repeating pattern without visible seams, no objects, no text: (A) … (B) … Total: 5 images, 1 per swatch.

**Panorama interior** (anexos: interior e terraço):
> 360 degree panorama … complete horizontal view compressed into the 16:9 frame, horizon on the middle line,
> left edge continues into the right edge.

**Vídeo de vitrine que imita a maquete** (anexo: foto pronta; 10 s):
> camera moves exactly like a user rotating and tilting a 3D scale model … 0–3 s orbits; 3–5 s tilts UP to an
> almost top-down plan view; 5–7.5 s tilts DOWN to street level; 7.5–10 s returns to the starting viewpoint.

Regras de prompt:
1. Diga o que **não pode mudar** (câmera, contorno, posições) antes do que muda.
2. "The motion starts on the very first frame" — senão o vídeo fica parado no começo.
3. Peça contagem explícita ("Total: N images, 1 per …").
4. Lote de texturas com palavras neutras ("surface swatch", "close-up"): pedidos com "seamless tileable … for 3D" e muitos itens caíram em falso alerta de política (5 de 10).
5. Câmera travada para tudo que volta ao 3D; câmera livre só em vídeo de vitrine.

## 5. Operação do Flow (custos e cuidados)
- Imagem Nano Banana = 0 crédito. Omni Flash 4 s = 7; 10 s = 15. **Aprovar só com "Aprovar"**, nunca "Sempre aprovar".
- Conferir o custo no texto "Quer que eu inicie essa 1 geração…, que custa N créditos?" antes de aprovar.
- Um clique de aprovação já enviado não volta: interromper depois não cancela (aconteceu com o de 10 s).
- A caixa do agente aceita **2 anexos**; o seletor escolhe um por vez (abrir, escolher, incluir; repetir).
- Upload: interceptar `HTMLInputElement.prototype.click`, anexar o input ao `body`, usar `file_upload`.
- Download: imagens 2K (esperar 10 s entre itens), texturas 1K, vídeo 720p (menu ↓ do editor).
- Nomear arquivos pelo papel (`fase-3-pisos.jpg`, `video-2-ossatura-fechamentos.mp4`), não pelo título do Flow.

## 6. Verificação sem navegador (obrigatória antes de entregar)
| Script | Prova |
|---|---|
| `python qa/obra-quadros.py` | gera as referências por fase com a câmera de §3.1 |
| `python qa/obra-quadros.py --vistas` | 4 lados + topo, só o objeto |
| `node qa/obra-dados.mjs` | os dados da cena montam (malhas, shaders, câmera) |
| `node ferramentas/build.mjs` | a página empacota |
| folha de alinhamento (render 50% + foto 50%) | o contorno da foto bate com o 3D |
| render moderngl com `real=1` em 4 ângulos | o material real aparece de qualquer lado; a foto só perto da câmera |

O mesmo shader do navegador roda no `qa/obra-render.py` (moderngl, GLSL 330): **toda mudança de shader é
compilada e renderizada ali antes de ir para a página.** Uniforms de amostrador: `albedos`=0, `photo`=1, `realTex`=2.
Resultado de referência desta obra: `saida/flow/teste-materiais-reais.jpg` (vista inicial, girada, topo, rua).

## 7. Arquitetura dos arquivos (padrão para outros sistemas)
```
obra-live/cena.mjs     geometria → instâncias; shaders (real, photo, realTex, photoMix, ref*)
obra-live/visor.mjs    WebGL2: setPhotos(urls, câmera), setMaterials(urls), mistura por câmera
obra-live/flow.mjs     painel: Materiais reais · Girar o prédio · Vídeos · Vista 360°
qa/obra-quadros.py     referências (fases e vistas) com câmera conhecida
saida/flow/            referencias/ fotos/ web/ videos/ panoramas/ texturas/
```
Um módulo por função; a página publicada lê tudo por URL relativa (`../flow/...`).

## 8. Falhas já vistas e a regra que nasceu de cada uma
1. **Fotos de várias vistas pedidas em lote saem desalinhadas** (o modelo ignora o ângulo de cada render e repete um; uma voltou com vizinhos) → não usar projeção multi-vista; usar textura por material (§3.3).
2. **Vídeo A→B com câmera "aérea" deu um salto de enquadramento no meio** → escrever "absolutely no camera movement … at any moment".
3. **Flow não gera 2:1** → panorama em 16:9 + cilindro espelhado.
4. **Fotos de fase saem ~1,79:1, não 1,778** → mapear por coordenada normalizada (u,v ∈ 0..1), nunca por pixel.
5. **Faces de costas para a câmera da foto esticam** → peso por `dot(normal, frente)` e fade por câmera.
6. **Projeção pura só vale num ângulo** → sempre ter a camada B por baixo.
7. **Interromper não cancela uma aprovação já clicada** → aprovar só depois de o usuário confirmar o vídeo.

## 9. Checklist para um sistema novo
1. Modelar a geometria em código com **uma cor por material** e fases numeradas.
2. Fixar a câmera de referência (§3.1) e renderizar os quadros-chave.
3. Gerar as **texturas** dos materiais (lote ≤ 5, 1:1) e montar o `sampler2DArray` com o tamanho real de cada amostra.
4. Gerar as **fotos** por fase a partir dos renders; conferir a folha de alinhamento.
5. Ligar "Materiais reais": textura em tudo + foto perto da câmera.
6. Só então vídeos: A→B com câmera travada; órbita/vitrine (reencodar `-g 1`); panorama do interior.
7. Verificar offline (§6), gerar a página, registrar créditos gastos e arquivos em `saida/flow/`.

## 10. Registro desta obra (27/11/2026)
- Conta principal (projeto Flow 0718bde7…): 6 fotos de fase, 2 de interior, 3 panoramas (0 crédito); 6 vídeos de 4 s (42 créditos).
- Conta 2 `/u/1/` (projeto 83f97a58…): órbita 4 s (7), vitrine 10 s com giro e inclinação (15), 10 texturas e vistas (0).
