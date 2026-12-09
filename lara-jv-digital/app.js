const filterButtons=document.querySelectorAll('.filter');
const artworks=document.querySelectorAll('.art-card');
filterButtons.forEach(button=>button.addEventListener('click',()=>{
 document.querySelector('.gallery').classList.toggle('filtered',button.dataset.filter!=='all');
 filterButtons.forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
 artworks.forEach(art=>{art.hidden=button.dataset.filter!=='all'&&art.dataset.category!==button.dataset.filter;});
}));
const lightbox=document.getElementById('lightbox');
artworks.forEach(art=>art.addEventListener('click',()=>{const image=art.querySelector('img');document.getElementById('lightbox-image').src=image.src;document.getElementById('lightbox-image').alt=image.alt;document.getElementById('lightbox-title').textContent=art.dataset.title+' · KI-generierte Arbeit';lightbox.showModal();}));
document.getElementById('close-lightbox').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',event=>{if(event.target===lightbox){const bounds=lightbox.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)lightbox.close();}});
const scenes=[
 {src:'assets/ki-artwork3.jpg',title:'Zwischen den Sternen',alt:'KI-generiertes Segelschiff zwischen Sternen, Wolken und Planeten'},
 {src:'assets/ki-artwork2.jpg',title:'Grenzenlose Fantasie',alt:'KI-generierte Fantasiewelt mit Dampflokomotive, Weltraum und Wasserfall'},
 {src:'assets/ki-artwork4.jpg',title:'Digitaler Aufbruch',alt:'KI-generierte violette Technologielandschaft mit Rakete und Laptop'}
];
document.querySelectorAll('.scene-choice').forEach(button=>button.addEventListener('click',()=>{
 const index=Number(button.dataset.scene);const scene=scenes[index];
 const image=document.getElementById('scene-image');image.src=scene.src;image.alt=scene.alt;
 document.getElementById('scene-title').textContent=scene.title;
 document.getElementById('scene-counter').textContent=String(index+1).padStart(2,'0')+' / 03';
 document.querySelectorAll('.scene-choice').forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
}));

// Progressive enhancement: the portfolio works without service worker support.
let installPrompt;
const installButton=document.getElementById('install-app');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;installButton.hidden=false;});
installButton.addEventListener('click',async()=>{if(!installPrompt)return;await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installButton.hidden=true;});
window.addEventListener('appinstalled',()=>{installPrompt=null;installButton.hidden=true;document.getElementById('install-help').textContent='Lara JV digital wurde installiert.';});
const statusElement=document.getElementById('connection-status');
function showConnection(){statusElement.textContent=navigator.onLine?'Online. Externe Projekte und Kontaktlinks sind erreichbar.':'Offline. Die gespeicherte Ausstellung bleibt verfügbar. Externe Links benötigen Internet.';}
window.addEventListener('online',showConnection);window.addEventListener('offline',showConnection);showConnection();
if('serviceWorker' in navigator){
 let refreshing=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(refreshing)return;refreshing=true;location.reload();});
 window.addEventListener('load',async()=>{
  try{
   const registration=await navigator.serviceWorker.register('./sw.js');
   const updateButton=document.getElementById('update-app');
   function offerUpdate(){if(registration.waiting&&navigator.serviceWorker.controller)updateButton.hidden=false;}
   updateButton.addEventListener('click',()=>registration.waiting?.postMessage({type:'SKIP_WAITING'}));
   offerUpdate();registration.addEventListener('updatefound',()=>{const worker=registration.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed')offerUpdate();});});
   await navigator.serviceWorker.ready;
   if(navigator.onLine)statusElement.textContent='Ausstellung offline gespeichert. Externe Projekte benötigen Internet.';
  }catch(error){statusElement.textContent='Die Ausstellung ist online verfügbar. Offline-Speicherung war in diesem Browser nicht möglich.';console.error('Offline-Speicherung:',error);}
 });
}
