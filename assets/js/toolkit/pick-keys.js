/* utilidad: pickKeys */
export const pickKeys=(o,k)=>Object.fromEntries((k||[]).filter(x=>Object.hasOwn(o||{},x)).map(x=>[x,o[x]]));
