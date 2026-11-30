/* utilidad: storageUsage */
export const storageUsage=()=>{try{let n=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);n+=(k?.length||0)+(localStorage.getItem(k)?.length||0)}return n*2}catch{return 0}};
