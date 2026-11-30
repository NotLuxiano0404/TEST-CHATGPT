/* utilidad: formatNumber */
export const formatNumber=(v,l='es-CO')=>new Intl.NumberFormat(l).format(Number(v)||0);
