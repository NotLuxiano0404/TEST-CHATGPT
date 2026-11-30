/* segundo paquete de herramientas locales para TEST-CHATGPT */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const load=(k,f)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const id=()=>globalThis.crypto?.randomUUID?.()||('x2-'+Date.now()+'-'+Math.random().toString(36).slice(2));
const el=(tag,props={},text='')=>{const n=document.createElement(tag);Object.entries(props).forEach(([k,v])=>n.setAttribute(k,v));n.textContent=text;return n};
const shell=document.createElement('div');shell.className='x2-dock';shell.innerHTML='<button type="button" data-x2="tasks">tareas</button><button type="button" data-x2="books">cuadernos</button><button type="button" data-x2="timer">temporizador</button><button type="button" data-x2="dashboard">panel</button>';document.body.append(shell);
const makePanel=(key,title,description)=>{const root=document.createElement('section');root.className='x2-overlay';root.id='x2-'+key;root.hidden=true;root.innerHTML='<div class="x2-dialog" role="dialog" aria-modal="true" aria-labelledby="x2-'+key+'-title"><button type="button" class="x2-close" data-x2-close>cerrar</button><h2 id="x2-'+key+'-title">'+title+'</h2><p>'+description+'</p><div class="x2-content"></div></div>';document.body.append(root);root.addEventListener('click',e=>{if(e.target===root||e.target.closest('[data-x2-close]'))root.hidden=true});return $('.x2-content',root)};
const panels={};const add=(key,title,desc)=>panels[key]=makePanel(key,title,desc);
const open=key=>{const root=$('#x2-'+key);if(root){root.hidden=false;$('.x2-content',root)?.querySelector('input,textarea,button,select')?.focus()}};
const notice=msg=>{let n=$('#x2-notice');if(!n){n=el('div',{id:'x2-notice','role':'status','aria-live':'polite'});document.body.append(n)}n.textContent=msg;n.classList.add('visible');clearTimeout(notice.t);notice.t=setTimeout(()=>n.classList.remove('visible'),2600)};
const download=(name,value,type)=>{const a=el('a');const u=URL.createObjectURL(new Blob([value],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1200)};
/* 1. tablero de tareas */
add('tasks','tablero de tareas','Crea una lista personal. Los datos permanecen en este navegador.');
const taskInput=el('input',{type:'text',maxlength:'120',placeholder:'escribe una tarea...','aria-label':'nueva tarea'});
const taskAdd=el('button',{type:'button',class:'x2-action'},'añadir tarea');
const taskList=el('div',{class:'x2-stack','aria-live':'polite'});
panels.tasks.append(taskInput,taskAdd,taskList);
function drawTasks(){taskList.replaceChildren();const tasks=load('test-chatgpt-v2-tasks',[]);if(!tasks.length)taskList.append(el('p',{},'todavía no hay tareas.'));tasks.forEach(t=>{const row=el('div',{class:'x2-task'}),check=el('input',{type:'checkbox','aria-label':'marcar tarea'});check.checked=t.done;check.addEventListener('change',()=>{const a=load('test-chatgpt-v2-tasks',[]),v=a.find(x=>x.id===t.id);if(v)v.done=check.checked;save('test-chatgpt-v2-tasks',a);drawTasks()});const label=el('span',{class:t.done?'done':''},t.title),del=el('button',{type:'button',class:'x2-mini'},'eliminar');del.onclick=()=>{save('test-chatgpt-v2-tasks',load('test-chatgpt-v2-tasks',[]).filter(x=>x.id!==t.id));drawTasks()};row.append(check,label,del);taskList.append(row)})}
taskAdd.onclick=()=>{const title=taskInput.value.trim();if(!title){notice('escribe una tarea primero');return}const tasks=load('test-chatgpt-v2-tasks',[]);tasks.unshift({id:id(),title,done:false,created:new Date().toISOString()});if(save('test-chatgpt-v2-tasks',tasks)){taskInput.value='';drawTasks()}else notice('no hay espacio disponible para guardar')};drawTasks();
/* 2. cuadernos múltiples */
add('books','cuadernos personales','Crea varios cuadernos independientes con guardado automático y exportación.');
const bookSelect=el('select',{'aria-label':'seleccionar cuaderno'}),bookTitle=el('input',{maxlength:'50',placeholder:'nombre del cuaderno','aria-label':'nombre del cuaderno'}),bookText=el('textarea',{placeholder:'escribe aquí tus apuntes...','aria-label':'contenido del cuaderno'}),bookStatus=el('p',{class:'x2-muted'}),bookNew=el('button',{type:'button',class:'x2-action'},'nuevo cuaderno'),bookDelete=el('button',{type:'button',class:'x2-action'},'eliminar cuaderno'),bookExport=el('button',{type:'button',class:'x2-action'},'exportar cuaderno');
panels.books.append(bookSelect,bookTitle,bookText,bookStatus,bookNew,bookDelete,bookExport);
let books=load('test-chatgpt-v2-books',[{id:'main',title:'mi primer cuaderno',text:''}]),activeBook=load('test-chatgpt-v2-active','main');if(!Array.isArray(books)||!books.length)books=[{id:'main',title:'mi primer cuaderno',text:''}];
function currentBook(){return books.find(b=>b.id===activeBook)||books[0]}
function drawBooks(){bookSelect.replaceChildren();books.forEach(b=>bookSelect.append(el('option',{value:b.id},b.title)));if(!books.some(b=>b.id===activeBook))activeBook=books[0].id;bookSelect.value=activeBook;const b=currentBook();bookTitle.value=b.title;bookText.value=b.text}
function saveBooks(){save('test-chatgpt-v2-books',books);save('test-chatgpt-v2-active',activeBook);bookStatus.textContent='guardado localmente'}
bookSelect.onchange=()=>{activeBook=bookSelect.value;drawBooks()};bookTitle.oninput=()=>{currentBook().title=bookTitle.value;saveBooks();const opt=$('option:checked',bookSelect);if(opt)opt.textContent=bookTitle.value||'sin título'};bookText.oninput=()=>{currentBook().text=bookText.value;saveBooks()};
bookNew.onclick=()=>{const b={id:id(),title:'cuaderno nuevo',text:''};books.push(b);activeBook=b.id;saveBooks();drawBooks();bookTitle.focus()};
bookDelete.onclick=()=>{if(books.length===1){notice('conserva al menos un cuaderno');return}books=books.filter(b=>b.id!==activeBook);activeBook=books[0].id;saveBooks();drawBooks()};
bookExport.onclick=()=>{const b=currentBook();download((b.title||'cuaderno').replace(/[^a-z0-9-_]/gi,'_')+'.txt',b.text,'text/plain;charset=utf-8')};drawBooks();
/* 3. temas visuales */
add('themes','temas visuales','Cambia el acento de los paneles adicionales. La elección se recuerda en este dispositivo.');
const themeChoices=el('div',{class:'x2-theme-options'});
[['rosa','rosa clásico'],['azul','azul nocturno'],['menta','menta suave'],['ámbar','ámbar cálido']].forEach(([key,label])=>{const b=el('button',{type:'button',class:'x2-action','data-theme':key},label);b.onclick=()=>{document.documentElement.dataset.x2Theme=key;save('test-chatgpt-v2-theme',key);notice('tema aplicado')};themeChoices.append(b)});panels.themes.append(themeChoices);document.documentElement.dataset.x2Theme=load('test-chatgpt-v2-theme','rosa');
/* 4. historial de búsqueda del catálogo */
add('history','historial de búsqueda','Guarda las últimas consultas hechas en el buscador del catálogo.');
const historyList=el('div',{class:'x2-stack'}),historyClear=el('button',{type:'button',class:'x2-action'},'limpiar historial');panels.history.append(historyList,historyClear);
function drawHistory(){historyList.replaceChildren();const items=load('test-chatgpt-v2-searches',[]);if(!items.length)historyList.append(el('p',{},'aún no hay búsquedas registradas.'));items.forEach(q=>{const b=el('button',{type:'button',class:'x2-row'},q);b.onclick=()=>{const input=$('#package-search');if(input){input.value=q;input.dispatchEvent(new Event('input',{bubbles:true}));input.focus()}$('#x2-history').hidden=true};historyList.append(b)})}
const searchInput=$('#package-search');searchInput?.addEventListener('change',()=>{const q=searchInput.value.trim();if(!q)return;let a=load('test-chatgpt-v2-searches',[]).filter(x=>x!==q);a.unshift(q);save('test-chatgpt-v2-searches',a.slice(0,20))});
historyClear.onclick=()=>{save('test-chatgpt-v2-searches',[]);drawHistory()};drawHistory();
/* 5. marcadores de posición de lectura */
add('marks','marcadores de lectura','Guarda posiciones de la página para volver a ellas después.');
const markName=el('input',{maxlength:'60',placeholder:'nombre del marcador'}),markAdd=el('button',{type:'button',class:'x2-action'},'guardar posición actual'),markList=el('div',{class:'x2-stack'});panels.marks.append(markName,markAdd,markList);
function drawMarks(){markList.replaceChildren();const marks=load('test-chatgpt-v2-marks',[]);if(!marks.length)markList.append(el('p',{},'no hay posiciones guardadas.'));marks.forEach(m=>{const row=el('div',{class:'x2-task'}),go=el('button',{type:'button',class:'x2-row'},m.name+' · '+new Date(m.date).toLocaleDateString()),del=el('button',{type:'button',class:'x2-mini'},'quitar');go.onclick=()=>{window.scrollTo({top:m.y,behavior:'smooth'});$('#x2-marks').hidden=true};del.onclick=()=>{save('test-chatgpt-v2-marks',load('test-chatgpt-v2-marks',[]).filter(x=>x.id!==m.id));drawMarks()};row.append(go,del);markList.append(row)})}
markAdd.onclick=()=>{const a=load('test-chatgpt-v2-marks',[]);a.unshift({id:id(),name:markName.value.trim()||'posición guardada',y:scrollY,date:new Date().toISOString()});save('test-chatgpt-v2-marks',a.slice(0,30));markName.value='';drawMarks()};drawMarks();
/* 6. temporizador de concentración */
add('timer','temporizador de concentración','Configura una sesión de enfoque. El contador funciona mientras la página está abierta.');
const timerMinutes=el('input',{type:'number',min:'1',max:'180',value:'25','aria-label':'minutos de concentración'}),timerDisplay=el('strong',{class:'x2-timer'},'25:00'),timerStart=el('button',{type:'button',class:'x2-action'},'iniciar'),timerReset=el('button',{type:'button',class:'x2-action'},'reiniciar');panels.timer.append(timerMinutes,timerDisplay,timerStart,timerReset);
let remaining=1500,tick=null;function showTime(){timerDisplay.textContent=Math.floor(remaining/60).toString().padStart(2,'0')+':'+(remaining%60).toString().padStart(2,'0')}
timerMinutes.onchange=()=>{if(tick)return;remaining=Math.max(60,Math.min(10800,Number(timerMinutes.value||25)*60));timerMinutes.value=Math.round(remaining/60);showTime()};
timerStart.onclick=()=>{if(tick){clearInterval(tick);tick=null;timerStart.textContent='reanudar';return}timerStart.textContent='pausar';tick=setInterval(()=>{remaining--;showTime();if(remaining<=0){clearInterval(tick);tick=null;timerStart.textContent='iniciar';notice('sesión de concentración completada')}},1000)};
timerReset.onclick=()=>{clearInterval(tick);tick=null;remaining=Math.max(60,Math.min(10800,Number(timerMinutes.value||25)*60));timerStart.textContent='iniciar';showTime()};showTime();
/* 7. descubrimiento aleatorio de paquetes de referencia */
add('random','descubrimiento aleatorio','Selecciona una ficha del catálogo de forma aleatoria. Solo muestra información de referencia.');
const randomPick=el('button',{type:'button',class:'x2-action'},'elegir una ficha'),randomResult=el('p',{class:'x2-random-result','aria-live':'polite'},'pulsa para descubrir una ficha.');panels.random.append(randomPick,randomResult);
randomPick.onclick=()=>{const cards=$$('.package-card');if(!cards.length){randomResult.textContent='no hay fichas disponibles';return}const card=cards[Math.floor(Math.random()*cards.length)];randomResult.textContent=card.querySelector('strong')?.textContent||card.dataset.amount+' Robux';card.scrollIntoView({behavior:'smooth',block:'center'});card.classList.add('x2-highlight');setTimeout(()=>card.classList.remove('x2-highlight'),1800)};
/* 8. glosario consultable desde archivo JSON */
add('glossary','glosario del proyecto','Busca términos y definiciones incluidas en un archivo independiente.');
const glossarySearch=el('input',{type:'search',placeholder:'buscar término...','aria-label':'buscar término'}),glossaryList=el('div',{class:'x2-stack','aria-live':'polite'});panels.glossary.append(glossarySearch,glossaryList);
let glossary=[];function drawGlossary(){const q=glossarySearch.value.toLowerCase().trim();glossaryList.replaceChildren();const found=glossary.filter(x=>(x.term+' '+x.definition).toLowerCase().includes(q));if(!found.length)glossaryList.append(el('p',{},'no se encontraron términos.'));found.forEach(x=>{const box=el('article',{class:'x2-definition'});box.append(el('strong',{},x.term),el('p',{},x.definition));glossaryList.append(box)})}
glossarySearch.oninput=drawGlossary;fetch('./data/glossary.json').then(r=>{if(!r.ok)throw Error('glosario no disponible');return r.json()}).then(v=>{glossary=v.terms||[];drawGlossary()}).catch(()=>{glossary=[{term:'caché',definition:'copia local temporal de recursos para acelerar cargas o habilitar acceso sin conexión.'},{term:'PWA',definition:'aplicación web progresiva que puede ofrecer instalación y funciones adicionales del navegador.'},{term:'localStorage',definition:'almacenamiento del navegador para datos pequeños que permanecen entre visitas.'}];drawGlossary()});
/* 9. panel de métricas locales */
add('dashboard','panel de actividad','Resumen calculado en el navegador. No se transmite a un servidor.');
const dash=el('div',{class:'x2-metrics'});panels.dashboard.append(dash);
function drawDashboard(){const fav=load('afterstore-favorites',[]),ideas=load('afterstore-saved-ideas',[]),tasks=load('test-chatgpt-v2-tasks',[]),books=load('test-chatgpt-v2-books',[]),searches=load('test-chatgpt-v2-searches',[]),visits=load('test-chatgpt-visit',{total:0});const metrics=[['ideas guardadas',Array.isArray(ideas)?ideas.length:0],['tareas pendientes',tasks.filter(x=>!x.done).length],['cuadernos',books.length],['búsquedas recientes',searches.length],['visitas registradas',visits.total||0],['favoritos',Array.isArray(fav)?fav.length:'—']];dash.replaceChildren();metrics.forEach(([label,value])=>{const card=el('div',{class:'x2-metric'});card.append(el('strong',{},String(value)),el('span',{},label));dash.append(card)})}
panels.dashboard.append(el('button',{type:'button',class:'x2-action'},'actualizar resumen'));$('.x2-action:last-child',panels.dashboard).onclick=drawDashboard;drawDashboard();
/* 10. copia de seguridad e importación de las nuevas herramientas */
add('backup','respaldo de herramientas','Exporta o restaura tareas, cuadernos, tema, búsquedas y marcadores. No reemplaza tus favoritos.');
const backupExport=el('button',{type:'button',class:'x2-action'},'exportar respaldo'),backupInput=el('input',{type:'file',accept:'application/json','.aria-label':'seleccionar respaldo'}),backupImport=el('button',{type:'button',class:'x2-action'},'importar respaldo'),backupStatus=el('p',{class:'x2-muted','aria-live':'polite'});panels.backup.append(backupExport,backupInput,backupImport,backupStatus);
const keys=['test-chatgpt-v2-tasks','test-chatgpt-v2-books','test-chatgpt-v2-active','test-chatgpt-v2-theme','test-chatgpt-v2-searches','test-chatgpt-v2-marks'];
backupExport.onclick=()=>{const payload={format:'test-chatgpt-tools-backup',version:1,created:new Date().toISOString(),data:Object.fromEntries(keys.map(k=>[k,load(k,null)]))};download('test-chatgpt-herramientas.json',JSON.stringify(payload,null,2),'application/json')};
backupImport.onclick=async()=>{const file=backupInput.files?.[0];if(!file){backupStatus.textContent='selecciona primero un archivo JSON';return}try{const data=JSON.parse(await file.text());if(data.format!=='test-chatgpt-tools-backup'||data.version!==1||!data.data||typeof data.data!=='object')throw Error('formato no reconocido');for(const k of keys)if(Object.hasOwn(data.data,k))save(k,data.data[k]);books=load('test-chatgpt-v2-books',books);activeBook=load('test-chatgpt-v2-active',activeBook);drawTasks();drawBooks();drawHistory();drawMarks();document.documentElement.dataset.x2Theme=load('test-chatgpt-v2-theme','rosa');backupStatus.textContent='respaldo importado correctamente'}catch(e){backupStatus.textContent='no se pudo importar: '+e.message}};
/* enlaces de acceso y controles */
const links=[['themes','temas'],['history','búsquedas'],['marks','marcadores'],['random','azar'],['glossary','glosario'],['backup','respaldo']];
links.forEach(([key,label])=>{const b=el('button',{type:'button','data-x2':key},label);shell.append(b)});
shell.addEventListener('click',e=>{const b=e.target.closest('[data-x2]');if(b)open(b.dataset.x2)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$$('.x2-overlay').forEach(p=>p.hidden=true)});
})();
