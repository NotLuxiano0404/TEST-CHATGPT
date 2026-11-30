/* utilidad: paginate */
export const paginate=(a,p=1,n=10)=>{n=Math.max(1,n);p=Math.max(1,p);return {items:(a||[]).slice((p-1)*n,p*n),page:p,pages:Math.ceil((a||[]).length/n),total:(a||[]).length}};
