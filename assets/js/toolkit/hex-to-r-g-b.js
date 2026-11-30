/* utilidad: hexToRGB */
export const hexToRGB=v=>{const s=String(v).replace('#','');if(!/^(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(s))return null;const h=s.length===3?[...s].map(x=>x+x).join(''):s;return {r:parseInt(h.slice(0,2),16),g:parseInt(h.slice(2,4),16),b:parseInt(h.slice(4,6),16)}};
