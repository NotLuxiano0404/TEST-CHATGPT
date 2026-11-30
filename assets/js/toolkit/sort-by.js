/* utilidad: sortBy */
export const sortBy=(a,k,d='asc')=>[...(a||[])].sort((x,y)=>{const p=x?.[k],q=y?.[k],v=typeof p==='number'&&typeof q==='number'?p-q:String(p??'').localeCompare(String(q??''),'es');return d==='desc'?-v:v});
