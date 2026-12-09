import { useState, useEffect } from 'react';
import { useNotesStore } from '../state/useNotesStore.js';
import { useUIStore } from '../state/useUIStore.js';
import CodeEditor from './CodeEditor.jsx';

export default function NoteEditor() {
  const notes = useNotesStore(s => s.data.notes);
  const updateCurrentNote = useNotesStore(s => s.updateCurrentNote);
  const currentNoteId = useUIStore(s => s.currentNoteId);

  const currentNote = notes.find(n => n.id === currentNoteId);

  const [title, setTitle] = useState('');
  const [mode, setMode] = useState('text');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (currentNote) {
      setTitle(currentNote.title || '');
      setContent(currentNote.content || '');
      setMode(currentNote.type || 'text');
    }
  }, [currentNote]);

  if (!currentNote) {
    return (
      <div className="flex-1 flex items-center justify-center text-textMain">
        Keine Notiz ausgewählt
      </div>
    );
  }

  function handleSave() {
    updateCurrentNote({
      title,
      content,
      type: mode
    });
  }

  return (
    <div className="flex-1 flex flex-col bg-bg text-textMain">
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-panel">
        <input
          className="flex-1 bg-transparent text-lg font-semibold text-textMain outline-none"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Titel"
        />

        <select
          className="bg-bg border border-border rounded px-2 py-1 text-[11px] text-textMain"
          value={mode}
          onChange={e => setMode(e.target.value)}
        >
          <option value="text">Text</option>
          <option value="code">Code</option>
          <option value="html">HTML</option>
        </select>

        <button
          onClick={handleSave}
          className="text-[11px] bg-accent text-bg px-3 py-1 rounded-md font-semibold"
        >
          Speichern
        </button>
      </div>

      <div className="flex-1 flex min-h-0">
        {mode === 'code' || mode === 'html' ? (
          <CodeEditor
            initialCode={content}
            language={mode === 'html' ? 'html' : 'javascript'}
            onChange={setContent}
          />
        ) : (
          <textarea
            className="w-full h-full p-4 text-[12px] leading-relaxed bg-bg text-textMain outline-none font-ui"
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Notiztext. Aufgaben z. B. mit - [ ] Todo"
          />
        )}
      </div>
    </div>
  );
}

