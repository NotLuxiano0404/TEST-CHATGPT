/* utilidad: parseCSV */
export const parseCSV=v=>{const o=[];let r=[],c='',q=false;for(let i=0;i<String(v).length;i++){const x=v[i];if(x==='\"'&&q&&v[i+1]==='\"'){c+='\"';i++}else if(x==='\"')q=!q;else if(x===','&&!q){r.push(c);c=''}else if((x==='\n'||x==='\r')&&!q){if(x==='\r'&&v[i+1]==='\n')i++;r.push(c);o.push(r);r=[];c=''}else c+=x}if(c||r.length){r.push(c);o.push(r)}return o};
