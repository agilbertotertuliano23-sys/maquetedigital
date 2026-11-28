// Biblioteca de ícones vetoriais SVG personalizados da Oficina de Maquetes Stracto.
// Traço arquitetônico de precisão com preenchimentos translúcidos em dois tons.

const wrap = (body, cls = 'ui-ico', viewBox = '0 0 20 20') =>
 `<svg class="${cls}" viewBox="${viewBox}" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

export const iconsUI = {
 // Navegação superior
 modelos: wrap(
  '<path d="M10 2.2 17 6.2v7.6l-7 4-7-4V6.2l7-4Z" fill="currentColor" fill-opacity=".12"/>' +
  '<path d="M10 2.2 17 6.2 10 10.2 3 6.2 10 2.2Z"/><path d="M10 10.2v7.6M17 6.2v7.6l-7 4-7-4V6.2"/>' +
  '<path d="M6.5 4.2 13.5 8.2" stroke-opacity=".55"/>'
 ),
 materiais: wrap(
  '<path d="M10 2.4 17.2 6.3 10 10.2 2.8 6.3 10 2.4Z" fill="currentColor" fill-opacity=".16"/>' +
  '<path d="m2.8 10 7.2 3.9 7.2-3.9"/><path d="m2.8 13.7 7.2 3.9 7.2-3.9"/>'
 ),
 criativo: wrap(
  '<path d="M13.8 2.8a1.8 1.8 0 0 1 2.5 2.5l-8.5 8.5-3.4.9.9-3.4 8.5-8.5Z" fill="currentColor" fill-opacity=".14"/>' +
  '<path d="m12.2 4.4 2.5 2.5"/><path d="M3 17.2h14"/>'
 ),

 // Abas de vista e inspetor
 maquete: wrap(
  '<path d="M10 2.3 16.8 6v8L10 17.7 3.2 14V6L10 2.3Z" fill="currentColor" fill-opacity=".13"/>' +
  '<path d="M3.2 6 10 9.8 16.8 6M10 9.8v7.9"/><path d="M6.4 11.8v3.8M13.6 11.8v3.8" stroke-opacity=".6"/>'
 ),
 planta: wrap(
  '<rect x="2.6" y="3" width="14.8" height="14" rx="1.6" fill="currentColor" fill-opacity=".1"/>' +
  '<path d="M2.6 8.4h9.2v8.6M11.8 11.5h5.6M7.2 3v5.4"/>' +
  '<circle cx="6.2" cy="12.8" r="1.4" stroke-opacity=".65"/>'
 ),
 descricao: wrap(
  '<rect x="3.4" y="2.4" width="13.2" height="15.2" rx="1.8" fill="currentColor" fill-opacity=".1"/>' +
  '<path d="M6.5 6.4h7M6.5 9.8h7M6.5 13.2h4.4"/>'
 ),
 quantitativo: wrap(
  '<rect x="2.8" y="2.6" width="14.4" height="14.8" rx="1.8" fill="currentColor" fill-opacity=".1"/>' +
  '<path d="M2.8 7.2h14.4M8.2 7.2v10.2M12.6 10.6h2.2M12.6 14h2.2M5 10.6h1.2M5 14h1.2"/>'
 ),

 // Barra de ferramentas 3D (viewbar)
 cameraIso: wrap(
  '<path d="M10 2.4 16.6 6.1v7.8L10 17.6 3.4 13.9V6.1L10 2.4Z" fill="currentColor" fill-opacity=".14"/>' +
  '<path d="M3.4 6.1 10 9.8l6.6-3.7M10 9.8v7.8"/>'
 ),
 cameraPlanta: wrap(
  '<rect x="3" y="3" width="14" height="14" rx="1.8" fill="currentColor" fill-opacity=".14"/>' +
  '<path d="M3 9.5h14M9.5 3v14"/><circle cx="10" cy="10" r="2.3"/>'
 ),
 cameraFrente: wrap(
  '<path d="M3 16.8h14M4.4 16.8V6.2L10 3.2l5.6 3v10.6" fill="currentColor" fill-opacity=".12"/>' +
  '<rect x="6.6" y="8" width="2.4" height="3.2"/><rect x="11" y="8" width="2.4" height="3.2"/><path d="M8.8 16.8v-3.4h2.4v3.4"/>'
 ),
 cameraOrbita: wrap(
  '<ellipse cx="10" cy="10" rx="7.4" ry="3.6" transform="rotate(-24 10 10)" fill="currentColor" fill-opacity=".1"/>' +
  '<circle cx="10" cy="10" r="3.2"/><path d="M15.4 4.8 17 6.2l-1.8 1.4"/>'
 ),
 explodir: wrap(
  '<path d="M10 2.2 16 5.4 10 8.6 4 5.4 10 2.2Z" fill="currentColor" fill-opacity=".16"/>' +
  '<path d="m4 10.4 6 3.2 6-3.2"/><path d="m4 14.4 6 3.2 6-3.2"/>' +
  '<path d="M10 1.4v2.2M17.4 5.4l1.2-.8M2.6 5.4l-1.2-.8"/>'
 ),
 corte: wrap(
  '<path d="M4.2 9.5h11.6v6.8a1 1 0 0 1-1 1H5.2a1 1 0 0 1-1-1V9.5Z" fill="currentColor" fill-opacity=".16"/>' +
  '<path d="M2 9.5h16" stroke-dasharray="2.2 1.8"/><path d="M4.5 9.5V5.2L10 2.6l5.5 2.6v4.3" stroke-opacity=".48"/>'
 ),
 interior: wrap(
  '<path d="M3 15.8V6.4L10 2.8l7 3.6v9.4l-7 2-7-2Z" fill="currentColor" fill-opacity=".12"/>' +
  '<path d="M5.6 13.8v-2.4a1.2 1.2 0 0 1 1.2-1.2h6.4a1.2 1.2 0 0 1 1.2 1.2v2.4"/>' +
  '<path d="M4.6 12.2v2.6h10.8v-2.6"/><path d="M10 2.8v4.8" stroke-opacity=".45"/>'
 ),
 corMaterial: wrap(
  '<path d="M10 2.5a7.5 7.5 0 1 0 0 15 1.8 1.8 0 0 0 1.8-1.8c0-.5-.2-.9-.5-1.2-.3-.3-.4-.7-.4-1.1a1.6 1.6 0 0 1 1.6-1.6h1.8A3.2 3.2 0 0 0 17.5 8.6 6.8 6.8 0 0 0 10 2.5Z" fill="currentColor" fill-opacity=".14"/>' +
  '<circle cx="6.6" cy="8.5" r=".9" fill="currentColor"/><circle cx="9.6" cy="6.3" r=".9" fill="currentColor"/><circle cx="13" cy="7.8" r=".9" fill="currentColor"/><circle cx="6.8" cy="12" r=".9" fill="currentColor"/>'
 ),
 entorno: wrap(
  '<path d="M2.2 17h15.6"/><rect x="3.4" y="7.5" width="4.8" height="9.5" fill="currentColor" fill-opacity=".12"/>' +
  '<path d="M5 10h1.6M5 12.6h1.6"/><circle cx="14.2" cy="10.2" r="3.1" fill="currentColor" fill-opacity=".18"/><path d="M14.2 13.3V17"/>'
 ),

 // Materiais Flow (Com / Sem materiais)
 comMateriais: wrap(
  '<path d="M10 2.4 16.4 6v8L10 17.6 3.6 14V6L10 2.4Z" fill="currentColor" fill-opacity=".22"/>' +
  '<path d="M3.6 6 10 9.6 16.4 6M10 9.6v8"/><path d="M16.6 2.2v2.4M15.4 3.4h2.4"/>'
 ),
 semMateriais: wrap(
  '<path d="M10 2.4 16.4 6v8L10 17.6 3.6 14V6L10 2.4Z" stroke-dasharray="2.4 1.6"/>' +
  '<path d="M3.6 6 10 9.6 16.4 6M10 9.6v8" stroke-opacity=".6"/>'
 ),

 // Zoom, enquadramento e bússola
 zoomMenos: wrap('<circle cx="9.2" cy="9.2" r="5.8" fill="currentColor" fill-opacity=".08"/><path d="m13.5 13.5 3.6 3.6M6.6 9.2h5.2"/>'),
 zoomMais: wrap('<circle cx="9.2" cy="9.2" r="5.8" fill="currentColor" fill-opacity=".08"/><path d="m13.5 13.5 3.6 3.6M6.6 9.2h5.2M9.2 6.6v5.2"/>'),
 reenquadrar: wrap(
  '<path d="M3.2 7V4.2a1 1 0 0 1 1-1H7M13 3.2h2.8a1 1 0 0 1 1 1V7M16.8 13v2.8a1 1 0 0 1-1 1H13M7 16.8H4.2a1 1 0 0 1-1-1V13"/>' +
  '<circle cx="10" cy="10" r="2.4" fill="currentColor" fill-opacity=".18"/>'
 ),
 bussola: wrap(
  '<circle cx="10" cy="10" r="7.6" fill="currentColor" fill-opacity=".08" stroke-opacity=".5"/>' +
  '<polygon points="10,3.2 12.3,10 10,8.7 7.7,10" fill="#a64b2a" stroke="#a64b2a" stroke-width=".8"/>' +
  '<polygon points="10,16.8 12.3,10 10,11.3 7.7,10" fill="currentColor" fill-opacity=".3" stroke-width=".8"/>',
  'compass-ico'
 ),

 // Reprodução e 6 Etapas de Obra
 play: wrap('<polygon points="5.2,3.4 16.4,10 5.2,16.6" fill="currentColor" fill-opacity=".24"/>'),
 pause: wrap('<rect x="5" y="3.8" width="3.4" height="12.4" rx=".8" fill="currentColor" fill-opacity=".24"/><rect x="11.6" y="3.8" width="3.4" height="12.4" rx=".8" fill="currentColor" fill-opacity=".24"/>'),
 fase0: wrap('<path d="M2.4 14.2h15.2M4.4 14.2v2.4h11.2v-2.4" fill="currentColor" fill-opacity=".18"/><path d="M7.5 8.5v5.7M12.5 8.5v5.7M5.5 14.2h9"/>'),
 fase1: wrap('<path d="M4 16.8V4.2h12v12.6M4 9.5h12M10 4.2v12.6"/><circle cx="4" cy="4.2" r="1.1" fill="currentColor"/><circle cx="16" cy="4.2" r="1.1" fill="currentColor"/>'),
 fase2: wrap('<path d="M3 13.5 10 17l7-3.5-7-3.5-7 3.5Z" fill="currentColor" fill-opacity=".2"/><path d="M5.5 9.2h3v-2h3v-2h3"/>'),
 fase3: wrap('<rect x="3.4" y="3.2" width="13.2" height="13.6" rx="1" fill="currentColor" fill-opacity=".12"/><path d="M3.4 9.8h13.2M10 3.2v13.6"/>'),
 fase4: wrap('<path d="M2.2 10.8 10 3.6l7.8 7.2" fill="currentColor" fill-opacity=".16"/><path d="M4.4 9.2v7.4h11.2V9.2"/>'),
 fase5: wrap('<circle cx="7.2" cy="9.2" r="3" fill="currentColor" fill-opacity=".18"/><path d="M7.2 12.2v4.6M12.2 16.8v-4.2h4v4.2M11.4 12.6h5.6"/>'),

 // Inspetor, CSV e Modo Criativo
 download: wrap('<path d="M10 3v9.8m0 0-3.6-3.6M10 12.8l3.6-3.6"/><path d="M3.4 14.4v1.8a1.2 1.2 0 0 0 1.2 1.2h10.8a1.2 1.2 0 0 0 1.2-1.2v-1.8"/>'),
 resumo: wrap('<rect x="3.2" y="3" width="13.6" height="14" rx="1.6" fill="currentColor" fill-opacity=".1"/><path d="M6.4 7h7.2M6.4 10h7.2M6.4 13h4.6"/>'),
 pecas: wrap('<path d="M10 2.5 16.2 6v8L10 17.5 3.8 14V6L10 2.5Z" fill="currentColor" fill-opacity=".15"/><path d="M3.8 6 10 9.5 16.2 6M10 9.5v8"/>'),
 terreno: wrap('<path d="M10 4.2 17.2 10 10 15.8 2.8 10 10 4.2Z" fill="currentColor" fill-opacity=".12" stroke-dasharray="2.2 1.6"/><circle cx="10" cy="10" r="1.4" fill="currentColor"/>'),
 mira: wrap('<circle cx="10" cy="10" r="5.6" fill="currentColor" fill-opacity=".1"/><path d="M10 2.2v3.4M10 14.4v3.4M2.2 10h3.4M14.4 10h3.4"/><circle cx="10" cy="10" r="1.4" fill="currentColor"/>'),
 mais: wrap('<circle cx="10" cy="10" r="7.2" fill="currentColor" fill-opacity=".14"/><path d="M10 6.4v7.2M6.4 10h7.2"/>'),
 lixeira: wrap('<path d="M4.2 5.6h11.6M7.6 5.6V3.8a1 1 0 0 1 1-1h2.8a1 1 0 0 1 1 1v1.8M5.6 5.6l.8 10.6a1.2 1.2 0 0 0 1.2 1.1h4.8a1.2 1.2 0 0 0 1.2-1.1l.8-10.6"/>'),
 desfazer: wrap('<path d="M6.4 6.2 3 9.6 6.4 13"/><path d="M3.2 9.6h8.6a4.6 4.6 0 1 1 0 9.2H9.2"/>'),
 carregar: wrap('<path d="M3.5 10a6.5 6.5 0 1 1 2 4.7"/><path d="M3.2 5.4v4.8H8"/>'),
 fechar: wrap('<path d="m5 5 10 10M15 5 5 15"/>'),
 girar: wrap('<path d="M16.4 10a6.4 6.4 0 1 1-1.9-4.5"/><path d="M16.4 3.2v3.6h-3.6"/>'),
 destacar: wrap('<circle cx="10" cy="10" r="3.2" fill="currentColor" fill-opacity=".22"/><path d="M10 2.4v2.4M10 15.2v2.4M2.4 10h2.4M15.2 10h2.4M4.6 4.6l1.7 1.7M13.7 13.7l1.7 1.7M15.4 4.6l-1.7 1.7M6.3 13.7l-1.7 1.7"/>')
};

export function iconLabel(iconKey, text, badge = '') {
 const svg = iconsUI[iconKey] || '';
 return `${svg}<span>${text}</span>${badge}`;
}
