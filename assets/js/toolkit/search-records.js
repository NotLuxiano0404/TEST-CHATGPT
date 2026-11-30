/* utilidad: searchRecords */
export const searchRecords=(a,q,keys)=>{q=String(q??'').toLowerCase();return (a||[]).filter(x=>(keys||Object.keys(x||{})).some(k=>String(x?.[k]??'').toLowerCase().includes(q)))};
