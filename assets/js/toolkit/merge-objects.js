/* utilidad: mergeObjects */
export const mergeObjects=(...a)=>Object.assign({},...a.filter(x=>x&&typeof x==='object'));
