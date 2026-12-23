import { useId } from 'react';

export function LogoMark({ size = 44, className }: { size?: number; className?: string }) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI * 2) / 12;
    return {
      x1: 32 + Math.cos(a) * 22,
      y1: 32 + Math.sin(a) * 22,
      x2: 32 + Math.cos(a) * 27.5,
      y2: 32 + Math.sin(a) * 27.5,
    };
  });
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role="img" aria-label="Sumaq">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D24A58" />
          <stop offset="100%" stopColor="#A82F3D" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="61" height="61" rx="17" fill={`url(#${uid}-bg)`} />
      <rect x="1.5" y="1.5" width="61" height="61" rx="17" fill="none" stroke="#1F2A44" strokeOpacity="0.12" strokeWidth="3" />
      <g stroke="#F2B134" strokeWidth="2.8" strokeLinecap="round">
        {rays.map((r, i) => (
          <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} />
        ))}
      </g>
      <circle cx="32" cy="32" r="18.5" fill="#F2B134" />
      <circle cx="32" cy="32" r="15" fill="#F9C651" opacity="0.6" />
      {/* Llamita */}
      <path d="M27 46 L27 30 Q27 25 32 25 Q37 25 37 30 L37 46 Z" fill="#FFF6E9" />
      <path d="M23.5 19 C 20.5 14 21 8.5 23 7 C 26 10 27.5 14 27.5 19 Z" fill="#FFF6E9" />
      <path d="M40.5 19 C 43.5 14 43 8.5 41 7 C 38 10 36.5 14 36.5 19 Z" fill="#FFF6E9" />
      <ellipse cx="32" cy="24" rx="11" ry="9.5" fill="#FFF6E9" />
      <ellipse cx="32" cy="28.5" rx="6" ry="4.6" fill="#F6D9BD" />
      <circle cx="27.6" cy="22.6" r="1.7" fill="#3A2A22" />
      <circle cx="36.4" cy="22.6" r="1.7" fill="#3A2A22" />
      <ellipse cx="32" cy="27" rx="1.5" ry="1.1" fill="#6B4A36" />
      <path d="M30 29.8 Q32 31.6 34 29.8" fill="none" stroke="#6B4A36" strokeWidth="1.2" strokeLinecap="round" />
      <g fill="none" stroke="#FFF6E9" strokeWidth="2" strokeLinecap="round" opacity="0.9">
        <path d="M30 47 Q32 49 34 47" />
      </g>
      <g fill="none" stroke="#F2B134" strokeWidth="2" strokeLinecap="round" opacity="0.9">
        <path d="M12 57 Q18 51 24 57 T36 57 T48 57 T58 53" />
      </g>
    </svg>
  );
}

export function Logo({
  size = 44,
  compact = false,
  light = false,
  className = '',
}: {
  size?: number;
  compact?: boolean;
  light?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-extrabold tracking-tight ${light ? 'text-white' : 'text-noche'}`}
            style={{ fontSize: Math.round(size * 0.7) }}
          >
            Sumaq
          </span>
          <span
            className={`font-bold uppercase tracking-[0.2em] ${light ? 'text-white/70' : 'text-cochinilla'}`}
            style={{ fontSize: Math.max(8, Math.round(size * 0.2)) }}
          >
            Aprende jugando
          </span>
        </span>
      )}
    </span>
  );
}
