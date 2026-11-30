/* utilidad: isValidURL */
export const isValidURL=v=>{try{return ['http:','https:'].includes(new URL(v).protocol)}catch{return false}};
