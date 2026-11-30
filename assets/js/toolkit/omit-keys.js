/* utilidad: omitKeys */
export const omitKeys=(o,k)=>Object.fromEntries(Object.entries(o||{}).filter(([x])=>!(k||[]).includes(x)));
