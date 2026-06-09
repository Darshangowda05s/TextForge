import React, { useEffect, useRef, useState } from 'react'
import { renderMarkdown, applyKatex } from '../../features/preview/renderer'
import { PREVIEW_DEBOUNCE } from '../../utils/constants'

export default function PreviewPane({ content }) {
  const ref = useRef(null)
  const timerRef = useRef(null)
  const [html, setHtml] = useState('')

  useEffect(() => {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setHtml(renderMarkdown(content))
    }, PREVIEW_DEBOUNCE)
    return () => clearTimeout(timerRef.current)
  }, [content])

  useEffect(() => {
    if (ref.current) applyKatex(ref.current)
  }, [html])

  return (
    <div
      id="preview-pane"
      style={{
        flex:1, overflowY:'auto', borderLeft:'1px solid var(--border)',
        display:'flex', flexDirection:'column',
      }}
    >
      <div
        ref={ref}
        className="preview-body"
        style={{ padding:'24px 32px', flex:1 }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
