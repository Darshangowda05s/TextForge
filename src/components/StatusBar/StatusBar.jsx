import React, { useState, useEffect } from 'react'

const THEME_LABELS = { interstellar:'🌌 Space', marvel:'🦸 Abstract', anime:'🎌 Ocean' }

export default function StatusBar({ activeTab, theme, splitView }) {
  const [cursor, setCursor] = useState({ line:1, col:1 })
  const [saved, setSaved] = useState(true)

  useEffect(() => {
    const el = document.getElementById('the-editor')
    if (!el) return
    const update = () => {
      const val = el.value, sel = el.selectionStart
      const lines = val.substr(0, sel).split('\n')
      setCursor({ line: lines.length, col: lines[lines.length - 1].length + 1 })
    }
    el.addEventListener('keyup', update)
    el.addEventListener('click', update)
    return () => { el.removeEventListener('keyup', update); el.removeEventListener('click', update) }
  }, [])

  useEffect(() => {
    setSaved(!(activeTab?.modified))
  }, [activeTab?.modified])

  const pill = {
    background:'var(--surface)', padding:'1px 10px', borderRadius:'10px',
    color:'var(--accent2)', fontSize:'11px',
  }

  return (
    <div
      id="statusbar"
      style={{
        display:'flex', alignItems:'center', gap:'14px',
        padding:'3px 14px', background:'rgba(13,13,20,0.92)',
        borderTop:'1px solid var(--border)', fontSize:'11px', color:'var(--text3)',
        flexShrink:0,
      }}
    >
      <span>Ln {cursor.line}, Col {cursor.col}</span>
      <span style={pill}>{THEME_LABELS[theme] || theme}</span>
      <span>{splitView ? 'Split' : 'Editor'}</span>
      {activeTab && (
        <span style={{ color:'var(--text3)' }}>{activeTab.name}</span>
      )}
      <span style={{ marginLeft:'auto', color: saved ? 'var(--text3)' : 'var(--accent2)' }}>
        {saved ? '✓ Saved' : '● Modified'}
      </span>
    </div>
  )
}
