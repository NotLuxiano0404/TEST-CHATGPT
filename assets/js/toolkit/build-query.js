/* utilidad: buildQuery */
export const buildQuery=v=>new URLSearchParams(Object.entries(v||{}).filter(([,x])=>x!=null).map(([k,x])=>[k,String(x)])).toString();
