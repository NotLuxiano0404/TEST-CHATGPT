/* utilidad: readingTime */
export const readingTime=v=>Math.max(1,Math.ceil((String(v??'').trim().match(/\S+/g)||[]).length/200));
