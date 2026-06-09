import React, { useRef, useState } from 'react'

export default function Divider() {
  const [dragging, setDragging] = useState(false)
  const startRef = useRef(null)

  const onMouseDown = (e) => {
    e.preventDefault()
    setDragging(true)
    const ep = document.getElementById('editor-pane')
    const pp = document.getElementById('preview-pane')
    if (!ep || !pp) return
    startRef.current = { x: e.clientX, leftW: ep.offsetWidth, rightW: pp.offsetWidth }

    const onMove = (ev) => {
      if (!startRef.current) return
      const dx = ev.clientX - startRef.current.x
      const total = startRef.current.leftW + startRef.current.rightW
      const newL = Math.max(200, Math.min(total - 200, startRef.current.leftW + dx))
      ep.style.flex = 'none'; ep.style.width = newL + 'px'
      pp.style.flex = 'none'; pp.style.width = (total - newL) + 'px'
    }
    const onUp = () => {
      setDragging(false)
      startRef.current = null
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }

  return (
    <div
      onMouseDown={onMouseDown}
      style={{
        width:'4px', background: dragging ? 'var(--accent)' : 'var(--border)',
        cursor:'col-resize', flexShrink:0, transition:'background .15s',
        userSelect:'none',
      }}
      onMouseEnter={e => e.currentTarget.style.background='var(--accent)'}
      onMouseLeave={e => { if(!dragging) e.currentTarget.style.background='var(--border)' }}
    />
  )
}
