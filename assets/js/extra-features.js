/* diez funciones autónomas para TEST-CHATGPT */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const read=(k,f)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const toast=(message)=>{let el=$('#x-toast');if(!el){el=document.createElement('div');el.id='x-toast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.append(el)}el.textContent=message;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2600)};
const panel=(id,title,body)=>{let root=document.getElementById(id);if(root)return root;root=document.createElement('section');root.className='x-panel';root.id=id;root.hidden=true;root.innerHTML='<div class="x-dialog" role="dialog" aria-modal="true" aria-labelledby="'+id+'-title"><button class="x-close x-tool-button" type="button" data-x-close aria-label="Cerrar">cerrar</button><h2 id="'+id+'-title">'+title+'</h2>'+body+'</div>';document.body.append(root);root.addEventListener('click',e=>{if(e.target===root||e.target.closest('[data-x-close]'))root.hidden=true});return root};
const open=id=>{const el=document.getElementById(id);if(el){el.hidden=false;const focus=$('input,textarea,button',el);focus?.focus()}};
const packages=$$('.package-card');
/* 1. paleta de comandos */
const command=panel('x-command','acceso rápido','<p>busca una acción o sección del sitio.</p><input id="x-command-search" type="search" placeholder="escribe para buscar..." autocomplete="off"><div class="x-list" id="x-command-list"></div>');
const commands=[['abrir catálogo',()=>$('#catalog-back')?.click()||location.hash='#catalogo'],['buscar paquetes',()=>{location.hash='#catalogo';$('#package-search')?.focus()}],['abrir laboratorio',()=>{location.hash='#ideas';$('#ideas')?.scrollIntoView({behavior:'smooth'})}],['ver favoritos',()=>{location.hash='#favoritos';$('#favoritos')?.scrollIntoView({behavior:'smooth'})}],['tomar notas',()=>open('x-notes')],['comparar paquetes',()=>open('x-compare')],['ver atajos',()=>open('x-shortcuts')],['ir al inicio',()=>window.scrollTo({top:0,behavior:'smooth'})]];
function renderCommands(q=''){const list=$('#x-command-list');list.innerHTML='';commands.filter(x=>x[0].includes(q.toLowerCase())).forEach(([name,fn])=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>{command.hidden=true;fn()};list.append(b)})}renderCommands();
$('#x-command-search').addEventListener('input',e=>renderCommands(e.target.value));
/* 2. bloc de notas local con exportación */
const notes=panel('x-notes','notas rápidas','<p>estas notas se guardan solo en este navegador.</p><textarea id="x-note-text" placeholder="escribe una nota..."></textarea><div class="x-note-status" id="x-note-status"></div><div class="x-actions"><button class="x-tool-button" id="x-note-export" type="button">exportar .txt</button><button class="x-tool-button" id="x-note-clear" type="button">borrar nota</button></div>');
const noteText=$('#x-note-text');noteText.value=read('test-chatgpt-notes','');noteText.addEventListener('input',()=>{$('#x-note-status').textContent=write('test-chatgpt-notes',noteText.value)?'guardado automáticamente':'no se pudo guardar: almacenamiento no disponible'});
$('#x-note-export').onclick=()=>download('mis-notas-test-chatgpt.txt',noteText.value,'text/plain;charset=utf-8');
$('#x-note-clear').onclick=()=>{noteText.value='';write('test-chatgpt-notes','');$('#x-note-status').textContent='nota borrada'};
function download(name,data,type){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([data],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1200)}
/* 3. comparador de paquetes */
const compare=panel('x-compare','comparar paquetes','<p>elige entre dos y cuatro paquetes de referencia. esta herramienta solo compara cantidades informativas.</p><div id="x-compare-options" class="x-list"></div><div class="x-actions"><button class="x-tool-button" id="x-compare-run" type="button">comparar selección</button></div><div id="x-compare-result" aria-live="polite"></div>');
const compareOptions=$('#x-compare-options');packages.forEach(card=>{const amount=card.dataset.amount,b=document.createElement('button');b.type='button';b.textContent=(card.querySelector('strong')?.textContent||amount+' Robux')+' — añadir/quitar';b.dataset.amount=amount;b.setAttribute('aria-pressed','false');b.onclick=()=>{const selected=read('test-chatgpt-compare',[]);const next=selected.includes(amount)?selected.filter(x=>x!==amount):selected.length<4?[...selected,amount]:selected;b.setAttribute('aria-pressed',String(next.includes(amount)));write('test-chatgpt-compare',next);b.textContent=(card.querySelector('strong')?.textContent||amount+' Robux')+(next.includes(amount)?' — seleccionado':' — añadir/quitar')};compareOptions.append(b)});
$('#x-compare-run').onclick=()=>{const selected=read('test-chatgpt-compare',[]);if(selected.length<2){toast('elige al menos dos paquetes');return}const table=document.createElement('table');table.className='x-compare-table';table.innerHTML='<thead><tr><th>dato</th>'+selected.map(()=>'<th>paquete</th>').join('')+'</tr></thead><tbody><tr><th>cantidad</th>'+selected.map(x=>'<td>'+Number(x).toLocaleString('es-CO')+' Robux</td>').join('')+'</tr><tr><th>categoría</th>'+selected.map(x=>'<td>'+(packages.find(c=>c.dataset.amount===x)?.querySelector('.package-tag')?.textContent||'referencia')+'</td>').join('')+'</tr></tbody>';$('#x-compare-result').replaceChildren(table)};
/* 4. indicador de lectura */
const progress=document.createElement('div');progress.id='x-progress';progress.innerHTML='<span></span>';document.body.append(progress);
const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;$('#x-progress span').style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%'};
addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
/* 5. volver arriba */
const fab=document.createElement('div');fab.className='x-fab';fab.innerHTML='<button type="button" id="x-notes-open">notas</button><button type="button" id="x-compare-open">comparar</button><button type="button" id="x-top" aria-label="volver arriba">↑ arriba</button>';document.body.append(fab);
$('#x-notes-open').onclick=()=>open('x-notes');$('#x-compare-open').onclick=()=>open('x-compare');$('#x-top').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
/* 6. contador de visitas consecutivas */
const today=new Date().toLocaleDateString('en-CA');const visit=read('test-chatgpt-visit',{last:'',streak:0,total:0});
if(visit.last!==today){const yesterday=new Date(Date.now()-86400000).toLocaleDateString('en-CA');visit.streak=visit.last===yesterday?visit.streak+1:1;visit.last=today;visit.total=(visit.total||0)+1;write('test-chatgpt-visit',visit)}
const streak=document.createElement('div');streak.className='x-streak';streak.textContent='racha de visitas: '+visit.streak+' día(s) · visitas registradas: '+visit.total;const hero=$('.hero-copy');if(hero)hero.append(streak);
/* 7. ayuda de atajos */
const shortcuts=panel('x-shortcuts','atajos de teclado','<div class="x-list"><div>ctrl / ⌘ + k — abrir acceso rápido</div><div>/ — enfocar búsqueda del catálogo</div><div>esc — cerrar ventanas</div><div>alt + n — abrir notas</div><div>alt + c — abrir comparador</div></div>');
/* 8. avisos accesibles */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='export-favorites'||b.id==='export-saved-ideas')toast('se está preparando tu archivo de respaldo');});
/* 9. actividad local resumida */
const activity=read('test-chatgpt-activity',{opened:0,last:null});activity.opened++;activity.last=new Date().toISOString();write('test-chatgpt-activity',activity);
const activityButton=document.createElement('button');activityButton.type='button';activityButton.className='x-tool-button';activityButton.textContent='mi actividad';activityButton.style.margin='12px 0';activityButton.onclick=()=>toast('visitas a esta sesión del sitio: '+activity.opened+' · último registro: '+new Date(activity.last).toLocaleString());if(hero)hero.append(activityButton);
/* 10. instalación y modo sin conexión */
if('serviceWorker' in navigator && location.protocol.startsWith('http')){addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').then(()=>toast('modo sin conexión preparado')).catch(()=>{}))}
document.addEventListener('keydown',e=>{const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'');if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open('x-command');$('#x-command-search').value='';renderCommands()}else if(e.key==='Escape'){$$('.x-panel').forEach(p=>p.hidden=true)}else if(e.altKey&&e.key.toLowerCase()==='n'){e.preventDefault();open('x-notes')}else if(e.altKey&&e.key.toLowerCase()==='c'){e.preventDefault();open('x-compare')}else if(e.key==='?'&&!typing){open('x-shortcuts')}});
const shortcutLink=document.createElement('button');shortcutLink.type='button';shortcutLink.className='x-tool-button';shortcutLink.textContent='atajos';shortcutLink.style.margin='12px 8px';shortcutLink.onclick=()=>open('x-shortcuts');if(hero)hero.append(shortcutLink);
})();
