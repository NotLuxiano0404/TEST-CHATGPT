/* utilidad: formatDuration */
export const formatDuration=v=>{const n=Math.max(0,Math.floor(Number(v)||0));return [Math.floor(n/3600),Math.floor(n%3600/60),n%60].map(x=>String(x).padStart(2,'0')).join(':')};
