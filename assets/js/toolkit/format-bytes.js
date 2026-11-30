/* utilidad: formatBytes */
export const formatBytes=v=>{let n=Math.max(0,Number(v)||0),u=['B','KB','MB','GB'],i=0;while(n>=1024&&i<3){n/=1024;i++}return n.toFixed(i?1:0)+' '+u[i]};
