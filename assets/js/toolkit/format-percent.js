/* utilidad: formatPercent */
export const formatPercent=(v,l='es-CO')=>new Intl.NumberFormat(l,{style:'percent',maximumFractionDigits:1}).format(Number(v)||0);
