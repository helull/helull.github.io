/* HDS 1.1 — SVG icons, no dependencies */
const paths={
menu:'<path d="M3 8H21M3 16H21"/>',
close:'<path d="M4 4L18 18M18 4L4 18"/>',
refresh:'<path d="M20 4v6h-6M20 10a8 8 0 1 0 .1 5"/>',
settings:'<path d="M3 6h7m4 0h7M3 12h3m4 0h11M3 18h11m4 0h3"/><circle cx="12" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>',
pencil:'<path d="m4 16-1 5 5-1L20 8l-4-4ZM14 6l4 4"/>',
teacher:'<path d="m2 9 10-5 10 5-10 5ZM6 11v6q6 4 12 0v-6M22 9v7"/>',
plus:'<path d="M12 4v16M4 12h16"/>',
book:'<path d="M12 7v14M12 7C9 3 5 3 2 4v14c4-1 7 0 10 3 3-3 6-4 10-3V4c-3-1-7-1-10 3Z"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>'
};
export function icon(name){if(!Object.hasOwn(paths,name))throw new Error("Ukjent HDS-ikon: "+name);return '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="'+(name==="close"?"0 0 22 22":"0 0 24 24")+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>'}
export function iconButton(name,label){const b=document.createElement("button");b.type="button";b.className="hds-icon-button";b.setAttribute("aria-label",label);b.innerHTML=icon(name);return b}
