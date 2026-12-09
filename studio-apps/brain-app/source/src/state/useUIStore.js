import { create } from 'zustand';

// UI Zustand:
// - aktiver Tab (notes | mindmap)
// - Theme (neon | dark | light)
// - aktuell ausgewählte Note

export const useUIStore = create(set => ({
  tab: 'notes',
  theme: 'neon',
  currentNoteId: null,

  setTab: tab => set({ tab }),
  setTheme: theme => {
    applyTheme(theme);
    set({ theme });
  },
  setCurrentNoteId: id => set({ currentNoteId: id })
}));

// Themes wirken über body.classList, damit du im Portfolio zeigen kannst:
// "Ich habe Theme-Support per globalem CSS-Var-Override implementiert."
function applyTheme(theme) {
  document.body.classList.remove('dark', 'light');
  if (theme === 'dark') document.body.classList.add('dark');
  if (theme === 'light') document.body.classList.add('light');
  // "neon" ist default -> keine class = Neon-Theme aus Tailwind config Grundfarben
}

