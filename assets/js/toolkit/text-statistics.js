/* utilidad: textStatistics */
export const textStatistics=v=>{const s=String(v??'');return {characters:s.length,noSpaces:s.replace(/\s/g,'').length,words:(s.trim().match(/\S+/g)||[]).length,lines:s?s.split(/\r?\n/).length:0}};
