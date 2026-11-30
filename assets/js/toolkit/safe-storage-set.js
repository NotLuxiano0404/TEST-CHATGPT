/* utilidad: safeStorageSet */
export const safeStorageSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
