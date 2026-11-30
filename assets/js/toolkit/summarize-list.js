/* utilidad: summarizeList */
export const summarizeList=a=>({total:(a||[]).length,first:(a||[])[0]??null,last:(a||[]).at(-1)??null,unique:new Set(a||[]).size});
