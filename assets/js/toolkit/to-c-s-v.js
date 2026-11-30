/* utilidad: toCSV */
export const toCSV=a=>{if(!Array.isArray(a)||!a.length)return '';const k=[...new Set(a.flatMap(x=>Object.keys(x||{})))],q=v=>'\"'+String(v??'').replace(/\"/g,'\"\"')+'\"';return [k.map(q).join(','),...a.map(r=>k.map(x=>q(r?.[x])).join(','))].join('\n')};
