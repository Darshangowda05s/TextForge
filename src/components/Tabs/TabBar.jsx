import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function TabBar({ tabs, activeId, onSwitch, onClose, onNew }) {
  return (
    <div
      style={{
        display:'flex', alignItems:'flex-end',
        background:'rgba(13,13,20,0.65)',
        borderBottom:'1px solid var(--border)',
        height:'calc(var(--tab-h) + 2px)',
        overflowX:'auto', overflowY:'hidden', flexShrink:0,
      }}
    >
      <AnimatePresence initial={false}>
        {tabs.map(tab => (
          <motion.div
            key={tab.id}
            initial={{ opacity:0, y:6, scaleX:0.9 }}
            animate={{ opacity:1, y:0, scaleX:1 }}
            exit={{ opacity:0, y:6, scaleX:0.9 }}
            transition={{ duration:0.15 }}
            onClick={() => onSwitch(tab.id)}
            style={{
              display:'flex', alignItems:'center', gap:'6px',
              padding:'0 14px', height:'var(--tab-h)',
              cursor:'pointer', borderRadius:'6px 6px 0 0',
              fontSize:'12px', whiteSpace:'nowrap', flexShrink:0,
              position:'relative', marginRight:'2px',
              border: tab.id===activeId ? '1px solid var(--border)' : '1px solid transparent',
              borderBottom: tab.id===activeId ? '1px solid var(--bg2)' : '1px solid transparent',
              background: tab.id===activeId ? 'var(--bg2)' : 'transparent',
              color: tab.id===activeId ? 'var(--text)' : 'var(--text3)',
              transition:'color .12s, background .12s',
            }}
            onMouseEnter={e => { if(tab.id!==activeId) { e.currentTarget.style.background='var(--surface)'; e.currentTarget.style.color='var(--text2)' } }}
            onMouseLeave={e => { if(tab.id!==activeId) { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--text3)' } }}
          >
            {tab.modified && (
              <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--accent)', flexShrink:0 }} />
            )}
            <span>{tab.name}</span>
            <button
              onClick={e => { e.stopPropagation(); onClose(tab.id) }}
              style={{
                background:'none', border:'none', color:'var(--text3)', cursor:'pointer',
                fontSize:'13px', lineHeight:1, padding:'0 2px', borderRadius:'3px',
                opacity: tab.id===activeId ? 1 : 0, transition:'opacity .1s, color .1s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color='var(--danger)'; e.currentTarget.parentElement.querySelector('button').style.opacity=1 }}
              onMouseLeave={e => { e.currentTarget.style.color='var(--text3)' }}
            >
              ✕
            </button>
          </motion.div>
        ))}
      </AnimatePresence>

      <button
        onClick={onNew}
        style={{
          background:'none', border:'none', color:'var(--text3)',
          cursor:'pointer', padding:'0 14px', fontSize:'18px',
          height:'var(--tab-h)', flexShrink:0, transition:'color .15s',
        }}
        onMouseEnter={e => e.currentTarget.style.color='var(--accent)'}
        onMouseLeave={e => e.currentTarget.style.color='var(--text3)'}
        title="New Tab"
      >
        +
      </button>
    </div>
  )
}
