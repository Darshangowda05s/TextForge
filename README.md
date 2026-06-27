# ⬡ TextForge

A blazing-fast, immersive Markdown + LaTeX editor built with React, Zustand, Framer Motion, and Vite.

---

##  Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

```bash
# Production build
npm run build
npm run preview
```

---


## 📁 Project Structure

```
src/
├── App.jsx                          # Root: wires all features
├── main.jsx                         # Entry point
├── index.css                        # Global styles + theme tokens
│
├── components/
│   ├── Topbar/Topbar.jsx            # Top nav bar + theme switcher
│   ├── Sidebar/Sidebar.jsx          # File explorer sidebar
│   ├── Tabs/TabBar.jsx              # Multi-tab bar
│   ├── Toolbar/Toolbar.jsx          # Markdown formatting toolbar
│   ├── Editor/
│   │   ├── Editor.jsx               # Textarea with tab/autocomplete
│   │   ├── PreviewPane.jsx          # Live Markdown + KaTeX preview
│   │   └── Divider.jsx              # Draggable split-view divider
│   ├── StatusBar/
│   │   ├── StatusBar.jsx            # Bottom status bar
│   │   └── WordCountPanel.jsx       # Word/char/line stats panel
│   └── Modals/
│       ├── FindBar.jsx              # Find & Replace bar
│       └── CmdPalette.jsx           # VS Code-style command palette
│
├── features/
│   ├── fileSystem/store.js          # Zustand store (tabs, UI state)
│   └── preview/renderer.js          # Marked + KaTeX render helpers
│
├── hooks/
│   ├── useCanvasBG.js               # Animated canvas backgrounds
│   ├── useAutosave.js               # 2s debounce autosave
│   └── useKeyboardShortcuts.js      # Global keyboard handlers
│
└── utils/
    ├── constants.js                 # Welcome content, commands list
    └── export.js                    # HTML + PDF export
```

---

## ✨ Features

| Feature | Details |
|---------|---------|
| Multi-tab editor | Open unlimited files, each in its own tab |
| File system | Create, open (local files), save, close |
| Markdown preview | Split view with live rendering via `marked` |
| LaTeX | `$inline$` and `$$block$$` via KaTeX |
| Draggable split | Resize editor/preview pane freely |
| Focus mode | F11 — hides all chrome for distraction-free writing |
| Word count | Words, characters, lines, sentences, read time |
| Find & Replace | Single + replace-all with match counter |
| Auto-save | Saves to localStorage 2s after last keystroke |
| Export HTML | Clean standalone HTML file |
| Export PDF | Opens print dialog on rendered preview |
| Command palette | Ctrl+K — VS Code-style fuzzy command search |
| Drag & drop | Drop `.md`/`.txt` files onto the window |

---

## 🎨 Themes

| Theme | Description |
|-------|-------------|
| 🌌 Interstellar | Animated drifting starfield, deep indigo/purple palette |
| 🦸 Marvel | Hex-grid shimmer on deep crimson, bold red accents |
| 🎌 Anime | Floating luminous orbs on deep violet, pink/purple neons |

Switch themes using the dot buttons in the top-right corner. All theme changes persist via localStorage.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+S` | Save current file |
| `Ctrl+N` | New file |
| `Ctrl+O` | Open local file |
| `Ctrl+F` | Find & Replace |
| `Ctrl+K` | Command Palette |
| `Ctrl+\` | Toggle Split View |
| `F11` | Toggle Focus Mode |
| `Escape` | Close modals / exit focus mode |
| `Tab` | Insert 2 spaces |

---

## 🛠 Tech Stack

- **React 18** — functional components + hooks
- **Zustand** — global state with localStorage persistence
- **Framer Motion** — smooth animations
- **Marked** — Markdown parsing
- **KaTeX** — LaTeX math rendering
- **Tailwind CSS** — utility classes
- **Vite** — blazing-fast bundler
- **react-hot-toast** — toast notifications
