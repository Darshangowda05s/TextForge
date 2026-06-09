export const WELCOME_CONTENT = `# Welcome to TextForge ⬡

> A blazing-fast Markdown & LaTeX editor with immersive themes.

## Quick Start

- **Bold**: \`**text**\` → **text**
- *Italic*: \`*text*\` → *italic*
- \`Code\`: backticks
- Split view: click **⊞** in the toolbar

## LaTeX

Inline math: $E = mc^2$

Block math:
$$
\\\\int_{-\\\\infty}^{\\\\infty} e^{-x^2}\\, dx = \\\\sqrt{\\\\pi}
$$

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| \`Ctrl+S\` | Save |
| \`Ctrl+F\` | Find & Replace |
| \`Ctrl+K\` | Command Palette |
| \`Ctrl+N\` | New File |
| \`Ctrl+O\` | Open File |
| \`Ctrl+\\\\\` | Toggle Split View |
| \`F11\` | Focus Mode |

## Themes

Switch between **Interstellar** 🌌, **Marvel** 🦸, and **Anime** 🎌 using the dots in the top-right corner.

---
*Start typing to begin your journey.*
`

export const AUTOSAVE_DELAY = 2000
export const PREVIEW_DEBOUNCE = 250

export const COMMANDS = [
  { id: 'new',      label: 'New File',          key: 'Ctrl+N',     icon: '📄' },
  { id: 'open',     label: 'Open File',          key: 'Ctrl+O',     icon: '📂' },
  { id: 'save',     label: 'Save',               key: 'Ctrl+S',     icon: '💾' },
  { id: 'split',    label: 'Toggle Split View',  key: 'Ctrl+\\',    icon: '⊞'  },
  { id: 'focus',    label: 'Toggle Focus Mode',  key: 'F11',        icon: '⊙'  },
  { id: 'find',     label: 'Find & Replace',     key: 'Ctrl+F',     icon: '⌕'  },
  { id: 'wc',       label: 'Word Count',         key: '',           icon: '¶'  },
  { id: 'exportHTML', label: 'Export as HTML',   key: '',           icon: '🌐' },
  { id: 'exportPDF',  label: 'Export as PDF',    key: '',           icon: '📑' },
  { id: 'interstellar', label: 'Theme: Interstellar', key: '',      icon: '🌌' },
  { id: 'marvel',   label: 'Theme: Marvel',      key: '',           icon: '🦸' },
  { id: 'anime',    label: 'Theme: Anime',       key: '',           icon: '🎌' },
]
