import { useUIStore } from './state/useUIStore.js';
import TopBar from './components/TopBar.jsx';
import Tabs from './components/Tabs.jsx';
import LayoutSplit from './components/LayoutSplit.jsx';
import NotesList from './components/NotesList.jsx';
import NoteEditor from './components/NoteEditor.jsx';
import MindmapCanvas from './components/MindmapCanvas.jsx';

export default function App() {
  const tab = useUIStore(s => s.tab);

  return (
    <div className="flex flex-col h-screen bg-bg text-textMain text-[12px]">
      <TopBar />

      <Tabs />

      {tab === 'notes' ? (
        <LayoutSplit
          left={<NotesList />}
          right={<NoteEditor />}
        />
      ) : (
        <LayoutSplit
          single={<MindmapCanvas />}
        />
      )}
    </div>
  );
}

