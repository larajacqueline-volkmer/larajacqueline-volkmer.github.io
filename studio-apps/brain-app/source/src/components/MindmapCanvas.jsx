import { useRef, useState } from 'react';
import { useMapStore } from '../state/useMapStore.js';
import EdgeLayer from './EdgeLayer.jsx';

export default function MindmapCanvas() {
  const nodes=useMapStore(s=>s.data.mindmap.nodes),edges=useMapStore(s=>s.data.mindmap.edges);
  const add=useMapStore(s=>s.addNode),move=useMapStore(s=>s.moveNode),rename=useMapStore(s=>s.renameNode),connect=useMapStore(s=>s.connectNodes);
  const pointer=useRef(null),[from,setFrom]=useState(''),[to,setTo]=useState('');
  function down(e,id){if(e.target instanceof HTMLInputElement)return;e.currentTarget.setPointerCapture?.(e.pointerId);pointer.current={id,x:e.clientX,y:e.clientY};}
  function drag(e){if(!pointer.current)return;const d=pointer.current;move(d.id,e.clientX-d.x,e.clientY-d.y);pointer.current={...d,x:e.clientX,y:e.clientY};}
  function stop(){pointer.current=null;}
  const options=nodes.map(n=><option key={n.id} value={n.id}>{n.text||'Ohne Titel'}</option>);
  return <section className="flex flex-col bg-bg text-textMain flex-1 min-h-0">
    <div className="flex flex-wrap items-center gap-2 px-4 py-2 border-b border-border bg-panel">
      <h2 className="font-semibold">Mindmap</h2>
      <button onClick={add} className="bg-accent text-bg px-3 py-1 rounded-md font-semibold">Knoten hinzufügen</button>
      {nodes.length>1&&<div className="flex flex-wrap items-center gap-2">
        <select value={from} aria-label="Startknoten" onChange={e=>setFrom(e.target.value)} className="bg-bg p-1"><option value="">Von …</option>{options}</select>
        <select value={to} aria-label="Zielknoten" onChange={e=>setTo(e.target.value)} className="bg-bg p-1"><option value="">Zu …</option>{options}</select>
        <button disabled={!from||!to||from===to} onClick={()=>connect(from,to)} className="border rounded px-2 py-1 disabled:opacity-40">Verbinden</button></div>}
    </div>
    <div className="flex-1 overflow-auto"><div className="relative min-w-[400px] min-h-[420px] h-full">
      <EdgeLayer nodes={nodes} edges={edges}/>
      {nodes.map(n=><div key={n.id} className="absolute w-[140px] p-2 rounded-xl border border-accentSoft cursor-move" style={{left:Math.max(0,n.x),top:Math.max(0,n.y),backgroundColor:n.color||'#2a2a40',color:'#fff',touchAction:'none'}} onPointerDown={e=>down(e,n.id)} onPointerMove={drag} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}>
      <input value={n.text} aria-label="Knotenname" maxLength={70} onChange={e=>rename(n.id,e.target.value)} className="w-full bg-transparent"/>
      </div>)}
    </div></div>
  </section>;
}
