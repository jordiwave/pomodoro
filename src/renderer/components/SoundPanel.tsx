import { Volume2, VolumeX } from 'lucide-react'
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
      <div className="panel-title">
        <span>🎵</span> White Noise
      </div>
      <div className="sound-list">
        {sounds.map((sound) => {
          const isPlaying = playing[sound.id] === true
          const volume = volumes[sound.id] ?? 0.5
          return (
            <div key={sound.id} className="sound-row">
              <span className="sound-label">
                {sound.icon} {sound.label}
              </span>
              <button
                className={`sound-toggle ${isPlaying ? 'active' : ''}`}
                onClick={() =>
                  onToggle(sound.id, !isPlaying, volumes[sound.id] ?? 0.5)
                }
                aria-pressed={isPlaying}
                title={isPlaying ? 'Stop' : 'Play'}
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
              />
              {!isPlaying && <VolumeX size={14} className="muted-icon" />}
              {isPlaying && <Volume2 size={14} className="muted-icon" />}
            </div>
          )
        })}
      </div>
      <div className="count">
        Click any sound to toggle it on/off. Adjust volume with the slider.
      </div>
    </section>
  )
}
