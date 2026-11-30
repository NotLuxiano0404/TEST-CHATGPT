/* ideas desde JSON: render seguro y delegación de eventos */
const grid=document.getElementById('ideas-grid'),search=document.getElementById('ideas-search');
const count=document.getElementById('ideas-count'),empty=document.getElementById('ideas-empty');
const savedCount=document.getElementById('ideas-saved-count'),filters=[...document.querySelectorAll('[data-idea-filter]')];
if(grid&&search){
 const response=await fetch(new URL('../../data/ideas.json',import.meta.url));
 if(!response.ok)throw Error('No se pudo cargar el catálogo');
 const data=await response.json();if(!Array.isArray(data)||data.length!==300)throw Error('Catálogo inválido');
 let saved=new Set();try{const old=JSON.parse(localStorage.getItem('afterstore-saved-ideas')||'[]');if(Array.isArray(old))saved=new Set(old);const ids=JSON.parse(localStorage.getItem('test-chatgpt-ideas-v2')||'[]');if(Array.isArray(ids))ids.forEach(x=>saved.add(String(x)))}catch{}
 let active='all';const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const cards=data.map(item=>{const card=document.createElement('article');card.className='idea-card';card.dataset.ideaCategory=item.category;card.dataset.ideaId=item.id;
 const n=document.createElement('span');n.className='idea-number';n.textContent=String(item.id).padStart(3,'0');
 const c=document.createElement('span');c.className='idea-category';c.textContent=item.categoryLabel;
 const h=document.createElement('h3');h.textContent=item.title;const p=document.createElement('p');p.textContent=item.description;
 const btn=document.createElement('button');btn.type='button';btn.className='idea-save';btn.dataset.ideaSave='';btn.setAttribute('aria-pressed',String(saved.has(item.title)||saved.has(String(item.id))));btn.textContent=btn.getAttribute('aria-pressed')==='true'?'★ guardada':'☆ guardar idea';card.append(n,c,h,p,btn);return card});
 grid.replaceChildren(...cards);
 const persist=()=>{try{localStorage.setItem('test-chatgpt-ideas-v2',JSON.stringify([...saved]));localStorage.setItem('afterstore-saved-ideas',JSON.stringify(data.filter(x=>saved.has(x.title)||saved.has(String(x.id))).map(x=>x.title)))}catch{}};
 const sync=()=>{cards.forEach(card=>{const item=data[Number(card.dataset.ideaId)-1],btn=card.querySelector('.idea-save'),yes=saved.has(item.title)||saved.has(String(item.id));btn.setAttribute('aria-pressed',String(yes));btn.textContent=yes?'★ guardada':'☆ guardar idea'});savedCount.textContent=saved.size+' ideas guardadas en este dispositivo'};
 const filter=()=>{const q=norm(search.value);let visible=0;cards.forEach(card=>{const yes=(active==='all'||card.dataset.ideaCategory===active)&&(!q||norm(card.textContent).includes(q));card.hidden=!yes;if(yes)visible++});count.textContent=visible+' de '+cards.length+' propuestas';empty.hidden=visible>0};
 grid.addEventListener('click',e=>{const btn=e.target.closest('[data-idea-save]');if(!btn)return;const item=data[Number(btn.closest('.idea-card').dataset.ideaId)-1],id=String(item.id);if(saved.has(item.title)||saved.has(id)){saved.delete(item.title);saved.delete(id)}else saved.add(id);persist();sync()});
 search.addEventListener('input',filter);
 filters.forEach(btn=>btn.addEventListener('click',()=>{active=btn.dataset.ideaFilter;filters.forEach(x=>{const on=x===btn;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});filter()}));
 document.getElementById('export-saved-ideas')?.addEventListener('click',()=>{const chosen=data.filter(x=>saved.has(x.title)||saved.has(String(x.id)));const blob=new Blob([JSON.stringify({format:'test-chatgpt-ideas',version:2,ideas:chosen},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='ideas-guardadas.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
 document.getElementById('clear-saved-ideas')?.addEventListener('click',()=>{saved.clear();persist();sync()});sync();filter();
}