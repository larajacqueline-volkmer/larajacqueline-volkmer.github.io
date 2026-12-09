import { useNotesStore } from '../state/useNotesStore.js';
import { useUIStore } from '../state/useUIStore.js';
import { prettyTs } from '../core/utils.js';

export default function NotesList() {
  const notes = useNotesStore(s => s.data.notes);
  const currentNoteId = useUIStore(s => s.currentNoteId);
  const setCurrentNoteId = useUIStore(s => s.setCurrentNoteId);

  // Falls noch nichts ausgewählt ist, wähle die erste Note
  if (!currentNoteId && notes.length > 0) {
    setCurrentNoteId(notes[0].id);
  }

  return (
    <div>
      {notes.map(n => (
        <button
          key={n.id}
          onClick={() => setCurrentNoteId(n.id)}
          className={
            'w-full text-left px-4 py-3 border-b border-border block ' +
            (currentNoteId === n.id
              ? 'bg-accent text-bg font-semibold'
              : 'text-textMain bg-transparent')
          }
        >
          <div className="text-[12px] font-semibold truncate">
            {n.title || 'Ohne Titel'}
          </div>
          <div className="text-[10px] opacity-70">
            {prettyTs(n.updatedAt)} &nbsp; v{n.version}
          </div>
        </button>
      ))}
    </div>
  );
}

