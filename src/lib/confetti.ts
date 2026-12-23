import confetti from 'canvas-confetti';

const BRAND_COLORS = ['#C83E4D', '#F2B134', '#1EA7A0', '#3FA34D', '#3B82C4', '#7B4BB7', '#FFF6E9'];

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
}

export function fireConfetti(kind: 'small' | 'lesson' | 'big' = 'small'): void {
  if (prefersReducedMotion()) return;
  try {
    if (kind === 'small') {
      confetti({ particleCount: 55, spread: 62, startVelocity: 34, origin: { y: 0.72 }, colors: BRAND_COLORS, scalar: 0.9 });
      return;
    }
    if (kind === 'lesson') {
      confetti({ particleCount: 90, spread: 75, startVelocity: 42, origin: { y: 0.68 }, colors: BRAND_COLORS });
      window.setTimeout(() => {
        confetti({ particleCount: 55, angle: 60, spread: 60, origin: { x: 0, y: 0.75 }, colors: BRAND_COLORS });
        confetti({ particleCount: 55, angle: 120, spread: 60, origin: { x: 1, y: 0.75 }, colors: BRAND_COLORS });
      }, 220);
      return;
    }
    const end = Date.now() + 900;
    const frame = () => {
      confetti({ particleCount: 6, angle: 60, spread: 65, origin: { x: 0, y: 0.7 }, colors: BRAND_COLORS });
      confetti({ particleCount: 6, angle: 120, spread: 65, origin: { x: 1, y: 0.7 }, colors: BRAND_COLORS });
      if (Date.now() < end) window.requestAnimationFrame(frame);
    };
    frame();
  } catch {
    /* si el confeti falla, la celebración sigue */
  }
}
