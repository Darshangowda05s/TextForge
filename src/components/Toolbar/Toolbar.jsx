import React from 'react'

const FORMATS = [
  { label:'B',  title:'Bold',       action:'bold'   },
  { label:'I',  title:'Italic',     action:'italic' },
  { label:'{ }',title:'Inline Code',action:'code'   },
  { label:'H',  title:'Heading 2',  action:'heading'},
  { label:'≡',  title:'List',       action:'list'   },
  { label:'❝',  title:'Blockquote', action:'quote'  },
  { label:'∑',  title:'LaTeX Block',action:'latex'  },
  { label:'—',  title:'Divider',    action:'hr'     },
]

const VIEWS = [
  { id:'split',      label:'⊞', title:'Split View'  },
  { id:'focus',      label:'⊙', title:'Focus Mode'  },
  { id:'showWC',     label:'¶', title:'Word Count'  },
  { id:'showFindBar',label:'⌕', title:'Find & Replace (Ctrl+F)' },
]

const applyFormat = (action) => {
  const el = document.getElementById('the-editor')
  if (!el) return
  const s = el.selectionStart, e = el.selectionEnd
  const val = el.value
  const sel = val.substring(s, e) || 'text'
  let ins = '', cursor = [s, e]

  if (action === 'bold')    { ins = `**${sel}**`; cursor = [s+2, s+2+sel.length] }
  if (action === 'italic')  { ins = `*${sel}*`;   cursor = [s+1, s+1+sel.length] }
  if (action === 'code')    { ins = `\`${sel}\``; cursor = [s+1, s+1+sel.length] }
  if (action === 'heading') {
    const ls = val.lastIndexOf('\n', s-1)+1
    const nv = val.substr(0,ls)+'## '+val.substr(ls)
    setNative(el, nv); el.selectionStart=el.selectionEnd=s+3; return
  }
  if (action === 'list') {
  const start = val.lastIndexOf('\n', s - 1) + 1
  const end = val.indexOf('\n', e)
  const blockEnd = end === -1 ? val.length : end

  const block = val.substring(start, blockEnd)

  const newBlock = block
    .split('\n')
    .map(line => line.startsWith('- ') ? line : '- ' + line)
    .join('\n')

  const nv = val.substring(0, start) + newBlock + val.substring(blockEnd)

  setNative(el, nv)
  el.selectionStart = start
  el.selectionEnd = start + newBlock.length
  return
}
  if (action === 'quote') {
    const ls = val.lastIndexOf('\n', s-1)+1
    const nv = val.substr(0,ls)+'> '+val.substr(ls)
    setNative(el, nv); el.selectionStart=el.selectionEnd=s+2; return
  }
  if (action === 'latex')  { ins = `\n$$\n${sel}\n$$\n`; cursor = [s+4, s+4+sel.length] }
  if (action === 'hr')     { ins = '\n---\n'; cursor = [s+5, s+5] }

  if (!ins) return
  const nv = val.substr(0,s)+ins+val.substr(e)
  setNative(el, nv)
  el.selectionStart = cursor[0]; el.selectionEnd = cursor[1]
}

function setNative(el, value) {
  const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype,'value').set
  nativeSetter.call(el, value)
  el.dispatchEvent(new Event('input', { bubbles:true }))
}

const btn = (active) => ({
  background: active ? 'var(--surface2)' : 'none',
  border: active ? '1px solid var(--accent)' : '1px solid transparent',
  color: active ? 'var(--accent2)' : 'var(--text2)',
  padding:'3px 8px', borderRadius:'5px', cursor:'pointer',
  fontSize:'12px', transition:'all .1s', whiteSpace:'nowrap',
})

export default function Toolbar({ splitView, focusMode, showWordCount, showFindBar, onToggleSplit, onToggleFocus, onToggleWordCount, onToggleFind }) {
  const viewState = { split:splitView, focus:focusMode, showWC:showWordCount, showFindBar }
  const viewActions = { split:onToggleSplit, focus:onToggleFocus, showWC:onToggleWordCount, showFindBar:onToggleFind }

  return (
    <div
      id="toolbar"
      style={{
        display:'flex', alignItems:'center', gap:'3px',
        padding:'5px 10px', background:'rgba(13,13,20,0.55)',
        borderBottom:'1px solid var(--border)', flexShrink:0, flexWrap:'wrap',
      }}
    >
      {FORMATS.map(f => (
        <button
          key={f.action}
          title={f.title}
          style={btn(false)}
          onClick={() => applyFormat(f.action)}
          onMouseEnter={e => { e.currentTarget.style.background='var(--surface)'; e.currentTarget.style.color='var(--text)'; e.currentTarget.style.borderColor='var(--border)' }}
          onMouseLeave={e => { e.currentTarget.style.background='none'; e.currentTarget.style.color='var(--text2)'; e.currentTarget.style.borderColor='transparent' }}
        >
          {f.label}
        </button>
      ))}

      <div style={{ width:'1px', height:'18px', background:'var(--border)', margin:'0 4px' }} />

      {VIEWS.map(v => (
        <button
          key={v.id}
          title={v.title}
          style={btn(viewState[v.id])}
          onClick={viewActions[v.id]}
          onMouseEnter={e => { if(!viewState[v.id]) { e.currentTarget.style.background='var(--surface)'; e.currentTarget.style.color='var(--text)' } }}
          onMouseLeave={e => { if(!viewState[v.id]) { e.currentTarget.style.background='none'; e.currentTarget.style.color='var(--text2)' } }}
        >
          {v.label}
        </button>
      ))}
    </div>
  )
}
