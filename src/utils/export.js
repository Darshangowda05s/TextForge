import { marked } from 'marked'

export function exportHTML(name, content) {
  const body = marked.parse(content || '')
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
<style>
  body{font-family:system-ui,sans-serif;max-width:800px;margin:48px auto;padding:0 24px;line-height:1.75;color:#1a1a2e;background:#fff}
  h1,h2,h3{color:#3730a3;font-weight:700}
  h1{font-size:2em;border-bottom:2px solid #e2e8f0;padding-bottom:.4em}
  code{background:#f1f5f9;padding:2px 7px;border-radius:5px;font-size:.875em}
  pre{background:#1e1e32;color:#e2e8f0;padding:1.2em;border-radius:10px;overflow-x:auto}
  pre code{background:none;color:inherit}
  blockquote{border-left:4px solid #6c63ff;padding-left:1em;color:#64748b;margin:1em 0}
  table{border-collapse:collapse;width:100%}
  th,td{border:1px solid #e2e8f0;padding:10px 14px;text-align:left}
  th{background:#f8fafc;font-weight:600}
  a{color:#6c63ff}
  img{max-width:100%;border-radius:8px}
</style>
</head>
<body>${body}</body>
</html>`
  downloadBlob(name.replace(/\.[^.]+$/, '') + '.html', html, 'text/html')
}

export function exportPDF(name, content) {
  const body = marked.parse(content || '')
  const win = window.open('', '_blank')
  win.document.write(`<!DOCTYPE html><html><head>
<title>${name}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
<style>body{font-family:Georgia,serif;max-width:700px;margin:auto;padding:40px;line-height:1.8}h1,h2,h3{color:#3730a3}code{background:#f1f5f9;padding:2px 5px;border-radius:3px}pre{background:#1e1e32;color:#e2e8f0;padding:1em;border-radius:6px}</style>
</head><body>${body}<script>window.onload=()=>window.print()<\/script></body></html>`)
  win.document.close()
}

function downloadBlob(name, content, type) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([content], { type }))
  a.download = name
  a.click()
  URL.revokeObjectURL(a.href)
}
