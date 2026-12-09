import { useRef } from 'react';
import { useNotesStore } from '../state/useNotesStore.js';
import { useUIStore } from '../state/useUIStore.js';
import { exportData, importData, loadData, saveData } from '../core/storage.js';

export default function TopBar() {
  const createNote = useNotesStore(s => s.createNote);
  const theme = useUIStore(s => s.theme);
  const setTheme = useUIStore(s => s.setTheme);

  const fileRef = useRef(null);

  function handleExport() {
    exportData(loadData());
  }

  function handleImportClick() {
    fileRef.current?.click();
  }

  function handleImportChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    importData(file, parsed => {
      // Wir überschreiben den NotesStore und MapStore nicht getrennt hier,
      // weil das sauber eigentlich einen zentralen Root-Store bräuchte.
      // Für V1 machen wir es simpel: Seite neu laden.
      if (!window.confirm('Vorhandene Notizen und Mindmap durch die Sicherung ersetzen?')) return;
      saveData(parsed);
      location.reload();
    });
    e.target.value = '';
  }

  return (
    <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-panel text-textMain text-[12px]">
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={createNote}
          className="text-[11px] bg-accent text-bg px-3 py-1 rounded-md font-semibold"
        >
          Neue Notiz
        </button>

        <button
          onClick={handleExport}
          className="text-[10px] border border-border rounded px-2 py-1 text-textMain"
        >
          Export
        </button>

        <button
          onClick={handleImportClick}
          className="text-[10px] border border-border rounded px-2 py-1 text-textMain"
        >
          Import
        </button>

        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={handleImportChange}
        />
      </div>

      <div className="flex items-center gap-2 text-[10px]">
        <span>Theme</span>
        <select
          value={theme}
          onChange={e => setTheme(e.target.value)}
          className="bg-bg border border-border rounded px-2 py-1 text-textMain text-[10px]"
        >
          <option value="neon">Neon</option>
          <option value="dark">Dark</option>
          <option value="light">Light</option>
        </select>
      </div>
    </div>
  );
}

