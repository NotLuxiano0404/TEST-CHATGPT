/* utilidad: toMarkdownList */
export const toMarkdownList=a=>(a||[]).map(x=>'- '+String(x)).join('\n');
