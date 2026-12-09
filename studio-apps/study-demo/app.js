'use strict';
const KEY='ljv-study-demo-v1';
const seed=[
 {id:'m1',name:'Interaktionskonzepte',points:5,status:'done'},
 {id:'m2',name:'Barrierefreie Oberflächen',points:5,status:'current'},
 {id:'m3',name:'Grundlagen der Webentwicklung',points:5,status:'current'},
 {id:'m4',name:'Digitale Prototypen',points:5,status:'planned'},
 {id:'m5',name:'Daten visualisieren',points:5,status:'planned'},
 {id:'m6',name:'Praxisprojekt',points:10,status:'planned'}
];
const labels={planned:'Offen',current:'In Arbeit',done:'Abgeschlossen'};
const summarize=rows=>({total:rows.reduce((n,r)=>n+r.points,0),done:rows.filter(r=>r.status==='done').reduce((n,r)=>n+r.points,0),count:rows.filter(r=>r.status==='done').length});
const valid=row=>row&&typeof row.id==='string'&&typeof row.name==='string'&&Number.isInteger(row.points)&&row.points>=1&&row.points<=60&&Object.hasOwn(labels,row.status);
const matching=(rows,filter)=>filter==='all'?rows:rows.filter(m=>m.status===filter);
if(typeof module!=='undefined')module.exports={summarize,valid,matching,seed};
if(typeof document!=='undefined'){
  const byId=id=>document.getElementById(id);
  const el=byId('rows'),filter=byId('filter'),notice=byId('notice');
  function load(){try{const x=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(x)&&x.every(valid))return x;}catch{}return structuredClone(seed);}
  let rows=load();
  function save(){try{localStorage.setItem(KEY,JSON.stringify(rows));return true;}catch{notice.textContent='Änderung sichtbar, aber der Browser konnte sie nicht speichern.';return false;}}
  function render(focusId){
    const t=summarize(rows);byId('count').textContent=t.done+' von '+t.total+' ECTS · '+t.count+' von '+rows.length+' Modulen abgeschlossen';
    byId('progress').max=t.total||1;byId('progress').value=t.done;
    const visible=matching(rows,filter.value);byId('empty').hidden=visible.length!==0;
    el.replaceChildren();
    for(const m of visible){
      const line=document.createElement('article'),title=document.createElement('h3'),select=document.createElement('select');
      title.textContent=m.name+' · '+m.points+' ECTS';select.setAttribute('aria-label','Status: '+m.name);
      for(const [k,v] of Object.entries(labels))select.add(new Option(v,k));
      select.value=m.status;select.addEventListener('change',()=>{m.status=select.value;save();render(m.id);});
      line.append(title,select);el.append(line);if(focusId===m.id)select.focus();
    }
  }
  filter.addEventListener('change',()=>render());
  byId('form').addEventListener('submit',e=>{
    e.preventDefault();
    const data=new FormData(e.target), m={id:crypto.randomUUID(),name:String(data.get('name')).trim(),points:Number(data.get('points')),status:'planned'};
    if(!m.name||!valid(m))return;
    rows.push(m);if(save())notice.textContent='Modul hinzugefügt.';e.target.reset();filter.value='all';render(m.id);
  });
  render();
}

