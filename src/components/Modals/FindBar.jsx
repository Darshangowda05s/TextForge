import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

export default function FindBar({ editorId, onClose }) {
  const [find, setFind]       = useState('')
  const [replace, setReplace] = useState('')
  const [matchCount, setMatchCount] = useState(0)
  const findRef = useRef(null)

  useEffect(() => { findRef.current?.focus() }, [])

  const getEl = () => document.getElementById(editorId)

  const countMatches = (needle, text) => {
    if (!needle) return 0
    try { return (text.match(new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length }
    catch { return 0 }
  }

  const handleFindChange = (v) => {
    setFind(v)
    const el = getEl()
    if (el) setMatchCount(countMatches(v, el.value))
  }

  const doReplace = () => {
    const el = getEl(); if (!el || !find) return
    const idx = el.value.indexOf(find)
    if (idx < 0) { toast.error('Not found'); return }
    const nv = el.value.substring(0, idx) + replace + el.value.substring(idx + find.length)
    setNative(el, nv)
    setMatchCount(countMatches(find, nv))
    toast.success('Replaced 1 occurrence')
  }

  const doReplaceAll = () => {
    const el = getEl(); if (!el || !find) return
    const escaped = find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const count = (el.value.match(new RegExp(escaped, 'g')) || []).length
    if (!count) { toast.error('Not found'); return }
    const nv = el.value.replace(new RegExp(escaped, 'g'), replace)
    setNative(el, nv)
    setMatchCount(0)
    toast.success(`Replaced ${count} occurrence${count > 1 ? 's' : ''}`)
  }

  function setNative(el, value) {
    Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set.call(el, value)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }

  const inp = {
    background:'var(--surface)', border:'1px solid var(--border)',
    color:'var(--text)', padding:'5px 10px', borderRadius:'6px',
    fontSize:'12px', outline:'none', transition:'border-color .15s',
  }
  const fbtn = {
    background:'var(--surface)', border:'1px solid var(--border)',
    color:'var(--text2)', padding:'4px 10px', borderRadius:'6px',
    cursor:'pointer', fontSize:'12px', transition:'all .15s', whiteSpace:'nowrap',
  }

  return (
    <motion.div
      initial={{ opacity:0, y:-10 }}
      animate={{ opacity:1, y:0 }}
      exit={{ opacity:0, y:-10 }}
      transition={{ duration:0.15 }}
      style={{
        position:'absolute', top:'8px', right:'16px', zIndex:100,
        background:'var(--bg3)', border:'1px solid var(--border)',
        borderRadius:'10px', padding:'10px 14px',
        display:'flex', alignItems:'center', gap:'8px',
        boxShadow:'0 8px 30px rgba(0,0,0,0.5)',
      }}
    >
      <input
        ref={findRef}
        style={{ ...inp, width:'160px' }}
        placeholder="Find…"
        value={find}
        onChange={e => handleFindChange(e.target.value)}
        onFocus={e => e.target.style.borderColor='var(--accent)'}
        onBlur={e => e.target.style.borderColor='var(--border)'}
        onKeyDown={e => { if(e.key==='Escape') onClose(); if(e.key==='Enter') doReplace() }}
      />
      {find && (
        <span style={{ fontSize:'11px', color:'var(--text3)', whiteSpace:'nowrap' }}>
          {matchCount} match{matchCount !== 1 ? 'es' : ''}
        </span>
      )}
      <input
        style={{ ...inp, width:'140px' }}
        placeholder="Replace…"
        value={replace}
        onChange={e => setReplace(e.target.value)}
        onFocus={e => e.target.style.borderColor='var(--accent)'}
        onBlur={e => e.target.style.borderColor='var(--border)'}
        onKeyDown={e => { if(e.key==='Escape') onClose(); if(e.key==='Enter') doReplaceAll() }}
      />
      <button style={fbtn} onClick={doReplace}
        onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--accent)';e.currentTarget.style.color='var(--text)'}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--text2)'}}>
        Replace
      </button>
      <button style={fbtn} onClick={doReplaceAll}
        onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--accent)';e.currentTarget.style.color='var(--text)'}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--text2)'}}>
        All
      </button>
      <button
        onClick={onClose}
        style={{ background:'none', border:'none', color:'var(--text3)', cursor:'pointer', fontSize:'16px', padding:'0 4px', transition:'color .12s' }}
        onMouseEnter={e=>e.currentTarget.style.color='var(--danger)'}
        onMouseLeave={e=>e.currentTarget.style.color='var(--text3)'}
      >
        ✕
      </button>
    </motion.div>
  )
}
