import type { Lang } from '../types';

let cachedVoices: SpeechSynthesisVoice[] = [];

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices.length) cachedVoices = voices;
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
}

function pickVoice(lang: Lang): SpeechSynthesisVoice | undefined {
  const voices = loadVoices();
  const wanted = lang === 'en' ? ['en-US', 'en-GB', 'en'] : ['es-PE', 'es-419', 'es-MX', 'es-US', 'es-ES', 'es'];
  for (const prefix of wanted) {
    const voice = voices.find((v) => v.lang.toLowerCase().startsWith(prefix.toLowerCase()));
    if (voice) return voice;
  }
  return undefined;
}

export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/** Lee un texto en voz alta con la voz del dispositivo. Devuelve false si no hay síntesis de voz. */
export function speak(text: string, lang: Lang = 'es'): boolean {
  if (!canSpeak() || !text.trim()) return false;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'en' ? 'en-US' : 'es-PE';
    utterance.rate = lang === 'en' ? 0.82 : 0.95;
    utterance.pitch = 1.05;
    const voice = pickVoice(lang);
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking(): void {
  if (canSpeak()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* sin problema */
    }
  }
}
