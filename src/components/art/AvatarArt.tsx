import { useId } from 'react';
import type { AvatarConfig } from '../../types';
import { getHairColor, getSkinTone } from '../../data/catalog';

const TORSO = 'M64 240 C 60 196 82 166 120 166 C 158 166 180 196 176 240 Z';

const OUTFIT_BASE: Record<string, string> = {
  outfit_casual: '#1EA7A0',
  outfit_colegio: '#F1E2C8',
  outfit_andino: '#C83E4D',
  outfit_deporte: '#3B82C4',
  outfit_explorador: '#C9A46E',
  outfit_artista: '#7B4BB7',
  outfit_selva: '#3FA34D',
  outfit_inti: '#F2B134',
};

function OutfitDecor({ id }: { id: string }) {
  switch (id) {
    case 'outfit_casual':
      return (
        <g>
          <rect x="56" y="192" width="128" height="12" fill="#FFF6E9" opacity="0.92" />
          <circle cx="120" cy="221" r="8" fill="#FFF6E9" opacity="0.85" />
        </g>
      );
    case 'outfit_colegio':
      return (
        <g>
          <path d="M96 166 L120 200 L144 166" fill="none" stroke="#C83E4D" strokeWidth="9" />
          <path d="M112 196 L120 201 L128 196 L125 214 L120 222 L115 214 Z" fill="#1F2A44" />
          <circle cx="120" cy="190" r="4" fill="#F2B134" />
        </g>
      );
    case 'outfit_andino':
      return (
        <g>
          <rect x="56" y="194" width="128" height="9" fill="#F2B134" />
          <rect x="56" y="209" width="128" height="6" fill="#1EA7A0" />
          <rect x="56" y="223" width="128" height="9" fill="#F2B134" />
          <path d="M120 176 l7 8 -7 8 -7 -8 z" fill="#FFF6E9" />
        </g>
      );
    case 'outfit_deporte':
      return (
        <g>
          <path d="M68 240 L148 166 L166 166 L86 240 Z" fill="#FFF6E9" opacity="0.9" />
          <circle cx="150" cy="206" r="14" fill="#FFF6E9" />
          <path d="M144 206 l4 4 8 -9" fill="none" stroke="#1EA7A0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'outfit_explorador':
      return (
        <g>
          <rect x="84" y="198" width="26" height="24" rx="6" fill="#B58B55" />
          <rect x="130" y="198" width="26" height="24" rx="6" fill="#B58B55" />
          <rect x="84" y="198" width="26" height="9" rx="4" fill="#A27844" />
          <rect x="130" y="198" width="26" height="9" rx="4" fill="#A27844" />
          <path d="M96 166 L120 192 L144 166 L134 163 L120 179 L106 163 Z" fill="#C83E4D" />
        </g>
      );
    case 'outfit_artista':
      return (
        <g>
          <path d="M102 165 Q120 184 138 165" fill="none" stroke="#FFF6E9" strokeWidth="6" strokeLinecap="round" />
          <circle cx="92" cy="214" r="10" fill="#F2B134" />
          <circle cx="142" cy="226" r="12" fill="#1EA7A0" />
          <circle cx="152" cy="190" r="8" fill="#FBE4E6" />
          <circle cx="108" cy="232" r="7" fill="#C83E4D" />
          <circle cx="126" cy="205" r="5" fill="#FFF6E9" />
        </g>
      );
    case 'outfit_selva':
      return (
        <g>
          <path d="M100 164 Q120 184 140 164" fill="none" stroke="#FFF6E9" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="94" cy="212" rx="17" ry="7" fill="#8ED08F" transform="rotate(-25 94 212)" />
          <ellipse cx="146" cy="224" rx="18" ry="7" fill="#8ED08F" transform="rotate(22 146 224)" />
          <ellipse cx="152" cy="190" rx="13" ry="6" fill="#B6E3A8" transform="rotate(35 152 190)" />
          <ellipse cx="106" cy="234" rx="13" ry="6" fill="#B6E3A8" transform="rotate(-10 106 234)" />
        </g>
      );
    case 'outfit_inti':
      return (
        <g>
          <rect x="56" y="180" width="128" height="8" fill="#C83E4D" opacity="0.9" />
          <g stroke="#FFF6E9" strokeWidth="4" strokeLinecap="round">
            <path d="M120 188 L120 204 M108 191 L113 203 M132 191 L127 203 M100 199 L112 204 M140 199 L128 204 M96 210 L108 207 M144 210 L132 207" />
          </g>
          <circle cx="120" cy="206" r="13" fill="#FFF6E9" />
          <circle cx="120" cy="206" r="7" fill="#C83E4D" />
        </g>
      );
    default:
      return null;
  }
}

function HairBack({ id, color }: { id: string; color: string }) {
  switch (id) {
    case 'hair_largo':
      return (
        <path
          d="M68 106 C 62 58 92 44 120 44 C 148 44 178 58 172 106 L 186 170 C 168 182 150 174 144 160 L 96 160 C 90 174 72 182 54 170 Z"
          fill={color}
        />
      );
    case 'hair_bob':
      return (
        <path
          d="M66 110 C 60 60 94 44 120 44 C 146 44 180 60 174 110 L 180 148 C 168 160 150 154 146 142 L 94 142 C 90 154 72 160 60 148 Z"
          fill={color}
        />
      );
    case 'hair_coletas':
      return (
        <g fill={color}>
          <circle cx="64" cy="116" r="19" />
          <circle cx="176" cy="116" r="19" />
          <ellipse cx="58" cy="142" rx="13" ry="17" />
          <ellipse cx="182" cy="142" rx="13" ry="17" />
        </g>
      );
    case 'hair_rizado':
      return (
        <g fill={color}>
          <circle cx="72" cy="94" r="20" />
          <circle cx="88" cy="62" r="21" />
          <circle cx="120" cy="50" r="23" />
          <circle cx="152" cy="62" r="21" />
          <circle cx="168" cy="94" r="20" />
          <circle cx="72" cy="118" r="13" />
          <circle cx="168" cy="118" r="13" />
        </g>
      );
    case 'hair_trenzas':
      return (
        <g fill={color}>
          <ellipse cx="74" cy="124" rx="11" ry="13" />
          <ellipse cx="69" cy="141" rx="10" ry="12" />
          <ellipse cx="72" cy="157" rx="10" ry="12" />
          <ellipse cx="67" cy="173" rx="9" ry="11" />
          <ellipse cx="69" cy="188" rx="8" ry="10" />
          <ellipse cx="166" cy="124" rx="11" ry="13" />
          <ellipse cx="171" cy="141" rx="10" ry="12" />
          <ellipse cx="168" cy="157" rx="10" ry="12" />
          <ellipse cx="173" cy="173" rx="9" ry="11" />
          <ellipse cx="171" cy="188" rx="8" ry="10" />
          <circle cx="68" cy="180" r="5" fill="#F2B134" />
          <circle cx="172" cy="180" r="5" fill="#F2B134" />
        </g>
      );
    default:
      return null;
  }
}

function HairFront({ id, color }: { id: string; color: string }) {
  switch (id) {
    case 'hair_corto':
      return (
        <g fill={color}>
          <path d="M70 108 C 67 60 96 45 120 45 C 144 45 173 60 170 108 C 163 86 148 74 120 72 C 92 74 77 86 70 108 Z" />
          <rect x="68" y="98" width="12" height="24" rx="6" />
          <rect x="160" y="98" width="12" height="24" rx="6" />
        </g>
      );
    case 'hair_largo':
      return (
        <path
          d="M70 108 C 67 60 96 45 120 45 C 144 45 173 60 170 108 C 164 86 150 74 128 72 C 114 86 92 90 78 84 C 74 92 71 100 70 108 Z"
          fill={color}
        />
      );
    case 'hair_bob':
      return (
        <path d="M68 106 C 65 58 96 44 120 44 C 144 44 175 58 172 106 L 164 96 L 150 102 L 138 92 L 122 102 L 108 92 L 94 102 L 80 94 Z" fill={color} />
      );
    case 'hair_coletas':
      return (
        <g fill={color}>
          <path d="M70 108 C 67 60 96 45 120 45 C 144 45 173 60 170 108 C 163 86 148 74 122 72 L 120 60 L 118 72 C 92 74 77 86 70 108 Z" />
          <circle cx="74" cy="104" r="5" fill="#F2B134" />
          <circle cx="166" cy="104" r="5" fill="#F2B134" />
        </g>
      );
    case 'hair_rizado':
      return (
        <g fill={color}>
          <path d="M72 104 C 70 62 98 46 120 46 C 142 46 170 62 168 104 Z" />
          <circle cx="86" cy="80" r="12" />
          <circle cx="106" cy="70" r="13" />
          <circle cx="130" cy="68" r="13" />
          <circle cx="150" cy="78" r="12" />
          <circle cx="78" cy="94" r="9" />
          <circle cx="160" cy="94" r="9" />
        </g>
      );
    case 'hair_trenzas':
      return (
        <path
          d="M70 106 C 67 60 96 45 120 45 C 144 45 173 60 170 106 C 164 84 146 72 122 70 L 120 56 L 118 70 C 94 72 76 84 70 106 Z"
          fill={color}
        />
      );
    default:
      return null;
  }
}

function Flower({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {petals.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return <circle key={angle} cx={Math.cos(rad) * 6} cy={Math.sin(rad) * 6} r="5" fill={color} />;
      })}
      <circle r="4" fill={color === '#F2B134' ? '#C83E4D' : '#F2B134'} />
    </g>
  );
}

function AvatarAccessory({ id }: { id: string }) {
  switch (id) {
    case 'acc_lentes':
      return (
        <g fill="rgba(255,255,255,0.22)" stroke="#1F2A44" strokeWidth="4">
          <circle cx="100" cy="113" r="15" />
          <circle cx="140" cy="113" r="15" />
          <path d="M115 112 Q120 105 125 112" fill="none" />
          <path d="M85 110 L73 106 M155 110 L167 106" fill="none" />
        </g>
      );
    case 'acc_vincha':
      return (
        <g fill="none" strokeLinecap="round">
          <path d="M71 96 Q120 58 169 96" stroke="#F2B134" strokeWidth="9" />
          <path d="M78 92 Q120 64 162 92" stroke="#C83E4D" strokeWidth="3" strokeDasharray="2 10" />
        </g>
      );
    case 'acc_gorra':
      return (
        <g>
          <path d="M72 92 C 74 54 104 42 128 44 C 154 46 172 66 170 92 Z" fill="#1EA7A0" />
          <path d="M163 86 Q198 84 204 100 Q180 106 158 98 Z" fill="#147D78" />
          <circle cx="122" cy="44" r="6" fill="#F2B134" />
          <path d="M100 78 Q122 68 150 78" fill="none" stroke="#FFF6E9" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
        </g>
      );
    case 'acc_chullo':
      return (
        <g>
          <circle cx="122" cy="38" r="12" fill="#FFF6E9" />
          <circle cx="122" cy="38" r="6" fill="#1EA7A0" />
          <path d="M70 94 C 72 54 102 42 126 44 C 152 46 172 66 170 94 Q120 82 70 94 Z" fill="#C83E4D" />
          <path d="M76 83 Q120 68 165 83" fill="none" stroke="#F2B134" strokeWidth="7" />
          <path d="M80 71 Q120 57 160 71" fill="none" stroke="#1EA7A0" strokeWidth="6" />
          <rect x="66" y="92" width="18" height="40" rx="9" fill="#C83E4D" />
          <rect x="156" y="92" width="18" height="40" rx="9" fill="#C83E4D" />
          <circle cx="75" cy="135" r="7" fill="#F2B134" />
          <circle cx="165" cy="135" r="7" fill="#F2B134" />
        </g>
      );
    case 'acc_flores':
      return (
        <g>
          <Flower cx={76} cy={86} color="#C83E4D" />
          <Flower cx={94} cy={66} color="#F2B134" />
          <Flower cx={120} cy={56} color="#FFF6E9" />
          <Flower cx={146} cy={66} color="#1EA7A0" />
          <Flower cx={164} cy={86} color="#F2B134" />
        </g>
      );
    case 'acc_medalla':
      return (
        <g>
          <path d="M106 180 L120 206 M134 180 L120 206" stroke="#C83E4D" strokeWidth="7" strokeLinecap="round" />
          <circle cx="120" cy="210" r="14" fill="#F2B134" stroke="#B4770C" strokeWidth="3" />
          <path d="M120 202 l2.5 5 5.5.8 -4 3.9 .9 5.5 -4.9-2.6 -4.9 2.6 .9-5.5 -4-3.9 5.5-.8 z" fill="#FFF6E9" />
        </g>
      );
    default:
      return null;
  }
}

function BackgroundArt({ id, uid }: { id: string; uid: string }) {
  switch (id) {
    case 'bg_sierra':
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8FD3EE" />
              <stop offset="1" stopColor="#E6F6FB" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill={`url(#${uid}-sky)`} />
          <circle cx="190" cy="44" r="26" fill="#F2B134" opacity="0.25" />
          <circle cx="190" cy="44" r="18" fill="#F2B134" />
          <path d="M-10 204 L62 96 L134 204 Z" fill="#8CA3CC" />
          <path d="M62 96 L44 122 L56 118 L64 128 L74 116 L82 122 Z" fill="#FFFFFF" opacity="0.88" />
          <path d="M92 212 L174 86 L258 212 Z" fill="#6F7FB5" />
          <path d="M174 86 L154 113 L166 108 L176 119 L187 108 L196 113 Z" fill="#FFFFFF" opacity="0.9" />
          <path d="M-10 240 Q60 194 140 226 T250 230 L250 250 L-10 250 Z" fill="#9CCB8A" />
        </>
      );
    case 'bg_selva':
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#BDE8C4" />
              <stop offset="1" stopColor="#EAF9E5" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill={`url(#${uid}-sky)`} />
          <circle cx="198" cy="42" r="16" fill="#F9E07F" opacity="0.9" />
          <ellipse cx="28" cy="58" rx="46" ry="18" fill="#7BC47F" transform="rotate(-32 28 58)" />
          <ellipse cx="214" cy="124" rx="48" ry="20" fill="#57AE68" transform="rotate(28 214 124)" opacity="0.85" />
          <ellipse cx="32" cy="180" rx="50" ry="20" fill="#57AE68" transform="rotate(-20 32 180)" opacity="0.85" />
          <ellipse cx="132" cy="24" rx="42" ry="14" fill="#9AD69A" transform="rotate(10 132 24)" />
          <circle cx="204" cy="192" r="34" fill="#8FD08F" opacity="0.6" />
        </>
      );
    case 'bg_costa':
      return (
        <>
          <rect width="240" height="240" fill="#BFE7F6" />
          <circle cx="54" cy="48" r="20" fill="#F9D15C" />
          <path d="M0 158 Q30 148 60 158 T120 158 T180 158 T240 158 L240 240 L0 240 Z" fill="#5BB7DB" />
          <path d="M0 178 Q30 168 60 178 T120 178 T180 178 T240 178 L240 240 L0 240 Z" fill="#3F9FCB" opacity="0.8" />
          <path d="M22 196 q10 -8 20 0 M62 208 q10 -8 20 0 M182 202 q10 -8 20 0" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <path d="M-10 240 Q60 210 130 228 T250 232 L250 250 L-10 250 Z" fill="#F4D8A8" />
        </>
      );
    case 'bg_noche':
      return (
        <>
          <rect width="240" height="240" fill="#27325A" />
          <circle cx="186" cy="48" r="20" fill="#FDF0D2" />
          <circle cx="177" cy="42" r="17" fill="#27325A" />
          <g fill="#FFF6E9">
            <circle cx="40" cy="42" r="2.6" />
            <circle cx="72" cy="72" r="1.8" />
            <circle cx="30" cy="112" r="2" />
            <circle cx="100" cy="34" r="1.7" />
            <circle cx="58" cy="140" r="1.9" />
            <circle cx="212" cy="110" r="2.2" />
            <circle cx="198" cy="142" r="1.5" />
            <circle cx="26" cy="66" r="1.5" />
            <circle cx="152" cy="28" r="2" />
          </g>
          <path d="M20 148 l3 6 6 3 -6 3 -3 6 -3-6 -6-3 6-3z" fill="#FDF0D2" opacity="0.85" />
          <path d="M210 72 l2.4 4.8 4.8 2.4 -4.8 2.4 -2.4 4.8 -2.4-4.8 -4.8-2.4 4.8-2.4z" fill="#FDF0D2" opacity="0.8" />
        </>
      );
    case 'bg_arcoiris':
      return (
        <>
          <rect width="240" height="240" fill="#FFF3DC" />
          {['#C83E4D', '#F28C28', '#F2B134', '#3FA34D', '#3B82C4', '#7B4BB7'].map((color, i) => (
            <circle key={color} cx="120" cy="236" r={178 - i * 15} fill="none" stroke={color} strokeWidth="15" opacity="0.85" />
          ))}
          <circle cx="200" cy="42" r="11" fill="#FFF6E9" opacity="0.9" />
        </>
      );
    case 'bg_inti': {
      const rays = Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return {
          x1: 120 + Math.cos(a) * 60,
          y1: 106 + Math.sin(a) * 60,
          x2: 120 + Math.cos(a) * 80,
          y2: 106 + Math.sin(a) * 80,
        };
      });
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F7C95C" />
              <stop offset="1" stopColor="#E8755B" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill={`url(#${uid}-sky)`} />
          <g stroke="#FFF1B8" strokeWidth="7" strokeLinecap="round" opacity="0.75">
            {rays.map((r, i) => (
              <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} />
            ))}
          </g>
          <circle cx="120" cy="106" r="48" fill="#FFF1B8" />
          <circle cx="120" cy="106" r="35" fill="#FFE07A" />
          <path d="M-10 240 Q70 196 150 226 T250 226 L250 250 L-10 250 Z" fill="#B4533C" opacity="0.55" />
        </>
      );
    }
    case 'bg_crema':
    default:
      return (
        <>
          <rect width="240" height="240" fill="#FFE8C4" />
          <circle cx="200" cy="44" r="16" fill="#F9D79A" opacity="0.8" />
          <circle cx="40" cy="150" r="26" fill="#F9D79A" opacity="0.55" />
          <circle cx="194" cy="172" r="34" fill="#FFDB9E" opacity="0.7" />
          <path d="M32 44 l6 6 -6 6 -6 -6z M214 112 l4 4 -4 4 -4 -4z M44 96 l4 4 -4 4 -4 -4z" fill="#F2B134" opacity="0.45" />
        </>
      );
  }
}

export function AvatarArt({
  avatar,
  className,
  label,
}: {
  avatar: AvatarConfig;
  className?: string;
  label?: string;
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const skin = getSkinTone(avatar.skin).hex;
  const hair = getHairColor(avatar.hairColor).hex;
  const bgClip = `bgc-${uid}`;
  const torsoClip = `tc-${uid}`;

  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <clipPath id={bgClip}>
          <rect width="240" height="240" rx="48" />
        </clipPath>
        <clipPath id={torsoClip}>
          <path d={TORSO} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${bgClip})`}>
        <BackgroundArt id={avatar.background} uid={uid} />
      </g>

      {/* Cuello y torso */}
      <rect x="106" y="142" width="28" height="38" rx="13" fill={skin} />
      <rect x="106" y="142" width="28" height="20" rx="10" fill="#000" opacity="0.07" />
      <g>
        <path d={TORSO} fill={OUTFIT_BASE[avatar.outfit] ?? OUTFIT_BASE.outfit_casual} />
        <g clipPath={`url(#${torsoClip})`}>
          <OutfitDecor id={avatar.outfit} />
        </g>
      </g>

      <HairBack id={avatar.hair} color={hair} />

      {/* Orejas */}
      <circle cx="72" cy="114" r="11" fill={skin} />
      <circle cx="168" cy="114" r="11" fill={skin} />
      <circle cx="72" cy="114" r="5.5" fill="#000" opacity="0.08" />
      <circle cx="168" cy="114" r="5.5" fill="#000" opacity="0.08" />

      {/* Cabeza */}
      <ellipse cx="120" cy="108" rx="51" ry="50" fill={skin} />

      {/* Mejillas */}
      <circle cx="88" cy="128" r="9" fill="#F28B82" opacity="0.45" />
      <circle cx="152" cy="128" r="9" fill="#F28B82" opacity="0.45" />

      {/* Cejas, ojos, nariz y boca */}
      <path d="M90 99 Q100 94 110 98 M130 98 Q140 94 150 99" fill="none" stroke="#3A2A22" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <circle cx="100" cy="112" r="8" fill="#2B2320" />
      <circle cx="140" cy="112" r="8" fill="#2B2320" />
      <circle cx="103" cy="109" r="2.8" fill="#FFFFFF" />
      <circle cx="143" cy="109" r="2.8" fill="#FFFFFF" />
      <circle cx="97.5" cy="115" r="1.3" fill="#FFFFFF" opacity="0.7" />
      <circle cx="137.5" cy="115" r="1.3" fill="#FFFFFF" opacity="0.7" />
      <path d="M118 122 Q120 125 123 122" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" opacity="0.18" />
      <path d="M108 134 Q120 145 132 134" fill="none" stroke="#7A3B2E" strokeWidth="4.5" strokeLinecap="round" />

      <HairFront id={avatar.hair} color={hair} />
      {avatar.accessory && <AvatarAccessory id={avatar.accessory} />}

      <rect x="2" y="2" width="236" height="236" rx="46" fill="none" stroke="#1F2A44" strokeOpacity="0.08" strokeWidth="4" />
    </svg>
  );
}
