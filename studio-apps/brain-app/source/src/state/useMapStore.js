import { create } from 'zustand';
import { createNode, createEdge } from '../core/model.js';
import { loadData, saveData } from '../core/storage.js';

export const useMapStore = create((set, get) => {
  // wir greifen auf dasselbe Datenobjekt zu wie useNotesStore.
  // in einem "richtigen" Setup würdest du das zentralisieren,
  // aber für V1 ist getrennt einfacher zu lesen.

  // ACHTUNG: beide Stores laden aus localStorage separat.
  // real: du würdest ein zentrales root store machen.
  // hier vereinfachen wir nicht weiter, damit der Code lesbar bleibt.

  const initial = loadData();

  return {
    data: initial,

    persist() {
      saveData({ ...loadData(), mindmap: get().data.mindmap });
    },

    addNode() {
      const d = get().data;
      const n=d.mindmap.nodes.length;
      const node = {...createNode(), x:20+(n%2)*155, y:28+(Math.floor(n/2)%6)*64};
      const newMap = {
        ...d.mindmap,
        nodes: [...d.mindmap.nodes, node]
      };
      const newData = { ...d, mindmap: newMap };
      set({ data: newData });
      get().persist();
    },

    renameNode(id,text) {
      const d=get().data;
      set({data:{...d,mindmap:{...d.mindmap,nodes:d.mindmap.nodes.map(n=>n.id===id?{...n,text}:n)}}});
      get().persist();
    },
    connectNodes(from,to) {
      const d=get().data;
      if(from===to||!d.mindmap.nodes.some(n=>n.id===from)||!d.mindmap.nodes.some(n=>n.id===to))return;
      if(d.mindmap.edges.some(e=>e.fromNodeId===from&&e.toNodeId===to))return;
      set({data:{...d,mindmap:{...d.mindmap,edges:[...d.mindmap.edges,createEdge(from,to)]}}});
      get().persist();
    },
    moveNode(id, dx, dy) {
      const d = get().data;
      const newNodes = d.mindmap.nodes.map(n => {
        if (n.id === id) {
          return { ...n, x: n.x + dx, y: n.y + dy };
        }
        return n;
      });
      const newMap = { ...d.mindmap, nodes: newNodes };
      const newData = { ...d, mindmap: newMap };
      set({ data: newData });
      get().persist();
    }
  };
});

