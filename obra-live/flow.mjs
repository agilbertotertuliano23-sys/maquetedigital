// Edifício do terraço: seletor Com materiais / Sem materiais com ícones SVG personalizados.
import {iconLabel} from './icones-ui.mjs';

const BASE = new URL('../flow/', location.href).href;
const PROJECT = 'atlas';
const MATERIALS = ['concreto', 'metal-escuro', 'vidro', 'vegetacao', 'fachada-vizinha', 'piso-concreto', 'madeira', 'piso-pedra', 'galvanizado', 'asfalto']
  .map((n, i) => `${BASE}texturas/${String(i).padStart(2, '0')}-${n}.jpg`);

const CSS = `
#flowDock{position:fixed;left:14px;bottom:100px;z-index:30;display:flex;gap:2px;padding:3px;border-radius:10px;background:rgba(252,253,249,.94);backdrop-filter:blur(8px);border:1px solid rgba(25,55,49,.22);box-shadow:0 4px 16px rgba(20,42,35,.14)}
#flowDock button{font:600 11.5px/1 Inter,sans-serif;padding:7px 11px;border:0;border-radius:7px;background:transparent;color:#1e3a32;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:all .15s ease}
#flowDock button:hover{background:rgba(39,86,68,.1)}
#flowDock button[aria-pressed=true]{background:#193731;color:#f4f7f0;box-shadow:0 2px 6px rgba(25,55,49,.25)}
`;

export function flowStudio({view, state, redraw}) {
  const style = document.createElement('style'); style.textContent = CSS; document.head.append(style);
  const dock = document.createElement('div'); dock.id = 'flowDock'; dock.hidden = true;
  dock.setAttribute('role', 'group'); dock.setAttribute('aria-label', 'Acabamento da maquete');
  const withBtn = document.createElement('button'); withBtn.type = 'button'; withBtn.innerHTML = iconLabel('comMateriais', 'Com materiais');
  const withoutBtn = document.createElement('button'); withoutBtn.type = 'button'; withoutBtn.innerHTML = iconLabel('semMateriais', 'Sem materiais');
  dock.append(withBtn, withoutBtn); document.body.append(dock);

  let loaded = false;
  function set(on) {
    state.real = on ? 1 : 0;
    withBtn.setAttribute('aria-pressed', String(on)); withoutBtn.setAttribute('aria-pressed', String(!on));
    if (on && !loaded && view) { loaded = true; view.setMaterials(MATERIALS, () => redraw()); }
    redraw();
  }
  withBtn.onclick = () => set(true);
  withoutBtn.onclick = () => set(false);
  set(false);

  return {
    follow() {},
    sync(project) {
      const on = project?.id === PROJECT;
      dock.hidden = !on;
      if (!on && state.real) set(false);
    },
  };
}
