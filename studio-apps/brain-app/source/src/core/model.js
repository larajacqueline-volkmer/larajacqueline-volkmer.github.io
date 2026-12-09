// Zentrale Datenstruktur.
// Du kannst diese Datei im Portfolio zeigen, um zu erklären:
// "Ich habe mein eigenes Datenmodell für ein Personal Knowledge System entworfen."

export function createEmptyData() {
  return {
    notes: [],
    mindmap: {
      nodes: [],
      edges: []
    }
  };
}

// eine Note repräsentiert Text, Code oder HTML
export function createNewNote() {
  const ts = Date.now();
  return {
    id: crypto.randomUUID(),
    title: 'Neue Notiz',
    content: '',
    type: 'text', // "text" | "code" | "html"
    updatedAt: ts,
    version: 1,
    versions: [
      {
        version: 1,
        contentSnapshot: '',
        timestamp: ts
      }
    ]
  };
}

export function createNode() {
  return {
    id: crypto.randomUUID(),
    x: 100,
    y: 100,
    text: 'Neuer Knoten',
    color: '#2a2a40'
  };
}

export function createEdge(fromNodeId, toNodeId) {
  return {
    id: crypto.randomUUID(),
    fromNodeId,
    toNodeId
  };
}

