import { marked } from 'marked'

marked.setOptions({ breaks: true, gfm: true })

// Render a LaTeX string via KaTeX directly to HTML string
function katexRender(tex, display) {
  try {
    return window.katex.renderToString(tex, {
      displayMode: display,
      throwOnError: false,
      strict: false,
    })
  } catch (e) {
    return `<code style="color:#ef4444">${tex}</code>`
  }
}

// Strategy: extract ALL LaTeX BEFORE marked sees it, swap in placeholders,
// run marked, then re-inject the KaTeX HTML.
// This prevents marked from mangling \\ to \ and & to &amp; inside math.
export function renderMarkdown(text) {
  if (!text) return ''

  const blocks = []
  const mkId = (i) => '\u0000KATEX' + i + '\u0000'

  let src = text

  // 1. Display blocks  $$...$$
  src = src.replace(/\$\$([\s\S]*?)\$\$/g, function(_, tex) {
    const id = mkId(blocks.length)
    blocks.push({ id, html: katexRender(tex.trim(), true) })
    return id
  })

  // 2. Inline blocks  $...$  (no newlines, not empty)
  src = src.replace(/\$([^\n$]{1,400}?)\$/g, function(_, tex) {
    const id = mkId(blocks.length)
    blocks.push({ id, html: katexRender(tex.trim(), false) })
    return id
  })

  // 3. Parse markdown (placeholders pass through safely as text)
  let html
  try {
    html = marked.parse(src)
  } catch (e) {
    html = '<pre style="color:#ef4444">Parse error</pre>'
  }

  // 4. Re-inject KaTeX HTML in place of placeholders
  blocks.forEach(function({ id, html: katexHtml }) {
    html = html.split(id).join(katexHtml)
  })

  return html
}

// No longer needed - KaTeX rendered inside renderMarkdown now
// Kept for API compatibility with PreviewPane
export function applyKatex(_el) {}
