# Oficina de maquetes

Oficina 3D de construção: coleção de edifícios, casas e interiores montados peça a peça, com plantas, pranchas, materiais, medição e quantitativos. O vídeo `saida/obra-montagem.mp4` mostra a montagem do edifício do terraço.

## Abrir

Dê dois cliques em `iniciar.bat` (servidor local na porta **18932**) ou abra direto `saida/dist/obra-live.html`. É um HTML autossuficiente, com código, fontes e estilos embutidos, e funciona offline por `file://`.

O **Loft 18 · Mini Office** fica em **Modelos → Interiores** e abre em corte mobiliado. Clique em **Ver interior** para alternar entre o térreo e a vista externa. O endereço `saida/dist/obra-live.html?modelo=mini-office` abre o escritório diretamente. A malha e o atlas de cores do FBX estão embutidos no HTML.

Em **Modelos → Interiores**, **Casa do Pátio** e **Ateliê Norte** abrem em planta mobiliada. O seletor junto a **Ver interior** enquadra cada cômodo em corte. Os móveis novos têm malha e mapas de cor, relevo e rugosidade embutidos. Os mesmos modelos aparecem nas demais obras que usam essas peças.

## Estrutura

```
obra-live/            código da Oficina (catálogo, coleção, editor, geometria, cena, pranchas, medição...)
estilo-base.css       estilo base da página (fontes, cores, painéis)
ferramentas/          build.mjs (empacota obra-live num HTML só) e paths.mjs
qa/                   dados, amostras, quantitativos (CSV) e render das miniaturas por OpenGL
saida/                página gerada (dist/), levantamentos CSV, pranchas e vídeo da montagem
```

## Comandos (na raiz do projeto)

```
npm install                          # só numa máquina nova (esbuild + fontes)
node ferramentas/build.mjs           # gera saida/dist/obra-live.html
node qa/obra-quantitativos.mjs --exportar  # quantitativos → saida/levantamentos/
python qa/obra-render.py             # miniaturas e ícones (precisa de moderngl, numpy, Pillow)
```

Edite os arquivos de `obra-live/` e rode o build de novo. A página publicada é sempre a de `saida/dist/`.

## Materiais (Flow)

No Edifício do terraço, o seletor no canto inferior esquerdo alterna **Com materiais** (texturas reais geradas no Flow, aplicadas por material em qualquer ângulo: concreto, vidro, metal, madeira, vegetação, entorno) e **Sem materiais** (a maquete de estudo). As texturas ficam em `saida/flow/texturas/` e os vídeos da obra em `saida/flow/videos/`. O reel usado como referência de navegação está em `saida/referencia-reel/`. O método, com parâmetros e normas, está em [`docs/METODO-MAQUETE-REAL.md`](docs/METODO-MAQUETE-REAL.md).

## Como foi feito

A Oficina foi criada com a skill **teardown** para Claude Code ([elvarofficial/teardown](https://github.com/elvarofficial/teardown), MIT), dentro de `WEB-Modelo-Granja/teardown`, ao lado das maquetes da Granja e da Fazenda. Em 27/11/2026 ela foi separada da skill e virou este projeto independente:

- o build da skill (`sims/build.mjs`) foi copiado para `ferramentas/` e empacota só a `obra-live`;
- o estilo do kit da skill (`sims/kit/style.css`) virou `estilo-base.css`;
- a pasta de saída `teardown-out/` passou a se chamar `saida/`;
- as dependências (esbuild e fontes) ficam no `node_modules/` deste projeto. O código da Oficina não importa nada de fora de `obra-live/`.

As edições feitas na Oficina ficam no navegador, na chave `oficina-edicoes.v1`. A chave antiga `oficina-teardown-edicoes.v1` ainda é lida, para não perder o que já tinha sido salvo.

O painel `WEB-Modelo-Granja/teardown/index.html` e o botão **Oficina** do site da Granja apontam para `saida/dist/obra-live.html` deste projeto. Créditos e licença em `CREDITOS.md`.
