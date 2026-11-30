/* utilidad: safeFilename */
export const safeFilename=v=>String(v??'archivo').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9._-]+/gi,'-').replace(/^-+|-+$/g,'').slice(0,100)||'archivo';
