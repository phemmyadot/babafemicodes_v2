import { FILE_CONFIG, MOBILE_NAV_IDS, type FileId } from '../config'

// Full words that fit six across a 360px screen.
const LABELS: Record<FileId, string> = {
  readme: 'about', experience: 'work', skills: 'skills', projects: 'projects', blog: 'blog', contact: 'contact',
}

interface MobileNavProps {
  activeFile: FileId
  onFileOpen: (id: FileId) => void
}

export function MobileNav({ activeFile, onFileOpen }: MobileNavProps) {
  return (
    <nav className="mobile-nav">
      {MOBILE_NAV_IDS.map(id => (
        <button
          key={id}
          className={`mobile-nav-item ${activeFile === id ? 'active' : ''}`}
          onClick={() => onFileOpen(id)}
        >
          <span className="mobile-nav-icon">{FILE_CONFIG[id].icon}</span>
          <span className="mobile-nav-label">{LABELS[id]}</span>
        </button>
      ))}
    </nav>
  )
}
