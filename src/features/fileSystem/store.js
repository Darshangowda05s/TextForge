import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { WELCOME_CONTENT } from '../../utils/constants'

let _uid = 1
const mkId = () => 'f' + (++_uid) + Date.now()

const createFile = (name, content = '') => ({
  id: mkId(), name, content, modified: false,
  created: Date.now(), wordCount: 0,
})

const countWords = (text) =>
  text.trim() ? text.trim().split(/\s+/).length : 0

export const useStore = create(
  persist(
    (set, get) => ({
      // ── FILE SYSTEM ──
      tabs: [],
      activeId: null,

      createTab: (name = 'untitled.md', content = '') => {
        const file = createFile(name, content)
        set(s => ({ tabs: [...s.tabs, file], activeId: file.id }))
        return file.id
      },

      closeTab: (id) => {
        const { tabs, activeId } = get()
        const idx = tabs.findIndex(t => t.id === id)
        if (idx < 0) return
        const next = tabs.filter(t => t.id !== id)
        let newActive = activeId
        if (activeId === id) {
          const fallback = next[Math.min(idx, next.length - 1)]
          newActive = fallback ? fallback.id : null
        }
        set({ tabs: next, activeId: newActive })
      },

      switchTab: (id) => {
        set({ activeId: id })
      },

      updateContent: (id, content) => {
        set(s => ({
          tabs: s.tabs.map(t =>
            t.id === id
              ? { ...t, content, modified: true, wordCount: countWords(content) }
              : t
          )
        }))
      },

      saveTab: (id) => {
        set(s => ({
          tabs: s.tabs.map(t => t.id === id ? { ...t, modified: false } : t)
        }))
      },

      renameTab: (id, name) => {
        set(s => ({
          tabs: s.tabs.map(t => t.id === id ? { ...t, name } : t)
        }))
      },

      getActiveTab: () => {
        const { tabs, activeId } = get()
        return tabs.find(t => t.id === activeId) || null
      },

      // ── UI STATE ──
      theme: 'interstellar',
      splitView: false,
      focusMode: false,
      showWordCount: false,
      showFindBar: false,
      showCmdPalette: false,
      sidebarOpen: true,

      setTheme: (theme) => set({ theme }),
      toggleSplit: () => set(s => ({ splitView: !s.splitView })),
      toggleFocus: () => set(s => ({ focusMode: !s.focusMode })),
      toggleWordCount: () => set(s => ({ showWordCount: !s.showWordCount })),
      toggleFindBar: () => set(s => ({ showFindBar: !s.showFindBar })),
      toggleCmdPalette: () => set(s => ({ showCmdPalette: !s.showCmdPalette })),
      toggleSidebar: () => set(s => ({ sidebarOpen: !s.sidebarOpen })),
      closeFindBar: () => set({ showFindBar: false }),
      closeCmdPalette: () => set({ showCmdPalette: false }),
    }),
    {
      name: 'textforge-store',
      partialize: (s) => ({ tabs: s.tabs, activeId: s.activeId, theme: s.theme }),
      onRehydrateStorage: () => (state) => {
        if (!state) return
        if (!state.tabs || state.tabs.length === 0) {
          const welcome = createFile('welcome.md', WELCOME_CONTENT)
          state.tabs = [welcome]
          state.activeId = welcome.id
        }
      },
    }
  )
)
