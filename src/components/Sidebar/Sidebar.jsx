import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Sidebar({ tabs, activeId, open, onSwitch, onClose, onNew }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id="sidebar"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 220, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          style={{
            background:'rgba(13,13,20,0.75)', borderRight:'1px solid var(--border)',
            display:'flex', flexDirection:'column', overflow:'hidden', flexShrink:0,
          }}
        >
          <div style={{
            padding:'10px 12px 6px', fontSize:'11px', fontWeight:600,
            color:'var(--text3)', textTransform:'uppercase', letterSpacing:'.08em',
            display:'flex', alignItems:'center', justifyContent:'space-between',
            borderBottom:'1px solid var(--border)',
          }}>
            <span>Explorer</span>
            <button
              onClick={onNew}
              title="New File"
              style={{
                background:'none', border:'1px solid var(--border)', color:'var(--text2)',
                cursor:'pointer', padding:'2px 8px', borderRadius:'4px', fontSize:'11px',
                transition:'all .15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--accent)'; e.currentTarget.style.color='var(--text)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text2)' }}
            >
              + New
            </button>
          </div>

          <div style={{ flex:1, overflowY:'auto', padding:'6px 8px' }}>
            <AnimatePresence>
              {tabs.length === 0 && (
                <div style={{ color:'var(--text3)', fontSize:'12px', padding:'20px 8px', textAlign:'center' }}>
                  No open files
                </div>
              )}
              {tabs.map(tab => (
                <motion.div
                  key={tab.id}
                  initial={{ opacity:0, x:-10 }}
                  animate={{ opacity:1, x:0 }}
                  exit={{ opacity:0, x:-10 }}
                  transition={{ duration:0.15 }}
                  onClick={() => onSwitch(tab.id)}
                  style={{
                    display:'flex', alignItems:'center', gap:'6px',
                    padding:'6px 8px', borderRadius:'6px', cursor:'pointer',
                    fontSize:'12px', color: tab.id===activeId ? 'var(--accent2)' : 'var(--text2)',
                    background: tab.id===activeId ? 'var(--surface2)' : 'transparent',
                    transition:'all .12s', position:'relative', marginBottom:'2px',
                  }}
                  onMouseEnter={e => { if(tab.id!==activeId) e.currentTarget.style.background='var(--surface)' }}
                  onMouseLeave={e => { if(tab.id!==activeId) e.currentTarget.style.background='transparent' }}
                >
                  <span style={{ fontSize:'11px', flexShrink:0 }}>
                    {tab.name.endsWith('.md') ? '📝' : tab.name.endsWith('.js') || tab.name.endsWith('.jsx') ? '⚡' : '📄'}
                  </span>
                  <span style={{ flex:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                    {tab.name}
                  </span>
                  {tab.modified && (
                    <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--accent)', flexShrink:0 }} />
                  )}
                  <span
                    onClick={e => { e.stopPropagation(); onClose(tab.id) }}
                    style={{ fontSize:'11px', color:'var(--text3)', cursor:'pointer', padding:'0 2px', flexShrink:0, transition:'color .12s' }}
                    onMouseEnter={e => e.currentTarget.style.color='var(--danger)'}
                    onMouseLeave={e => e.currentTarget.style.color='var(--text3)'}
                  >
                    ✕
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div style={{
            padding:'8px 12px', borderTop:'1px solid var(--border)',
            fontSize:'11px', color:'var(--text3)',
          }}>
            {tabs.length} file{tabs.length !== 1 ? 's' : ''}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
