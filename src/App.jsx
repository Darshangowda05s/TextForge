import React, { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { useStore } from './features/fileSystem/store'
import { useCanvasBG } from './hooks/useCanvasBG'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import { useAutosave } from './hooks/useAutosave'
import { exportHTML, exportPDF } from './utils/export'

import Topbar     from './components/Topbar/Topbar'
import Sidebar    from './components/Sidebar/Sidebar'
import TabBar     from './components/Tabs/TabBar'
import Toolbar    from './components/Toolbar/Toolbar'
import Editor     from './components/Editor/Editor'
import PreviewPane from './components/Editor/PreviewPane'
import Divider    from './components/Editor/Divider'
import StatusBar  from './components/StatusBar/StatusBar'
import WordCountPanel from './components/StatusBar/WordCountPanel'
import FindBar    from './components/Modals/FindBar'
import CmdPalette from './components/Modals/CmdPalette'

export default function App() {
  const {
    theme, tabs, activeId,
    splitView, focusMode, showWordCount, showFindBar, showCmdPalette, sidebarOpen,
    createTab, closeTab, switchTab, saveTab, updateContent,
    setTheme, toggleSplit, toggleFocus, toggleWordCount, toggleFindBar,
    toggleCmdPalette, toggleSidebar, closeFindBar, closeCmdPalette,
    getActiveTab,
  } = useStore()

  const activeTab = getActiveTab()

  // Canvas background
  useCanvasBG(theme)

  // Apply theme to body
  useEffect(() => {
    document.body.setAttribute('data-theme', theme)
  }, [theme])

  // Autosave
  useAutosave(activeId, activeTab?.content, (id) => {
    saveTab(id)
  })

  // Drag & drop file open
  useEffect(() => {
    const onDrop = (e) => {
      e.preventDefault()
      const file = e.dataTransfer.files[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = (ev) => createTab(file.name, ev.target.result)
      reader.readAsText(file)
    }
    const onDragOver = (e) => e.preventDefault()
    window.addEventListener('drop', onDrop)
    window.addEventListener('dragover', onDragOver)
    return () => { window.removeEventListener('drop', onDrop); window.removeEventListener('dragover', onDragOver) }
  }, [])

  // Open hidden file input
  const openFile = () => document.getElementById('file-picker').click()
  const newFile  = (name) => {
    if (!name) {
      const n = window.prompt('File name:', 'untitled.md')
      if (!n) return
      name = n
    }
    createTab(name || 'untitled.md', '')
  }
  const saveFile = () => activeId && saveTab(activeId)

  const handleExportHTML = () => {
    if (!activeTab) return
    exportHTML(activeTab.name, activeTab.content)
  }
  const handleExportPDF = () => {
    if (!activeTab) return
    if (!splitView) toggleSplit()
    setTimeout(() => exportPDF(activeTab.name, activeTab.content), 400)
  }

  // Command palette actions
  const cmdActions = {
    new:  () => newFile(),
    open: openFile,
    save: saveFile,
    split: toggleSplit,
    focus: toggleFocus,
    find:  () => { closeCmdPalette(); toggleFindBar() },
    wc:    () => { closeCmdPalette(); toggleWordCount() },
    exportHTML: handleExportHTML,
    exportPDF:  handleExportPDF,
    interstellar: () => setTheme('interstellar'),
    marvel:       () => setTheme('marvel'),
    anime:        () => setTheme('anime'),
  }

  useKeyboardShortcuts({
    save:       saveFile,
    newFile:    () => newFile(),
    open:       openFile,
    find:       toggleFindBar,
    cmdPalette: toggleCmdPalette,
    split:      toggleSplit,
    focus:      toggleFocus,
    escape:     () => {
      if (focusMode) toggleFocus()
      if (showCmdPalette) closeCmdPalette()
      if (showFindBar) closeFindBar()
    },
  })

  // Focus mode class
  useEffect(() => {
    document.body.classList.toggle('focus-mode', focusMode)
  }, [focusMode])

  return (
    <>
      <canvas id="bg-canvas" />

      {/* Hidden file input */}
      <input
        id="file-picker" type="file" accept=".md,.txt,.js,.jsx,.ts,.tsx,.json,.html,.css"
        style={{ display: 'none' }}
        onChange={(e) => {
          const file = e.target.files[0]; if (!file) return
          const r = new FileReader()
          r.onload = (ev) => createTab(file.name, ev.target.result)
          r.readAsText(file)
          e.target.value = ''
        }}
      />

      <div id="app" style={{ position: 'relative', zIndex: 1, height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Topbar
          theme={theme} setTheme={setTheme}
          onNew={() => newFile()} onOpen={openFile} onSave={saveFile}
          onExportHTML={handleExportHTML} onExportPDF={handleExportPDF}
          onToggleSidebar={toggleSidebar}
        />

        <div id="main" style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          <Sidebar
            tabs={tabs} activeId={activeId}
            open={sidebarOpen}
            onSwitch={switchTab} onClose={closeTab} onNew={() => newFile()}
          />

          <div id="editor-area" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div id="tabbar">
              <TabBar tabs={tabs} activeId={activeId} onSwitch={switchTab} onClose={closeTab} onNew={() => newFile()} />
            </div>

            <div id="toolbar">
              <Toolbar
                splitView={splitView} focusMode={focusMode}
                showWordCount={showWordCount} showFindBar={showFindBar}
                onToggleSplit={toggleSplit} onToggleFocus={toggleFocus}
                onToggleWordCount={toggleWordCount} onToggleFind={toggleFindBar}
              />
            </div>

            <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
              {showFindBar && (
                <FindBar
                  editorId="the-editor"
                  onClose={closeFindBar}
                />
              )}

              <div id="editor-pane" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <div id="editor-scroll" style={{ flex: 1, overflow: 'auto', padding: '20px 24px' }}>
                  <Editor
                    id="the-editor"
                    value={activeTab?.content || ''}
                    onChange={(val) => activeId && updateContent(activeId, val)}
                  />
                </div>
              </div>

              {splitView && <Divider />}

              {splitView && (
                <PreviewPane content={activeTab?.content || ''} />
              )}

              {showWordCount && (
                <WordCountPanel content={activeTab?.content || ''} />
              )}
            </div>

            <div id="statusbar">
              <StatusBar activeTab={activeTab} theme={theme} splitView={splitView} />
            </div>
          </div>
        </div>
      </div>

      {showCmdPalette && (
        <CmdPalette onAction={cmdActions} onClose={closeCmdPalette} />
      )}

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: 'var(--bg3)',
            color: 'var(--text)',
            border: '1px solid var(--border)',
            borderRadius: '20px',
            fontSize: '13px',
            padding: '8px 18px',
          },
          success: { iconTheme: { primary: 'var(--accent)', secondary: 'var(--bg)' } },
        }}
      />
    </>
  )
}
