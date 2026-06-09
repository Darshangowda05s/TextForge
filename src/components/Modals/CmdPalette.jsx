import React, { useState, useRef, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { COMMANDS } from '../../utils/constants'

export default function CmdPalette({ onAction, onClose }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef(null)

  useEffect(() => { inputRef.current?.focus() }, [])

  const results = useMemo(() =>
    query
      ? COMMANDS.filter(c => c.label.toLowerCase().includes(query.toLowerCase()))
      : COMMANDS,
    [query]
  )

  useEffect(() => setSelected(0), [results])

  const run = (id) => {
    onClose()
    setTimeout(() => onAction[id]?.(), 50)
  }

  const handleKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s+1, results.length-1)) }
    if (e.key === 'ArrowUp')   { e.preventDefault(); setSelected(s => Math.max(s-1, 0)) }
    if (e.key === 'Enter')     { if(results[selected]) run(results[selected].id) }
    if (e.key === 'Escape')    { onClose() }
  }

  return (
    <div
      style={{
        position:'fixed', inset:0, background:'rgba(0,0,0,0.65)',
        zIndex:300, display:'flex', alignItems:'flex-start', justifyContent:'center',
        paddingTop:'80px', backdropFilter:'blur(6px)',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity:0, scale:0.95, y:-20 }}
        animate={{ opacity:1, scale:1, y:0 }}
        exit={{ opacity:0, scale:0.95, y:-20 }}
        transition={{ duration:0.15 }}
        style={{
          background:'var(--bg3)', border:'1px solid var(--border)',
          borderRadius:'12px', width:'100%', maxWidth:'560px',
          boxShadow:'0 24px 80px rgba(0,0,0,0.7)', overflow:'hidden',
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display:'flex', alignItems:'center', gap:'10px', padding:'12px 16px', borderBottom:'1px solid var(--border)' }}>
          <span style={{ color:'var(--text3)', fontSize:'16px' }}>⌕</span>
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Type a command…"
            style={{
              flex:1, background:'none', border:'none', outline:'none',
              color:'var(--text)', fontSize:'14px', fontFamily:'inherit',
            }}
          />
          <span style={{ fontSize:'11px', color:'var(--text3)', background:'var(--surface)', padding:'2px 8px', borderRadius:'4px' }}>
            ESC
          </span>
        </div>

        <div style={{ maxHeight:'360px', overflowY:'auto' }}>
          {results.length === 0 && (
            <div style={{ padding:'24px', textAlign:'center', color:'var(--text3)', fontSize:'13px' }}>
              No commands found
            </div>
          )}
          {results.map((cmd, i) => (
            <div
              key={cmd.id}
              onClick={() => run(cmd.id)}
              style={{
                display:'flex', alignItems:'center', gap:'12px',
                padding:'10px 16px', cursor:'pointer',
                background: i===selected ? 'var(--surface)' : 'transparent',
                borderLeft: i===selected ? '2px solid var(--accent)' : '2px solid transparent',
                transition:'all .1s',
              }}
              onMouseEnter={() => setSelected(i)}
            >
              <span style={{ fontSize:'16px', width:'24px', textAlign:'center', flexShrink:0 }}>{cmd.icon}</span>
              <span style={{ flex:1, fontSize:'13px', color:'var(--text)' }}>{cmd.label}</span>
              {cmd.key && (
                <span className="cmd-key" style={{ fontSize:'11px', color:'var(--text3)', background:'var(--surface2)', padding:'2px 8px', borderRadius:'4px', fontFamily:'monospace' }}>
                  {cmd.key}
                </span>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
