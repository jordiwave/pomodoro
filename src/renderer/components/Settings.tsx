import { TimerSettings } from '../types'

interface SettingsProps {
  settings: TimerSettings
  onChange: (settings: TimerSettings) => void
  onClose: () => void
}

export default function Settings({
  settings,
  onChange,
  onClose,
}: SettingsProps) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>⚙️ Settings</h2>
          <button className="btn-close" onClick={onClose} title="Close">
            ✕
          </button>
        </div>
        <div className="setting-row">
          <label>Focus duration (minutes)</label>
          <input
            type="number"
            min="1"
            max="120"
            value={settings.focusMinutes}
            onChange={(e) =>
              onChange({ ...settings, focusMinutes: Math.max(1, parseInt(e.target.value) || 1) })
            }
          />
        </div>
        <div className="setting-row">
          <label>Short break (minutes)</label>
          <input
            type="number"
            min="1"
            max="60"
            value={settings.shortBreakMinutes}
            onChange={(e) =>
              onChange({
                ...settings,
                shortBreakMinutes: Math.max(1, parseInt(e.target.value) || 1),
              })
            }
          />
        </div>
        <div className="setting-row">
          <label>Long break (minutes)</label>
          <input
            type="number"
            min="1"
            max="60"
            value={settings.longBreakMinutes}
            onChange={(e) =>
              onChange({
                ...settings,
                longBreakMinutes: Math.max(1, parseInt(e.target.value) || 1),
              })
            }
          />
        </div>
        <div className="setting-row">
          <label>Long break after (pomodoros)</label>
          <input
            type="number"
            min="1"
            max="20"
            value={settings.longBreakInterval}
            onChange={(e) =>
              onChange({
                ...settings,
                longBreakInterval: Math.max(1, parseInt(e.target.value) || 1),
              })
            }
          />
        </div>
        <div className="setting-row">
          <label>Auto-start next round</label>
          <input
            type="checkbox"
            checked={settings.autoStart}
            onChange={(e) =>
              onChange({ ...settings, autoStart: e.target.checked })
            }
          />
        </div>
        <div className="modal-actions">
          <button className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={onClose}>
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
