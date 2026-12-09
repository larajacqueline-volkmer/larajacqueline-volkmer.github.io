import { createEmptyData } from './model.js';

const KEY = 'brain-app-local-v1';

// Laden aus localStorage
export function loadData() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return createEmptyData();
    const parsed=JSON.parse(raw);
    return validData(parsed) ? parsed : createEmptyData();
  } catch {
    return createEmptyData();
  }
}

function validData(x) {
  return x && Array.isArray(x.notes) && x.notes.every(n=>n&&typeof n.id==='string'&&typeof n.title==='string'&&typeof n.content==='string'&&Array.isArray(n.versions)) && x.mindmap && Array.isArray(x.mindmap.nodes) && x.mindmap.nodes.every(n=>n&&typeof n.id==='string'&&typeof n.text==='string'&&Number.isFinite(n.x)&&Number.isFinite(n.y)) && Array.isArray(x.mindmap.edges) && x.mindmap.edges.every(e=>e&&typeof e.fromNodeId==='string'&&typeof e.toNodeId==='string');
}

// Speichern in localStorage
export function saveData(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

// Export -> Download als JSON
export function exportData(currentData) {
  const blob = new Blob([JSON.stringify(currentData, null, 2)], {
    type: 'application/json'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.download = 'brain-backup.json';
  a.href = url;
  a.click();
  URL.revokeObjectURL(url);
}

// Import aus JSON-Datei -> ruft callback mit geladenen Daten
export function importData(file, onDone) {
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      if(!validData(parsed))throw Error('Schema');
      onDone(parsed);
    } catch {
      window.alert('Die ausgewählte Datei ist keine gültige Brain-App-Sicherung.');
    }
  };
  reader.readAsText(file);
}

