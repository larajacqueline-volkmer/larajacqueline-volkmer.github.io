import { useUIStore } from '../state/useUIStore.js';

export default function Tabs() {
  const tab = useUIStore(s => s.tab);
  const setTab = useUIStore(s => s.setTab);

  return (
    <div className="flex bg-panel text-textMain text-[12px] border-b border-border">
      <button
        className={
          'px-4 py-2 ' +
          (tab === 'notes' ? 'text-accent font-semibold' : '')
        }
        onClick={() => setTab('notes')}
      >
        Notizen
      </button>
      <button
        className={
          'px-4 py-2 ' +
          (tab === 'mindmap' ? 'text-accent font-semibold' : '')
        }
        onClick={() => setTab('mindmap')}
      >
        Mindmap
      </button>
    </div>
  );
}

