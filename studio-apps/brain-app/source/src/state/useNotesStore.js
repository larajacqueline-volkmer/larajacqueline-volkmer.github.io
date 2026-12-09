import { create } from 'zustand';
import { loadData, saveData } from '../core/storage.js';
import { createNewNote } from '../core/model.js';
import { nowTs } from '../core/utils.js';
import { useUIStore } from './useUIStore.js';

export const useNotesStore = create((set, get) => {
  // initial load
  const initial = loadData();

  return {
    data: initial, // { notes: [...], mindmap: {...} }

    // sync localStorage
    persist() {
      saveData({ ...loadData(), notes: get().data.notes });
    },

    // ---- Notes API ----
    createNote() {
      const note = createNewNote();
      const newData = {
        ...get().data,
        notes: [note, ...get().data.notes]
      };
      set({ data: newData });
      get().persist();

      // neu erstellte Note auswählen
      useUIStore.getState().setCurrentNoteId(note.id);
    },

    updateCurrentNote(patch) {
      const { currentNoteId } = useUIStore.getState();
      if (!currentNoteId) return;

      const d = get().data;
      const idx = d.notes.findIndex(n => n.id === currentNoteId);
      if (idx === -1) return;

      const prev = d.notes[idx];
      const ts = nowTs();

      const updated = {
        ...prev,
        ...patch,
        updatedAt: ts,
        version: prev.version + 1,
        versions: [
          {
            version: prev.version + 1,
            contentSnapshot: patch.content !== undefined ? patch.content : prev.content,
            timestamp: ts
          },
          ...(prev.versions ?? []).slice(0, 29)
        ]
      };

      const newNotes = [...d.notes];
      newNotes[idx] = updated;

      set({ data: { ...d, notes: newNotes } });
      get().persist();
    }
  };
});

