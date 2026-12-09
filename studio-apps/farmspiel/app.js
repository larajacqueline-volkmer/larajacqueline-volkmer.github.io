'use strict';
const KEY='ljv-farm-demo-v1';
const crops={
 radish:{label:'Radieschen',emoji:'🌱',seconds:10,cost:0,yield:2},
 carrot:{label:'Karotte',emoji:'🥕',seconds:24,cost:2,yield:6},
 sunflower:{label:'Sonnenblume',emoji:'🌻',seconds:50,cost:5,yield:12}
};
const start=()=>({coins:6,harvested:0,plots:Array(6).fill(null)});
function valid(s){
 return s&&Number.isSafeInteger(s.coins)&&s.coins>=0&&Number.isSafeInteger(s.harvested)&&s.harvested>=0&&Array.isArray(s.plots)&&s.plots.length===6&&s.plots.every(p=>p===null||p&&Object.hasOwn(crops,p.crop)&&Number.isSafeInteger(p.readyAt)&&p.readyAt>0);
}
function interact(s,i,crop,now){
 if(!Object.hasOwn(crops,crop)||!Number.isInteger(i)||i<0||i>=s.plots.length)return {changed:false,info:'Ungültiges Feld.'};
 const p=s.plots[i];
 if(!p){
  const c=crops[crop];
  if(s.coins<c.cost)return {changed:false,info:'Nicht genug Münzen. Radieschen sind kostenlos.'};
  s.coins-=c.cost;s.plots[i]={crop,readyAt:now+c.seconds*1000};
  return {changed:true,info:c.label+' gesät.'};
 }
 const c=crops[p.crop];
 if(now<p.readyAt)return {changed:false,info:c.label+' wächst noch.'};
 s.coins+=c.yield;s.harvested++;s.plots[i]=null;
 return {changed:true,info:c.label+' geerntet. +'+c.yield+' Münzen.'};
}
if(typeof module!=='undefined')module.exports={start,valid,interact,crops};
if(typeof document!=='undefined'){
 const byId=id=>document.getElementById(id);
 function get(){try{const x=JSON.parse(localStorage.getItem(KEY));if(valid(x))return x;}catch{}return start();}
 let s=get(),selected='radish';
 const seedButtons=Object.entries(crops).map(([id,c])=>{
  const b=document.createElement('button'),detail=document.createElement('span');
  b.type='button';b.dataset.crop=id;b.textContent=c.emoji+' '+c.label;
  detail.className='seed-detail';detail.textContent=c.cost+' Münzen · '+c.seconds+' Sek. · Ernte +'+c.yield;b.append(detail);
  b.addEventListener('click',()=>{selected=id;paint();});byId('seeds').append(b);return b;
 });
 const slots=s.plots.map((_,i)=>{
  const b=document.createElement('button'),label=document.createElement('span'),detail=document.createElement('span');
  b.type='button';detail.className='plot-detail';b.append(label,detail);
  b.addEventListener('click',()=>{
   const out=interact(s,i,selected,Date.now());
   let note=out.info;
   if(out.changed)try{localStorage.setItem(KEY,JSON.stringify(s));}catch{note+=' Der Browser konnte nicht speichern.';}
   byId('message').textContent=note;paint();
  });
  byId('plots').append(b);return {b,label,detail};
 });
 function paint(){
  byId('coins').textContent=s.coins;byId('harvested').textContent=s.harvested;byId('level').textContent=1+Math.floor(s.harvested/5);
  for(const b of seedButtons)b.setAttribute('aria-pressed',String(b.dataset.crop===selected));
  const now=Date.now();
  slots.forEach(({b,label,detail},i)=>{
   const p=s.plots[i];
   if(!p){b.dataset.state='empty';label.textContent='Beet '+(i+1);detail.textContent=crops[selected].label+' säen';}
   else{
    const c=crops[p.crop],t=Math.max(0,Math.ceil((p.readyAt-now)/1000));
    b.dataset.state=t?'growing':'ready';label.textContent=c.emoji+' '+c.label;detail.textContent=t?t+' Sek. bis zur Ernte':'Jetzt ernten';
   }
  });
 }
 paint();setInterval(paint,1000);
}
