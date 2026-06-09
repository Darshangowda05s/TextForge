import React, { useMemo } from 'react'
import { motion } from 'framer-motion'

export default function WordCountPanel({ content }) {
  const stats = useMemo(() => {
    const text = content || ''
    const words = text.trim() ? text.trim().split(/\s+/).length : 0
    const chars = text.length
    const charsNoSpace = text.replace(/\s/g, '').length
    const lines = text.split('\n').length
    const sentences = text.split(/[.!?]+/).filter(Boolean).length
    const readTime = Math.ceil(words / 200)
    return { words, chars, charsNoSpace, lines, sentences, readTime }
  }, [content])

  const row = (label, val) => (
    <div style={{ marginBottom:'16px' }}>
      <div style={{ fontSize:'11px', color:'var(--text3)', marginBottom:'3px', textTransform:'uppercase', letterSpacing:'.06em' }}>{label}</div>
      <div style={{ fontSize:'24px', fontWeight:700, color:'var(--accent2)', fontVariantNumeric:'tabular-nums' }}>
        {val.toLocaleString()}
      </div>
    </div>
  )

  return (
    <motion.div
      initial={{ width:0, opacity:0 }}
      animate={{ width:180, opacity:1 }}
      exit={{ width:0, opacity:0 }}
      transition={{ duration:0.2 }}
      style={{
        background:'var(--surface)', borderLeft:'1px solid var(--border)',
        padding:'16px 14px', flexShrink:0, overflowY:'auto',
      }}
    >
      {row('Words', stats.words)}
      {row('Characters', stats.chars)}
      {row('No spaces', stats.charsNoSpace)}
      {row('Lines', stats.lines)}
      {row('Sentences', stats.sentences)}
      <div style={{ marginBottom:'16px' }}>
        <div style={{ fontSize:'11px', color:'var(--text3)', marginBottom:'3px', textTransform:'uppercase', letterSpacing:'.06em' }}>Read time</div>
        <div style={{ fontSize:'24px', fontWeight:700, color:'var(--accent2)' }}>{stats.readTime}m</div>
      </div>
    </motion.div>
  )
}
