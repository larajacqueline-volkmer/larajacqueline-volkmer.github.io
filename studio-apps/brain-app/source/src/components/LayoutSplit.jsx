// Dieses Layout macht entweder:
// - Zweispaltig (NotesList | NoteEditor)
// - Einspaltig (MindmapCanvas)

export default function LayoutSplit({ left, right, single }) {
  if (single) {
    return (
      <div className="flex flex-1 min-h-0 bg-bg text-textMain">
        <div className="flex flex-1 min-h-0">{single}</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row flex-1 min-h-0 bg-bg text-textMain">
      <div className="w-full sm:w-64 max-h-40 sm:max-h-none border-b sm:border-r border-border bg-panel text-textMain flex-shrink-0 overflow-y-auto">
        {left}
      </div>
      <div className="flex-1 min-h-0 flex flex-col">
        {right}
      </div>
    </div>
  );
}

