import React, { useCallback } from 'react'

export default function Editor({ id, value, onChange }) {
  const handleKeyDown = useCallback((e) => {
    // Tab = 2 spaces
    if (e.key === 'Tab') {
      e.preventDefault()
      const el = e.currentTarget
      const s = el.selectionStart, end = el.selectionEnd
      const nv = el.value.substr(0, s) + '  ' + el.value.substr(end)
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set
      nativeSetter.call(el, nv)
      el.dispatchEvent(new Event('input', { bubbles: true }))
      el.selectionStart = el.selectionEnd = s + 2
    }
    // Auto-close brackets
    const pairs = { '(':')', '[':']', '{':'}', '"':'"', "'":"'" }
    if (pairs[e.key]) {
      e.preventDefault()
      const el = e.currentTarget
      const s = el.selectionStart, end = el.selectionEnd
      const sel = el.value.substring(s, end)
      const ins = e.key + (sel || '') + pairs[e.key]
      const nv = el.value.substr(0, s) + ins + el.value.substr(end)
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set
      nativeSetter.call(el, nv)
      el.dispatchEvent(new Event('input', { bubbles: true }))
      el.selectionStart = s + 1; el.selectionEnd = s + 1 + (sel ? sel.length : 0)
    }
  }, [])

  return (
    <textarea
      id={id}
      className="editor-textarea"
      value={value}
      onChange={e => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      spellCheck={false}
      autoCapitalize="off"
      autoCorrect="off"
      placeholder="Start writing… (Markdown + LaTeX supported)"
      style={{ display: 'block' }}
    />
  )
}
