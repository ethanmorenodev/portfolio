
(()=>{'use strict';
const $=s=>document.querySelector(s);
const imageModal=$('#imageModal'),image=$('#modalImage'),imageCaption=$('#modalCaption'),imageClose=$('#modalClose');
const terminal=$('#terminalModal'),terminalInput=$('#terminalInput'),terminalOutput=$('#terminalOutput');
let focusBefore=null;
function lock(){document.body.style.overflow='hidden'}
function unlock(){document.body.style.overflow=''}
function closeImage(){imageModal.hidden=true;image.removeAttribute('src');unlock();focusBefore?.focus()}
document.querySelectorAll('.zoomable').forEach(el=>el.addEventListener('click',()=>{focusBefore=el;image.src=el.dataset.src;image.alt=el.querySelector('img')?.alt||'Imagen ampliada';imageCaption.textContent=el.dataset.caption||'';imageModal.hidden=false;lock();imageClose.focus()}));
imageClose.addEventListener('click',closeImage);imageModal.addEventListener('click',e=>{if(e.target===imageModal)closeImage()});
function openTerminal(){focusBefore=document.activeElement;terminal.hidden=false;lock();terminalInput.focus()}
function closeTerminal(){terminal.hidden=true;unlock();focusBefore?.focus()}
if(terminal){$('#terminalClose').addEventListener('click',closeTerminal);terminal.addEventListener('click',e=>{if(e.target===terminal)closeTerminal()});}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(!palette?.hidden)return;if(!imageModal.hidden)closeImage();else if(terminal&&!terminal.hidden)closeTerminal()}
 if(e.key==='Tab'&&!imageModal.hidden){e.preventDefault();imageClose.focus()}
 if(e.key==='Tab'&&terminal&&!terminal.hidden){const els=[$('#terminalClose'),terminalInput,$('#terminalForm button')],i=els.indexOf(document.activeElement);if(e.shiftKey&&i===0){e.preventDefault();els[2].focus()}else if(!e.shiftKey&&i===2){e.preventDefault();els[0].focus()}}
});
const answers={help:'help, about, projects, skills, contact, github, cv, clear',about:'Ethan Moreno · Desarrollo de software, sistemas e IA aplicada.',projects:'ProjectVTT · Gremio Fuego y Acero · Prácticas de sistemas.',skills:'Windows, Linux, virtualización, HTML/CSS/JS, Python y C# con certificación Foundational, herramientas de IA.',contact:'ethan.moreno.dev@gmail.com',github:'github.com/ethanmorenodev',cv:'CV_Ethan_Moreno.pdf'};
function line(t,cls){const div=document.createElement('div');div.textContent=t;if(cls)div.className=cls;terminalOutput.appendChild(div);terminalOutput.scrollTop=terminalOutput.scrollHeight}
$('#terminalForm')?.addEventListener('submit',e=>{e.preventDefault();const cmd=terminalInput.value.trim().toLowerCase();terminalInput.value='';if(!cmd)return;if(cmd==='clear'){terminalOutput.textContent='';return}line('$ '+cmd,'cmd');line(answers[cmd]||'Comando desconocido. Escribe help.',answers[cmd]?'':'error')});
// Ctrl/⌘ + K now opens a searchable command palette. Alt+T retains the terminal.
// V9 orbital navigation: pointer handling is isolated to the drag surface,
// so links remain normal links and cannot be hijacked by pointer capture.
const sphereTrack=$('#sphereTrack'),sphereDrag=$('#sphereDrag'),sphereToggle=$('#sphereToggle'),sphereReset=$('#sphereReset');
if(sphereTrack&&sphereDrag&&sphereToggle&&sphereReset){
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let rx=-18,ry=25,dragging=false,paused=reduced.matches,previousTime=0,visible=true;
 let pointerX=0,pointerY=0;
 const render=()=>{sphereTrack.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`};
 const sync=()=>{sphereToggle.textContent=paused?'▶':'Ⅱ';sphereToggle.setAttribute('aria-pressed',String(paused));sphereToggle.setAttribute('aria-label',paused?'Reanudar rotación':'Pausar rotación')};
 sphereDrag.addEventListener('pointerdown',e=>{
   if(e.pointerType==='mouse'&&e.button!==0)return;
   dragging=true;pointerX=e.clientX;pointerY=e.clientY;
   sphereDrag.setPointerCapture(e.pointerId);
 });
 sphereDrag.addEventListener('pointermove',e=>{
   if(!dragging)return;
   const dx=e.clientX-pointerX,dy=e.clientY-pointerY;
   ry+=dx*.58;rx=Math.max(-70,Math.min(70,rx-dy*.58));
   pointerX=e.clientX;pointerY=e.clientY;render();
 });
 const stopDrag=()=>{dragging=false;previousTime=0};
 sphereDrag.addEventListener('pointerup',stopDrag);
 sphereDrag.addEventListener('pointercancel',stopDrag);
 sphereDrag.addEventListener('lostpointercapture',stopDrag);
 sphereDrag.addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='ArrowUp'||e.key==='ArrowDown'){
     e.preventDefault();paused=true;
     if(e.key==='ArrowLeft')ry-=15;
     if(e.key==='ArrowRight')ry+=15;
     if(e.key==='ArrowUp')rx=Math.max(-70,rx-15);
     if(e.key==='ArrowDown')rx=Math.min(70,rx+15);
     sync();render();
   }
 });
 sphereToggle.addEventListener('click',()=>{paused=!paused;sync()});
 sphereReset.addEventListener('click',()=>{rx=-18;ry=25;paused=reduced.matches;sync();render()});
 reduced.addEventListener?.('change',e=>{if(e.matches){paused=true;sync()}});
 if('IntersectionObserver' in window){
   new IntersectionObserver(entries=>{visible=entries[0].isIntersecting},{threshold:0}).observe(sphereTrack);
 }
 const animate=time=>{
   if(!paused&&!dragging&&visible&&!document.hidden){
     if(previousTime)ry+=Math.min((time-previousTime)/1000,.05)*7;
     render();
   }
   previousTime=time;
   requestAnimationFrame(animate);
 };
 render();sync();
 if(!reduced.matches)requestAnimationFrame(animate);
 else sphereToggle.addEventListener('click',()=>{
   // Start animation only if explicitly requested under reduced-motion settings.
   if(!sphereToggle.dataset.started){sphereToggle.dataset.started='1';requestAnimationFrame(animate)}
 },{once:true});
}
const progress=$('#scrollProgress'),topButton=$('#backToTop');
let scrollQueued=false;
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;const ratio=max>0?Math.min(1,scrollY/max):0;if(progress)progress.style.width=(ratio*100)+'%';topButton?.classList.toggle('visible',scrollY>550);scrollQueued=false}
addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScroll)}},{passive:true});addEventListener('resize',updateScroll);updateScroll();
topButton?.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
const copyButton=$('#copyEmail');copyButton?.addEventListener('click',async()=>{const email='ethan.moreno.dev@gmail.com';try{if(navigator.clipboard&&isSecureContext){await navigator.clipboard.writeText(email)}else{const input=document.createElement('textarea');input.value=email;input.style.position='fixed';input.style.opacity='0';document.body.appendChild(input);input.select();if(!document.execCommand('copy'))throw Error('copy');input.remove()}copyButton.firstChild.textContent='Copiado ';$('#copyStatus').textContent='Correo copiado al portapapeles'}catch{copyButton.firstChild.textContent='Selecciona el correo ';$('#copyStatus').textContent='No se pudo copiar automáticamente. Selecciona el correo de contacto.'}});
if('IntersectionObserver' in window){
 const sections=[...document.querySelectorAll('main section')];
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const reveal=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');reveal.unobserve(e.target)}})},{threshold:.06,rootMargin:'0px 0px 40px 0px'});sections.forEach((section,i)=>{if(i>0){section.classList.add('reveal-ready');reveal.observe(section)}})}
 const navLinks=[...document.querySelectorAll('.head nav a[href^="#"]')];
 const watched=navLinks.map(a=>({link:a,section:document.querySelector(a.getAttribute('href'))})).filter(x=>x.section);
 const active=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){watched.forEach(x=>x.link.classList.toggle('active',x.section===e.target))}})},{rootMargin:'-20% 0px -65% 0px'});watched.forEach(x=>active.observe(x.section));
}

// Mouse glow: visual-only, throttled to animation frames, and disabled on touch/reduced motion.
const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)');
const reduceGlow=window.matchMedia('(prefers-reduced-motion: reduce)');
if(finePointer.matches&&!reduceGlow.matches){
  const glow=document.createElement('div');glow.className='cursor-aura';glow.setAttribute('aria-hidden','true');document.body.appendChild(glow);
  let x=-500,y=-500,frame=0;
  const update=()=>{glow.style.transform=`translate3d(${x-180}px,${y-180}px,0)`;frame=0};
  window.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    x=e.clientX;y=e.clientY;
    document.body.classList.add('cursor-aura-active');
    if(!frame)frame=requestAnimationFrame(update);
  },{passive:true});
  document.addEventListener('pointerout',e=>{
    if(!e.relatedTarget)document.body.classList.remove('cursor-aura-active');
  });
  window.addEventListener('blur',()=>document.body.classList.remove('cursor-aura-active'));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)document.body.classList.remove('cursor-aura-active')});
}


// V12 command palette with keyboard selection and focus restoration.
const palette=$('#commandPalette'),paletteInput=$('#paletteInput'),paletteResults=$('#paletteResults');
const commands=[
 {label:'ProjectVTT',detail:'Caso de estudio principal',symbol:'◈',hash:'#projectvtt'},
 {label:'Capturas de ProjectVTT',detail:'Evidencia visual real',symbol:'▣',hash:'#vtt-evidencia'},
 {label:'Arquitectura de ProjectVTT',detail:'React, Godot, ASP.NET y SignalR',symbol:'◇',hash:'#vtt-arquitectura'},
 {label:'Estado del desarrollo',detail:'MVP, post-MVP y pendiente',symbol:'◷',hash:'#vtt-estado'},
 {label:'Experiencia',detail:'Gremio Fuego y Acero',symbol:'✦',hash:'#experiencia'},
 {label:'Sistemas',detail:'Prácticas y conocimientos',symbol:'⌘',hash:'#sistemas'},
 {label:'Metodología',detail:'Mi forma de trabajar',symbol:'↗',hash:'#metodo'},
 {label:'Formación',detail:'Estudios y certificados',symbol:'◎',hash:'#formacion'},
 {label:'Contacto',detail:'Cómo escribirme',symbol:'✉',hash:'#contacto'},
 {label:'Copiar correo',detail:'ethan.moreno.dev@gmail.com',symbol:'⧉',action:'email'},
 {label:'Ver CV',detail:'Abrir CV en una pestaña',symbol:'↗',action:'cv'},
 {label:'GitHub',detail:'Abrir perfil público',symbol:'↗',action:'github'},
 {label:'Terminal',detail:'Abrir terminal interactiva',symbol:'>_',action:'terminal'}
];
let palettePrevious=null,selected=0,results=[],toastTimer;
const toast=$('#portfolioToast');
function notify(message){toast.textContent=message;toast.classList.add('is-visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('is-visible'),2200)}
function closePalette(restore=true){palette.hidden=true;unlock();if(restore)palettePrevious?.focus()}
async function copyEmail(){const value='ethan.moreno.dev@gmail.com';try{
 if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(value);
 else {const ta=document.createElement('textarea');ta.value=value;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();if(!ok)throw Error('copy failed')}
 notify('Correo copiado al portapapeles');
 }catch{notify('No se pudo copiar automáticamente. Usa el enlace de contacto.')}
}
function runCommand(command){if(!command)return;closePalette(false);
 if(command.hash){document.querySelector(command.hash)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});history.replaceState(null,'',command.hash)}
 else if(command.action==='email')copyEmail();
 else if(command.action==='cv')window.open('CV_Ethan_Moreno.pdf','_blank','noopener');
 else if(command.action==='github')window.open('https://github.com/ethanmorenodev','_blank','noopener');
 else if(command.action==='terminal')openTerminal();
 if(command.action!=='terminal')palettePrevious?.focus();
}
function renderPalette(){const query=paletteInput.value.trim().toLocaleLowerCase('es');results=commands.filter(c=>(c.label+' '+c.detail).toLocaleLowerCase('es').includes(query));selected=0;paintPalette()}
function paintPalette(){paletteResults.replaceChildren();if(!results.length){const empty=document.createElement('p');empty.className='palette-empty';empty.textContent='No hay resultados. Prueba con «proyecto», «CV» o «contacto».';paletteResults.append(empty);return}
 results.forEach((command,index)=>{const button=document.createElement('button');button.type='button';button.className='palette-item';button.setAttribute('role','option');button.setAttribute('aria-selected',String(index===selected));const sym=document.createElement('span');sym.className='palette-symbol';sym.textContent=command.symbol;const content=document.createElement('span');content.className='palette-copy';const title=document.createElement('strong');title.textContent=command.label;const detail=document.createElement('small');detail.textContent=command.detail;content.append(title,detail);const arrow=document.createElement('span');arrow.textContent='↵';button.append(sym,content,arrow);button.addEventListener('click',()=>runCommand(command));button.addEventListener('mouseenter',()=>{selected=index;paletteResults.querySelectorAll('.palette-item').forEach((item,i)=>item.setAttribute('aria-selected',String(i===selected)))});paletteResults.append(button)})
}
function openPalette(){if(!imageModal.hidden)closeImage();if(terminal&&!terminal.hidden)closeTerminal();palettePrevious=document.activeElement;palette.hidden=false;lock();paletteInput.value='';renderPalette();paletteInput.focus()}

// The old terminal button's listener is removed by replacing its node after registration.
// Instead intercept its click before bubbling to the old handler.
$('#terminalOpen')?.addEventListener('click',e=>{e.stopImmediatePropagation();openPalette()},{capture:true});
palette.addEventListener('click',e=>{if(e.target===palette)closePalette()});
paletteInput.addEventListener('input',renderPalette);
paletteInput.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(results.length){selected=(selected+(e.key==='ArrowDown'?1:-1)+results.length)%results.length;paintPalette();paletteResults.querySelector('[aria-selected="true"]')?.scrollIntoView({block:'nearest'})}}else if(e.key==='Enter'){e.preventDefault();runCommand(results[selected])}});
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(palette.hidden)openPalette();else closePalette();return}
 if(e.altKey&&e.key.toLowerCase()==='t'){e.preventDefault();if(palette.hidden){if(terminal.hidden)openTerminal();else closeTerminal()}return}
 if(palette.hidden)return;
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closePalette()}
 else if(e.key==='Tab'){e.preventDefault();paletteInput.focus()}
});
// Mouse-position spotlight on content cards, never on the portrait or hero.
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.querySelectorAll('.state,.plain-card,.proof-item,.decision-strip>div,.certificate').forEach(card=>{
  card.addEventListener('pointermove',e=>{const rect=card.getBoundingClientRect();card.style.setProperty('--spot-x',(e.clientX-rect.left)+'px');card.style.setProperty('--spot-y',(e.clientY-rect.top)+'px')},{passive:true});
 });
 // Tilt only screenshot images, never the interactive sphere or its navigation.
 document.querySelectorAll('.zoomable').forEach(card=>{
  card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.setProperty('--tilt-y',(x*5).toFixed(2)+'deg');card.style.setProperty('--tilt-x',(-y*5).toFixed(2)+'deg')},{passive:true});
  card.addEventListener('pointerleave',()=>{card.style.setProperty('--tilt-y','0deg');card.style.setProperty('--tilt-x','0deg')});
 });
}
})();


// Public profile terminal. Fixed, read-only command registry; never evaluates input.
(()=>{
const form=document.querySelector('#profileForm'),input=document.querySelector('#profileInput'),out=document.querySelector('#profileOutput');
if(!form||!input||!out)return;
const registry={
 help:{title:'COMANDOS DISPONIBLES',lines:[
 'whoami — Identidad y perfil','about — Presentación profesional','skills — Conocimientos y herramientas',
 'stack — Tecnologías utilizadas','projectvtt — Proyecto principal','architecture — Arquitectura de ProjectVTT',
 'status — Estado real del proyecto','experience — Experiencia y colaboración',
 'education — Formación','languages — Idiomas','workflow — Cómo trabajo',
 'contact — Contacto','github — Perfil de GitHub','cv — Abrir currículum',
 'projects — Resumen de proyectos','ls — Listar temas','open [sección] — Ir a un apartado',
 'clear — Limpiar pantalla','help — Mostrar esta ayuda']},
 whoami:{title:'ETHAN MORENO',lines:['Perfil junior · Desarrollo de software, sistemas informáticos e IA aplicada','Ubicación profesional: Barcelona, España','En formación: CFGM Sistemas Microinformáticos y Redes (IOC)']},
 about:{title:'SOBRE MÍ',lines:['Me interesa crear software útil y estructurar proyectos desde el producto hasta su implementación.','Combino conocimientos de sistemas y desarrollo con flujos de trabajo asistidos por IA.','Busco oportunidades junior en desarrollo, soporte IT y sistemas.']},
 skills:{title:'HABILIDADES',lines:['HTML · CSS · JavaScript · fundamentos de Python y C#','C# — Foundational C# with Microsoft (freeCodeCamp / Microsoft, 19 noviembre 2026); nivel fundamental','Windows · Linux · VirtualBox · redes y soporte básico','Git · organización de proyectos · documentación · desarrollo asistido por IA','Nivel declarado: en formación; no equivale a experiencia profesional senior.']},
 stack:{title:'STACK Y HERRAMIENTAS',lines:['ProjectVTT web: React 19, TypeScript y PixiJS 8','Backend: ASP.NET Core 10, C#, Entity Framework Core y SignalR','Escritorio: Godot 4.7.2 .NET (cobertura funcional más limitada)','Flujo personal: OpenCode, Gemini y VS Code.']},
 projectvtt:{title:'PROJECTVTT · PROYECTO PRINCIPAL',lines:['Plataforma de mesa virtual; el ruleset inicial está pendiente de elección (ADR-005).','Incluye cliente web, backend y aplicación de escritorio (stack propuesto en la documentación).','MVP documentado según revisión del 10/11/2026; no verificado en esta entrega.','El código no se publica aquí; las capturas son de desarrollo temprano y la documentación está abierta.']},
 architecture:{title:'ARQUITECTURA DE PROJECTVTT',lines:['Frontend: React + TypeScript + PixiJS','Servidor autoritativo: ASP.NET Core + SignalR + EF Core','Persistencia: SQLite en desarrollo; PostgreSQL como destino documentado','Escritorio: Godot .NET/C# (menos completo que la versión web).']},
 status:{title:'ESTADO DEL PROYECTO',lines:['MVP documentado: autenticación, campañas, escenas, mapas, tokens, chat, dados, iniciativa.','Post-MVP en desarrollo: navegación, espacio de campaña y personajes.','Pendiente: biblioteca universal terminada, equipamiento avanzado y más herramientas homebrew.','No se reejecutaron pruebas para este portfolio.']},
 experience:{title:'EXPERIENCIA',lines:['Colaboración con Gremio Fuego y Acero.','Apoyo en web publicada con IONOS, presentación digital y materiales con Canva.','Prácticas académicas de instalación, configuración y soporte de sistemas.']},
 education:{title:'FORMACIÓN',lines:['CFGM Sistemas Microinformáticos y Redes — IOC (en curso).','Iniciación al Desarrollo con IA — Mouredev / BIG school, 4 h (asistencia, octubre 2026).','Foundational C# with Microsoft — freeCodeCamp / Microsoft, 19 noviembre 2026 (Developer Certification; nivel fundamental).','Aprendizaje aplicado a proyectos y documentación técnica.']},
 languages:{title:'IDIOMAS',lines:['Español — nativo','Catalán — nativo','Inglés — en desarrollo']},
 workflow:{title:'FORMA DE TRABAJAR',lines:['1. Definir objetivos, alcance y criterios de aceptación.','2. Coordinar implementación con herramientas y agentes de IA.','3. Revisar resultados y documentar lo verificado, lo pendiente y los riesgos.']},
 contact:{title:'CONTACTO',lines:['Email: ethan.moreno.dev@gmail.com','GitHub: github.com/ethanmorenodev','Puedes usar el enlace de contacto al final del portfolio.']},
 github:{title:'GITHUB',lines:['github.com/ethanmorenodev','Usa «open github» para visitar el perfil.']},
 cv:{title:'CURRÍCULUM',lines:['CV disponible en el portfolio.','Usa «open cv» para abrirlo.']},
 projects:{title:'PROYECTOS Y COLABORACIONES',lines:['ProjectVTT — desarrollo de una mesa virtual','Gremio Fuego y Acero — colaboración en presencia web y comunicación','Sistemas informáticos — prácticas y formación técnica']},
 ls:{title:'TEMAS DISPONIBLES',lines:['about/  skills/  stack/  projectvtt/  experience/','education/  workflow/  contact/  github/  cv/','Escribe «help» para todos los comandos.']}
};
const destinations={projectvtt:'#projectvtt',projects:'#projectvtt',experience:'#experiencia',education:'#formacion',skills:'#sistemas',workflow:'#metodo',contact:'#contacto',architecture:'#vtt-arquitectura',status:'#vtt-estado',screenshots:'#vtt-evidencia',terminal:'#terminal'};
let history=[],index=0;
const print=(text,cls)=>{const el=document.createElement('div');el.className='console-line'+(cls?' '+cls:'');el.textContent=text;out.append(el);out.scrollTop=out.scrollHeight};
const run=raw=>{
 const cmd=raw.trim().toLowerCase().replace(/\s+/g,' ');
 if(!cmd)return;
 if(cmd==='clear'){out.replaceChildren();return}
 print('ethan@portfolio:~$ '+raw,'console-command');
 const [name,...rest]=cmd.split(' '),arg=rest.join(' ');
 if(name==='open'){
   if(arg==='github'){window.open('https://github.com/ethanmorenodev','_blank','noopener,noreferrer');print('Abriendo GitHub…');return}
   if(arg==='cv'){window.open('CV_Ethan_Moreno.pdf','_blank','noopener');print('Abriendo CV…');return}
   if(destinations[arg]){document.querySelector(destinations[arg])?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});print('Navegando a '+arg+'…');return}
   print('Sección no encontrada. Prueba «open projectvtt» o «open contact».','console-error');return;
 }
 if(registry[name]&&!arg){
   print('╭─ '+registry[name].title+' ─','console-heading');
   registry[name].lines.forEach(l=>print(l));
   print('╰────────────────────');
 }else print('Comando no reconocido. Escribe «help».','console-error');
};
form.addEventListener('submit',e=>{e.preventDefault();const value=input.value.trim();if(!value)return;history.push(value);if(history.length>50)history.shift();index=history.length;input.value='';run(value)});
input.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();index=Math.max(0,Math.min(history.length,index+(e.key==='ArrowUp'?-1:1)));input.value=history[index]||'';input.setSelectionRange(input.value.length,input.value.length)}});
document.querySelectorAll('[data-cmd]').forEach(b=>b.addEventListener('click',()=>{run(b.dataset.cmd);input.focus()}));
})();
