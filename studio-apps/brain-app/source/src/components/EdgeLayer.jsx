export default function EdgeLayer({ nodes, edges }) {
  function getNode(id) {
    return nodes.find(n => n.id === id);
  }

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none">
      {edges.map(edge => {
        const a = getNode(edge.fromNodeId);
        const b = getNode(edge.toNodeId);
        if (!a || !b) return null;
        return (
          <line
            key={edge.id}
            x1={a.x + 70}
            y1={a.y + 20}
            x2={b.x + 70}
            y2={b.y + 20}
            stroke="#66ccff"
            strokeWidth="2"
          />
        );
      })}
    </svg>
  );
}

