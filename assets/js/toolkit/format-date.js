/* utilidad: formatDate */
export const formatDate=(v,l='es-CO')=>new Intl.DateTimeFormat(l,{dateStyle:'medium'}).format(new Date(v));
