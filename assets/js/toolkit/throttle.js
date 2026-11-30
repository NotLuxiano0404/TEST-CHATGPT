/* utilidad: throttle */
export const throttle=(fn,ms=200)=>{let t=0;return(...a)=>{const n=Date.now();if(n-t>=ms){t=n;return fn(...a)}}};
