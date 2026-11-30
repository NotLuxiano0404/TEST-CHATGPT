/* utilidad: safeJSONParse */
export const safeJSONParse=(v,f=null)=>{try{return JSON.parse(v)}catch{return f}};
