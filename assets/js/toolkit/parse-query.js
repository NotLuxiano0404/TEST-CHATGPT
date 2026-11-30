/* utilidad: parseQuery */
export const parseQuery=v=>Object.fromEntries(new URLSearchParams(String(v??'').replace(/^\?/,'')));
