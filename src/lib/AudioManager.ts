export type SoundName = 'click' | 'toggle' | 'open' | 'close' | 'success'

interface Voice {
  /** Base frequency in Hz. */
  frequency: number
  /** Frequency at the end of the envelope — a small fall reads as "tactile". */
  endFrequency?: number
  type: OscillatorType
  /** Peak gain before the decay. Kept low; this should never announce itself. */
  gain: number
  /** Total length in seconds. Above ~120ms a UI sound starts to feel like a toy. */
  duration: number
}

/**
 * Every sound is synthesised rather than loaded from a file. Five short blips
 * would be ~40kb of audio for something most visitors never enable; the
 * oscillator graph is a few hundred bytes of code and has no network cost.
 */
const VOICES: Record<SoundName, Voice> = {
  click: { frequency: 1_180, endFrequency: 880, type: 'sine', gain: 0.05, duration: 0.055 },
  toggle: { frequency: 760, endFrequency: 1_040, type: 'sine', gain: 0.05, duration: 0.07 },
  open: { frequency: 620, endFrequency: 980, type: 'triangle', gain: 0.045, duration: 0.09 },
  close: { frequency: 980, endFrequency: 620, type: 'triangle', gain: 0.045, duration: 0.09 },
  success: { frequency: 880, endFrequency: 1_320, type: 'sine', gain: 0.055, duration: 0.12 },
}

/** Below this gap, repeated triggers stack into a buzz instead of a click. */
const MIN_INTERVAL_MS = 60

export class AudioManager {
  #context: AudioContext | null = null
  #master: GainNode | null = null
  #lastPlayedAt = 0
  #unsupported = false

  /**
   * Browsers only allow an AudioContext to start inside a user gesture, so the
   * graph is built on the first `play()` — which is by definition a gesture.
   */
  #ensureContext(): AudioContext | null {
    if (this.#unsupported) return null
    if (this.#context) return this.#context

    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext

    if (!Ctor) {
      this.#unsupported = true
      return null
    }

    const context = new Ctor()
    const master = context.createGain()
    master.gain.value = 1
    master.connect(context.destination)

    this.#context = context
    this.#master = master
    return context
  }

  play(name: SoundName): void {
    const now = performance.now()
    if (now - this.#lastPlayedAt < MIN_INTERVAL_MS) return

    const context = this.#ensureContext()
    const master = this.#master
    if (!context || !master) return

    // Safari suspends the context when the tab backgrounds.
    if (context.state === 'suspended') void context.resume()

    this.#lastPlayedAt = now

    const voice = VOICES[name]
    const start = context.currentTime
    const end = start + voice.duration

    const oscillator = context.createOscillator()
    oscillator.type = voice.type
    oscillator.frequency.setValueAtTime(voice.frequency, start)
    if (voice.endFrequency !== undefined) {
      oscillator.frequency.exponentialRampToValueAtTime(voice.endFrequency, end)
    }

    // A 4ms attack removes the click-transient that a hard start produces;
    // the exponential release is what makes it read as a physical tick.
    const envelope = context.createGain()
    envelope.gain.setValueAtTime(0.0001, start)
    envelope.gain.exponentialRampToValueAtTime(voice.gain, start + 0.004)
    envelope.gain.exponentialRampToValueAtTime(0.0001, end)

    // Roll off the top end so the tick sits behind the interface, not on top.
    const lowpass = context.createBiquadFilter()
    lowpass.type = 'lowpass'
    lowpass.frequency.value = 2_600
    lowpass.Q.value = 0.7

    oscillator.connect(envelope).connect(lowpass).connect(master)
    oscillator.start(start)
    oscillator.stop(end + 0.02)
    oscillator.onended = () => {
      oscillator.disconnect()
      envelope.disconnect()
      lowpass.disconnect()
    }
  }

  dispose(): void {
    void this.#context?.close()
    this.#context = null
    this.#master = null
  }
}
