type SoundName = 'click' | 'correct' | 'wrong' | 'win' | 'coin' | 'pop';

let ctx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(audio: AudioContext, freq: number, start: number, duration: number, type: OscillatorType, gainValue: number): void {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audio.currentTime + start);
  gain.gain.setValueAtTime(0.0001, audio.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(gainValue, audio.currentTime + start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + start + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(audio.currentTime + start);
  osc.stop(audio.currentTime + start + duration + 0.03);
}

/** Sonidos breves sintetizados; no requieren archivos de audio. */
export function playSound(name: SoundName, enabled: boolean): void {
  if (!enabled) return;
  const audio = getContext();
  if (!audio) return;
  try {
    switch (name) {
      case 'click':
        tone(audio, 520, 0, 0.06, 'triangle', 0.06);
        break;
      case 'correct':
        tone(audio, 660, 0, 0.12, 'triangle', 0.12);
        tone(audio, 880, 0.1, 0.18, 'triangle', 0.12);
        break;
      case 'wrong':
        tone(audio, 220, 0, 0.16, 'sawtooth', 0.06);
        tone(audio, 180, 0.12, 0.2, 'sawtooth', 0.05);
        break;
      case 'win':
        [523, 659, 784, 1047].forEach((f, i) => tone(audio, f, i * 0.11, 0.25, 'triangle', 0.12));
        break;
      case 'coin':
        tone(audio, 988, 0, 0.08, 'square', 0.05);
        tone(audio, 1319, 0.07, 0.18, 'square', 0.05);
        break;
      case 'pop':
        tone(audio, 760, 0, 0.08, 'sine', 0.09);
        break;
    }
  } catch {
    /* si el audio falla, la app sigue funcionando */
  }
}
