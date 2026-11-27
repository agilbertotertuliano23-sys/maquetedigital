// Caminhos e flags do navegador para as ferramentas do projeto. Tudo resolve a partir da raiz do projeto
// (a pasta acima de ferramentas/), então os comandos funcionam de qualquer pasta. Cada um aceita variável de ambiente.

import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const FFMPEG = process.env.FFMPEG || 'ffmpeg';
export const FFPROBE = process.env.FFPROBE || 'ffprobe';
export const PYTHON = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3');

// esbuild e fontes: `npm install` na raiz do projeto coloca tudo aqui.
export const DEPS = process.env.MAQUETE_DEPS || path.join(ROOT, 'node_modules');
// Sem valor: o playwright usa o Chromium baixado por `npx playwright install chromium`.
export const CHROMIUM = process.env.CHROMIUM || undefined;
// WebGL na GPU de verdade em vez de rasterizador por software. No Windows, d3d11 + --force_high_performance_gpu
// evita a GPU integrada quando há uma dedicada. capture.mjs mostra a GPU usada em cada execução.
export const CHROMIUM_ARGS = [
  ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : []),
  '--force_high_performance_gpu', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--enable-webgl', '--hide-scrollbars',
];

// Páginas e renders vão para saida/ na raiz do projeto.
export const OUT = path.resolve(process.env.MAQUETE_SAIDA || path.join(ROOT, 'saida'));
export const DIST = path.join(OUT, 'dist');

export const fromDeps = (id) => createRequire(path.join(DEPS, 'x.js'))(id);
export const playwright = () => fromDeps('playwright');
