/* utilidad: countWords */
export const countWords=v=>(String(v??'').trim().match(/\S+/g)||[]).length;
