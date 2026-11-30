/* utilidad: chunkArray */
export const chunkArray=(a,n=10)=>{const o=[];n=Math.max(1,n);for(let i=0;i<(a||[]).length;i+=n)o.push(a.slice(i,i+n));return o};
