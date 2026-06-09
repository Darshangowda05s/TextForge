import React from 'react'

const THEMES = [
  { id: 'interstellar', label: 'Interstellar 🌌', bg: 'radial-gradient(circle,#6c63ff,#0d0d40)' },
  { id: 'marvel',       label: 'Marvel 🦸',       bg: 'radial-gradient(circle,#e53e3e,#1a0000)' },
  { id: 'anime',        label: 'Anime 🎌',         bg: 'radial-gradient(circle,#f472b6,#7c3aed)' },
]

const s = {
  bar: {
    display:'flex', alignItems:'center', gap:'6px', padding:'6px 14px',
    background:'rgba(13,13,20,0.88)', backdropFilter:'blur(14px)',
    borderBottom:'1px solid var(--border)', flexShrink:0, zIndex:10,
  },
  logo: {
    fontSize:'15px', fontWeight:700, marginRight:'8px',
    background:'linear-gradient(135deg,var(--accent),var(--accent2))',
    WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
    whiteSpace:'nowrap',
  },
  btn: {
    background:'rgba(255,255,255,0.05)', border:'1px solid var(--border)',
    color:'var(--text2)', padding:'4px 10px', borderRadius:'6px',
    cursor:'pointer', fontSize:'12px', transition:'all .15s', whiteSpace:'nowrap',
  },
  sep: { width:'1px', height:'18px', background:'var(--border)', margin:'0 2px' },
  themeSwitcher: { display:'flex', gap:'6px', marginLeft:'auto', alignItems:'center' },
  dot: (active) => ({
    width:'20px', height:'20px', borderRadius:'50%', cursor:'pointer',
    border: active ? '2px solid white' : '2px solid transparent',
    transform: active ? 'scale(1.2)' : 'scale(1)',
    transition:'all .2s', flexShrink:0,
  }),
}

export default function Topbar({ theme, setTheme, onNew, onOpen, onSave, onExportHTML, onExportPDF, onToggleSidebar }) {
  const btnHover = (e) => {
    e.currentTarget.style.background = 'var(--surface2)'
    e.currentTarget.style.color = 'var(--text)'
    e.currentTarget.style.borderColor = 'var(--accent)'
  }
  const btnOut = (e) => {
    e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
    e.currentTarget.style.color = 'var(--text2)'
    e.currentTarget.style.borderColor = 'var(--border)'
  }

  return (
    <div style={s.bar} id="topbar">
      <span style={s.logo}>⬡ TextForge</span>

      {[
        ['☰', onToggleSidebar],
        ['New', onNew],
        ['Open', onOpen],
        ['Save', onSave],
      ].map(([label, fn]) => (
        <button key={label} style={s.btn} onClick={fn} onMouseEnter={btnHover} onMouseLeave={btnOut}>
          {label}
        </button>
      ))}

      <div style={s.sep} />

      {[
        ['Export HTML', onExportHTML],
        ['Export PDF', onExportPDF],
      ].map(([label, fn]) => (
        <button key={label} style={s.btn} onClick={fn} onMouseEnter={btnHover} onMouseLeave={btnOut}>
          {label}
        </button>
      ))}

      <div style={s.themeSwitcher}>
        {THEMES.map(t => (
          <div
            key={t.id}
            title={t.label}
            style={{ ...s.dot(theme === t.id), background: t.bg }}
            onClick={() => setTheme(t.id)}
          />
        ))}
      </div>
    </div>
  )
}
