/* utilidad: formatCurrency */
export const formatCurrency=(v,c='COP',l='es-CO')=>new Intl.NumberFormat(l,{style:'currency',currency:c}).format(Number(v)||0);
