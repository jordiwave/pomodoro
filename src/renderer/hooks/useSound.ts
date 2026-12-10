import { useEffect, useRef, useCallback } from 'react'
import { SOUNDS } from '../types'

type SoundId = 'rain' | 'cafe' | 'ocean' | 'campfire'

function createNoiseBuffer(context: AudioContext, duration: number): AudioBuffer {
  const sampleRate = context.sampleRate
  const length = sampleRate * duration
  const buffer = context.createBuffer(1, length, sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1
  }
  return buffer
}

interface UseSoundResult {
  sounds: typeof SOUNDS
  toggle: (id: SoundId, playing: boolean, volume: number) => void
  beep: () => void
}

export function useSound(): UseSoundResult {
  const audioCtxRef = useRef<AudioContext | null>(null)
  const masterGainRef = useRef<GainNode | null>(null)
  const sourcesRef = useRef<Map<SoundId, AudioBufferSourceNode>>(new Map())
  const buffersRef = useRef<Map<SoundId, AudioBuffer>>(new Map())
  const oceanOscRef = useRef<OscillatorNode | null>(null)
  const oceanGainRef = useRef<GainNode | null>(null)
  const crackleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const init = useCallback(() => {
    if (audioCtxRef.current) return
    const Ctx = window.AudioContext || (window as any).webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    audioCtxRef.current = ctx
    const masterGain = ctx.createGain()
    masterGain.gain.value = 0.5
    masterGain.connect(ctx.destination)
    masterGainRef.current = masterGain

    const noise = createNoiseBuffer(ctx, 2)
    SOUNDS.forEach((s) => {
      buffersRef.current!.set(s.id, noise)
    })
  }, [])

  const ensureStarted = useCallback(() => {
    init()
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume()
    }
  }, [init])

  const stopCrackle = useCallback(() => {
    if (crackleTimerRef.current) {
      clearTimeout(crackleTimerRef.current)
      crackleTimerRef.current = null
    }
  }, [])

  const toggle = useCallback(
    (id: SoundId, playing: boolean, volume: number) => {
      ensureStarted()
      const ctx = audioCtxRef.current!
      const masterGain = masterGainRef.current!

      // Stop existing source for this sound
      const existing = sourcesRef.current.get(id)
      if (existing) {
        try { existing.stop() } catch {}
        existing.disconnect()
        sourcesRef.current.delete(id)
      }

      // Ocean modulation is global; tear down when switching away
      if (id !== 'ocean' && oceanOscRef.current) {
        try { oceanOscRef.current.stop() } catch {}
        oceanOscRef.current.disconnect()
        oceanOscRef.current = null
      }
      if (id !== 'campfire') stopCrackle()

      if (!playing) return

      const source = ctx.createBufferSource()
      const buffer = buffersRef.current!.get(id)
      if (!buffer) return
      source.buffer = buffer
      source.loop = true
      const gain = ctx.createGain()
      gain.gain.value = Math.max(0, Math.min(1, volume))
      source.connect(gain)
      gain.connect(masterGain)
      source.start(0)
      sourcesRef.current.set(id, source)

      // Ocean: slow wave amplitude modulation
      if (id === 'ocean') {
        const osc = ctx.createOscillator()
        const oscGain = ctx.createGain()
        osc.frequency.value = 0.28
        oscGain.gain.value = 0.5
        osc.connect(oscGain)
        oscGain.connect(gain.gain)
        osc.start(0)
        oceanOscRef.current = osc
        oceanGainRef.current = oscGain
      }

      // Campfire: random crackle bursts on top of the noise
      if (id === 'campfire') {
        const crackle = () => {
          if (!playing) return
          const src = ctx.createBufferSource()
          const buffer = buffersRef.current!.get(id)
          if (!buffer) return
          src.buffer = buffer
          const g = ctx.createGain()
          g.gain.value = 0.04 + Math.random() * 0.18
          src.connect(g)
          g.connect(masterGain)
          const now = ctx.currentTime
          src.start(now)
          src.stop(now + 0.08 + Math.random() * 0.25)
          crackleTimerRef.current = setTimeout(crackle, 250 + Math.random() * 900)
        }
        crackleTimerRef.current = setTimeout(crackle, 400)
      }
    },
    [ensureStarted, stopCrackle]
  )

  const beep = useCallback(() => {
    ensureStarted()
    const ctx = audioCtxRef.current!
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(980, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(520, ctx.currentTime + 0.25)
    gain.gain.setValueAtTime(0.18, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0005, ctx.currentTime + 0.35)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.35)
  }, [ensureStarted])

  useEffect(() => {
    return () => {
      stopCrackle()
      if (oceanOscRef.current) {
        try { oceanOscRef.current.stop() } catch {}
        try { oceanOscRef.current.disconnect() } catch {}
      }
      sourcesRef.current.forEach((s) => {
        try { s.stop() } catch {}
        try { s.disconnect() } catch {}
      })
      sourcesRef.current.clear()
      if (audioCtxRef.current) {
        try { audioCtxRef.current.close() } catch {}
      }
    }
  }, [stopCrackle])

  return { sounds: SOUNDS, toggle, beep }
}
