// Materiais reais do Flow sobre a maquete (Edifício do terraço): um seletor Com materiais / Sem materiais.
// As texturas ficam em saida/flow/texturas (a página publicada está em saida/dist/).

const BASE = new URL('../flow/', location.href).href;
const PROJECT = 'atlas';
// Ordem igual às camadas do shader (cena.mjs: realLayer/TILE).
const MATERIALS = ['concreto', 'metal-escuro', 'vidro', 'vegetacao', 'fachada-vizinha', 'piso-concreto', 'madeira', 'piso-pedra', 'galvanizado', 'asfalto']
  .map((n, i) => `${BASE}texturas/${String(i).padStart(2, '0')}-${n}.jpg`);

const CSS = `
#flowDock{position:fixed;left:14px;bottom:14px;z-index:30;display:flex;gap:0;border-radius:8px;overflow:hidden;border:1px solid rgba(20,24,28,.18)}
#flowDock button{font:600 12px/1 inherit;padding:8px 12px;border:0;border-radius:0;background:rgba(255,255,255,.94);color:#16191d;cursor:pointer}
#flowDock button[aria-pressed=true]{background:#043b1f;color:#fff}
`;

export function flowStudio({view, state, redraw}) {
  const style = document.createElement('style'); style.textContent = CSS; document.head.append(style);
  const dock = document.createElement('div'); dock.id = 'flowDock'; dock.hidden = true;
  dock.setAttribute('role', 'group'); dock.setAttribute('aria-label', 'Acabamento da maquete');
  const withBtn = document.createElement('button'); withBtn.type = 'button'; withBtn.textContent = 'Com materiais';
  const withoutBtn = document.createElement('button'); withoutBtn.type = 'button'; withoutBtn.textContent = 'Sem materiais';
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
    sync(project) {
      const on = project?.id === PROJECT;
      dock.hidden = !on;
      if (!on && state.real) set(false);
    },
  };
}
