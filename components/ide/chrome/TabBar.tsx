import { FILE_CONFIG, type FileId } from '../config'

interface TabBarProps {
  openTabs: FileId[]
  activeFile: FileId
  onFileOpen: (id: FileId) => void
  onCloseTab: (e: React.MouseEvent, id: FileId) => void
}

export function TabBar({ openTabs, activeFile, onFileOpen, onCloseTab }: TabBarProps) {
  return (
    <div className="tabs">
      {openTabs.map(id => (
        <div key={id} className={`tab ${id === activeFile ? 'active' : ''}`}>
          <button type="button" className="tab-open" aria-current={id === activeFile ? 'page' : undefined} onClick={() => onFileOpen(id)}>
            <span className="tab-icon" aria-hidden>{FILE_CONFIG[id].icon}</span>
            {FILE_CONFIG[id].name}
          </button>
          <button type="button" className="tab-close" aria-label={`Close ${FILE_CONFIG[id].name}`} onClick={e => onCloseTab(e, id)}>×</button>
        </div>
      ))}
    </div>
  )
}
