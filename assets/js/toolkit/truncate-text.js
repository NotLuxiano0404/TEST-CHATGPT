/* utilidad: truncateText */
export const truncateText=(v,n=120)=>{const s=String(v??'');return s.length>n?s.slice(0,Math.max(0,n-1)).trimEnd()+'…':s};
