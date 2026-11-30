/* utilidad: safeStorageGet */
export const safeStorageGet=(k,f=null)=>{try{const v=localStorage.getItem(k);return v===null?f:JSON.parse(v)}catch{return f}};
