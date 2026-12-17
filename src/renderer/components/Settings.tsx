import { Settings as SettingsIcon, X } from 'lucide-react'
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
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
      >
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-icon">
              <SettingsIcon size={20} />
            </span>
            <div>
              <h2 id="settings-title">Timer settings</h2>
              <p>Shape a rhythm that works for you.</p>
            </div>
          </div>
          <button
            className="btn-close"
            onClick={onClose}
            title="Close"
            aria-label="Close settings"
          >
            <X size={18} />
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
          <label className="switch">
            <input
              type="checkbox"
              checked={settings.autoStart}
              onChange={(e) =>
                onChange({ ...settings, autoStart: e.target.checked })
              }
            />
            <span aria-hidden="true" />
          </label>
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
