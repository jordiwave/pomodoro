import { Headphones, Volume2, VolumeX } from 'lucide-react'
import { SoundItem } from '../types'

interface SoundPanelProps {
  sounds: SoundItem[]
  playing: Record<string, boolean>
  volumes: Record<string, number>
  onToggle: (id: string, playing: boolean, volume: number) => void
  onVolumeChange: (id: string, value: number) => void
}

export default function SoundPanel({
  sounds,
  playing,
  volumes,
  onToggle,
  onVolumeChange,
}: SoundPanelProps) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div className="panel-title">
          <span className="panel-icon">
            <Headphones size={18} />
          </span>
          <div>
            <h2>Ambient sounds</h2>
            <p>Build your focus atmosphere</p>
          </div>
        </div>
      </div>
      <div className="sound-list">
        {sounds.map((sound) => {
          const isPlaying = playing[sound.id] === true
          const volume = volumes[sound.id] ?? 0.5
          return (
            <div key={sound.id} className="sound-row">
              <span className="sound-label">
                <span className="sound-emoji" aria-hidden="true">{sound.icon}</span>
                {sound.label}
              </span>
              <button
                className={`sound-toggle ${isPlaying ? 'active' : ''}`}
                onClick={() =>
                  onToggle(sound.id, !isPlaying, volumes[sound.id] ?? 0.5)
                }
                aria-pressed={isPlaying}
                title={isPlaying ? 'Stop' : 'Play'}
                aria-label={`${isPlaying ? 'Stop' : 'Play'} ${sound.label}`}
              />
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => onVolumeChange(sound.id, parseFloat(e.target.value))}
                className="volume"
                disabled={!isPlaying}
                aria-label={`${sound.label} volume`}
              />
              {!isPlaying && <VolumeX size={14} className="muted-icon" />}
              {isPlaying && <Volume2 size={14} className="muted-icon" />}
            </div>
          )
        })}
      </div>
      <div className="panel-footer sound-hint">
        Mix sounds and adjust their volume as needed.
      </div>
    </section>
  )
}
