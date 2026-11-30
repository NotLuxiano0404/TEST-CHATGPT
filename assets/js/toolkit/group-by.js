/* utilidad: groupBy */
export const groupBy=(a,k)=>{const o={};for(const x of a||[])(o[String(x?.[k]??'sin categoría')]??=[]).push(x);return o};
