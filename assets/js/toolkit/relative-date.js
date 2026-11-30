/* utilidad: relativeDate */
export const relativeDate=v=>{const d=Math.round((new Date(v).getTime()-Date.now())/86400000);return new Intl.RelativeTimeFormat('es',{numeric:'auto'}).format(d,'day')};
