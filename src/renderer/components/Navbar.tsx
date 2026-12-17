import { Settings as SettingsIcon, Bell } from 'lucide-react'

interface NavbarProps {
  lang: string
  toggleLang: () => void
  onSettings: () => void
  onNotify: () => void
  permission: string
}

export default function Navbar({
  lang,
  toggleLang,
  onSettings,
  onNotify,
  permission,
}: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="brand">
        <div className="tomato" aria-hidden="true" />
        <div className="brand-copy">
          <span>Pomodoro</span>
          <small>Focus, rest, repeat.</small>
        </div>
      </div>
      <div className="nav-right">
        <button
          className="iconbtn"
          onClick={toggleLang}
          title="Language"
          aria-label="Toggle language"
        >
          {lang === 'en' ? 'EN' : '中文'}
        </button>
        <button
          className="iconbtn"
          onClick={onSettings}
          title="Settings"
          aria-label="Open settings"
        >
          <SettingsIcon size={18} />
        </button>
        <button
          className="iconbtn"
          onClick={onNotify}
          title="Notifications"
          aria-label="Notifications"
          disabled={permission === 'denied'}
        >
          <Bell size={18} />
        </button>
      </div>
    </nav>
  )
}
