// Lightweight Web Audio API UI sound synthesizer (muted by default)

class SoundEngine {
  private ctx: AudioContext | null = null
  private enabled = false

  setEnabled(value: boolean) {
    this.enabled = value
    if (value) {
      this.ensureContext()
    }
  }

  isEnabled() {
    return this.enabled
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  private tone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.04, endFreq?: number) {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(freq, now)
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration)
    }

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + duration + 0.01)
  }

  playKey() {
    this.tone(720 + Math.random() * 140, 0.035, 'square', 0.018)
  }

  playClick() {
    this.tone(540, 0.055, 'triangle', 0.035, 320)
  }

  playOpen() {
    this.tone(320, 0.14, 'sine', 0.04, 680)
  }

  playSuccess() {
    if (!this.enabled) return
    this.tone(523.25, 0.09, 'sine', 0.035)
    setTimeout(() => this.tone(659.25, 0.12, 'sine', 0.035), 75)
  }

  playWarp() {
    this.tone(110, 0.7, 'sawtooth', 0.03, 880)
  }
}

export const soundEngine = new SoundEngine()
