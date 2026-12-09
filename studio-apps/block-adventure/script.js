'use strict';
const WIDTH=700,HEIGHT=500,MAX_LEVEL=100,PLAYER=42,GRAVITY=.6,JUMP=-12,SPEED=5;
const SAVE='ljv-block-adventure-v1';
function makePlatforms(level){
  let seed=(level*2654435761)>>>0;
  function next(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  const count=Math.min(4+Math.floor((level-1)/14),10);
  const rise=Math.floor(368/(count-1));
  // The maximum rise in the early levels must be below the 114 px jump apex.
  const step=Math.min(86,rise);
  const width=Math.max(108,158-Math.floor(level/2));
  let cx=WIDTH/2;
  const levels=[{x:cx-96,y:HEIGHT-54,w:192,h:16}];
  for(let i=1;i<count;i++){
    const dx=Math.round(36+next()*45)*(next()<.5?-1:1);
    cx=Math.min(WIDTH-88,Math.max(88,cx+dx));
    levels.push({x:cx-width/2,y:HEIGHT-54-i*step,w:width,h:16,goal:i===count-1});
  }
  return levels;
}
function fresh(n){
  const platforms=makePlatforms(n), start=platforms[0];
  return {level:n,platforms,player:{x:start.x+start.w/2-PLAYER/2,y:start.y-PLAYER,vy:0,ground:true},won:false};
}
function tick(s,direction,jump){
  if(s.won)return 'finished';
  const p=s.player;
  p.x=Math.max(0,Math.min(WIDTH-PLAYER,p.x+direction*SPEED));
  if(jump&&p.ground){p.vy=JUMP;p.ground=false;}
  const oldBottom=p.y+PLAYER;
  p.vy+=GRAVITY;
  p.y+=p.vy;
  p.ground=false;
  if(p.vy>=0){
    // Topmost crossed surface wins when two landing surfaces overlap.
    const land=s.platforms.filter(k=>p.x+PLAYER>k.x&&p.x<k.x+k.w&&oldBottom<=k.y&&p.y+PLAYER>=k.y).sort((a,b)=>a.y-b.y)[0];
    if(land){p.y=land.y-PLAYER;p.vy=0;p.ground=true;if(land.goal)return 'goal';}
  }
  if(p.y+PLAYER>=HEIGHT){p.y=HEIGHT-PLAYER;p.vy=0;p.ground=true;}
  return 'play';
}
if(typeof module!=='undefined')module.exports={makePlatforms,fresh,tick,MAX_LEVEL,PLAYER};
if(typeof document!=='undefined'){
  const byId=id=>document.getElementById(id);
  const canvas=byId('game-canvas'),ctx=canvas.getContext('2d'),info=byId('level-info');
  const bar=byId('progress-bar'), overlay=byId('overlay'),keys=new Set(), touch=new Map();
  let pendingJump=false,state=fresh(1),last=null,lag=0;
  function status(s){overlay.textContent=s;}
  function show(){
    info.textContent=state.won?'100 von 100 Level geschafft':`Level ${state.level} von 100`;
    const n=state.won?100:state.level-1;
    bar.style.width=n+'%';bar.parentElement.setAttribute('aria-valuenow',String(n));
  }
  function save(silent=false){
    try{localStorage.setItem(SAVE,JSON.stringify({level:state.level,won:state.won}));if(!silent)status('Fortschritt gespeichert.');}
    catch{if(!silent)status('Dieser Browser lässt lokales Speichern nicht zu.');}
  }
  function load(){
    let data=null;
    try{data=JSON.parse(localStorage.getItem(SAVE));}catch{}
    if(!data||!Number.isInteger(data.level)||data.level<1||data.level>MAX_LEVEL){status('Noch kein gespeicherter Fortschritt.');return;}
    state=fresh(data.level);state.won=data.level===MAX_LEVEL&&data.won===true;
    status(state.won?'Alle 100 Level geschafft!':'Gespeicherten Fortschritt geladen.');
    show();
  }
  function restart(){state=fresh(state.level);pendingJump=false;status('Level neu gestartet.');show();}
  function complete(){
    if(state.level===MAX_LEVEL){state.won=true;status('Alle 100 Level geschafft!');}
    else{state=fresh(state.level+1);status('Neues Level erreicht.');}
    save(true);show();
  }
  for(const [id,k] of [['leftBtn','ArrowLeft'],['rightBtn','ArrowRight'],['jumpBtn','Space']]){
    const b=byId(id);
    b.addEventListener('pointerdown',e=>{e.preventDefault();touch.set(e.pointerId,k);b.setPointerCapture?.(e.pointerId);if(k==='Space')pendingJump=true;});
    for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,e=>touch.delete(e.pointerId));
    b.addEventListener('click',e=>{if(e.detail!==0)return;if(k==='Space')pendingJump=true;else{keys.add(k);setTimeout(()=>keys.delete(k),160);}});
  }
  window.addEventListener('keydown',e=>{
    if(e.target instanceof HTMLElement&&e.target.closest('button,a,input'))return;
    if(['ArrowLeft','ArrowRight','Space'].includes(e.code)){e.preventDefault();keys.add(e.code);if(e.code==='Space'&&!e.repeat)pendingJump=true;}
    if(e.key.toLowerCase()==='s'&&!e.repeat)save();
  });
  window.addEventListener('keyup',e=>keys.delete(e.code));
  window.addEventListener('blur',()=>{keys.clear();touch.clear();pendingJump=false;});
  byId('continueButton').onclick=load;
  byId('restartButton').onclick=restart;
  byId('saveButton').onclick=()=>save();
  function draw(){
    const g=ctx.createLinearGradient(0,0,WIDTH,HEIGHT);g.addColorStop(0,'#1a2541');g.addColorStop(1,'#11172d');
    ctx.fillStyle=g;ctx.fillRect(0,0,WIDTH,HEIGHT);
    ctx.strokeStyle='#263552';ctx.lineWidth=1;
    for(let i=0;i<WIDTH;i+=35){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,HEIGHT);ctx.stroke();}
    for(let i=0;i<HEIGHT;i+=35){ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(WIDTH,i);ctx.stroke();}
    for(const b of state.platforms){
      ctx.fillStyle=b.goal?'#e8b6ff':'#8d70c6';ctx.fillRect(b.x,b.y,b.w,b.h);
      ctx.fillStyle=b.goal?'#f9e3ff':'#b0a1df';ctx.fillRect(b.x,b.y,b.w,3);
      if(b.goal){ctx.fillStyle='#efe4ff';ctx.font='bold 17px system-ui';ctx.textAlign='center';ctx.fillText('ZIEL',b.x+b.w/2,b.y-10);}
    }
    const p=state.player;
    ctx.fillStyle='#88e5d7';ctx.fillRect(p.x,p.y,PLAYER,PLAYER);
    ctx.fillStyle='#14344b';ctx.fillRect(p.x+12,p.y+13,5,7);ctx.fillRect(p.x+27,p.y+13,5,7);
  }
  function frame(t){
    if(last===null)last=t;
    lag+=Math.min(t-last,70);last=t;
    while(lag>=1000/60){
      lag-=1000/60;
      const down=k=>keys.has(k)||[...touch.values()].includes(k);
      const dir=Number(down('ArrowRight'))-Number(down('ArrowLeft'));
      if(tick(state,dir,pendingJump)==='goal')complete();
      pendingJump=false;
    }
    draw();requestAnimationFrame(frame);
  }
  show();requestAnimationFrame(frame);
  if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
