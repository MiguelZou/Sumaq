import { useId } from 'react';

interface PetArtProps {
  species: string;
  /** Etapa 0 = cría, 1 = joven, 2 = guardiana. Si se omite se calcula con el XP. */
  stage?: number;
  accessories?: string[];
  className?: string;
  label?: string;
}

interface Anchors {
  hatX: number;
  hatY: number;
  hatTilt: number;
  scarfY: number;
  ponchoY: number;
  flowersX: number;
  flowersY: number;
}

const ANCHORS: Record<string, Anchors> = {
  pet_llamita: { hatX: 120, hatY: 50, hatTilt: 0, scarfY: 128, ponchoY: 148, flowersX: 120, flowersY: 58 },
  pet_osito: { hatX: 120, hatY: 62, hatTilt: 0, scarfY: 140, ponchoY: 152, flowersX: 120, flowersY: 68 },
  pet_zorrito: { hatX: 120, hatY: 58, hatTilt: 0, scarfY: 144, ponchoY: 155, flowersX: 120, flowersY: 66 },
  pet_condor: { hatX: 120, hatY: 60, hatTilt: 0, scarfY: 130, ponchoY: 146, flowersX: 120, flowersY: 70 },
  pet_delfin: { hatX: 162, hatY: 74, hatTilt: 18, scarfY: 134, ponchoY: 146, flowersX: 160, flowersY: 82 },
  pet_puma: { hatX: 120, hatY: 60, hatTilt: 0, scarfY: 140, ponchoY: 152, flowersX: 120, flowersY: 68 },
};

function Llama() {
  return (
    <g>
      {/* patas */}
      <rect x="84" y="192" width="21" height="32" rx="9" fill="#F4E4CC" />
      <rect x="135" y="192" width="21" height="32" rx="9" fill="#F4E4CC" />
      <rect x="83" y="213" width="23" height="11" rx="5" fill="#C9A46E" />
      <rect x="134" y="213" width="23" height="11" rx="5" fill="#C9A46E" />
      <rect x="101" y="190" width="18" height="30" rx="8" fill="#FFF6E7" />
      <rect x="121" y="190" width="18" height="30" rx="8" fill="#FFF6E7" />
      <rect x="100" y="212" width="20" height="9" rx="4" fill="#D8B98A" />
      <rect x="120" y="212" width="20" height="9" rx="4" fill="#D8B98A" />

      {/* cola */}
      <circle cx="173" cy="172" r="14" fill="#FFF6E7" />
      <circle cx="179" cy="166" r="9" fill="#F4E4CC" />

      {/* cuerpo esponjoso */}
      <g fill="#FFF6E7">
        <ellipse cx="120" cy="182" rx="54" ry="33" />
        <circle cx="80" cy="172" r="21" />
        <circle cx="98" cy="156" r="23" />
        <circle cx="128" cy="154" r="24" />
        <circle cx="154" cy="166" r="22" />
        <circle cx="164" cy="186" r="18" />
      </g>
      <ellipse cx="122" cy="184" rx="30" ry="20" fill="#F4E4CC" opacity="0.8" />
      {/* motitas de lana */}
      <g fill="none" stroke="#E7D4B6" strokeWidth="2.6" strokeLinecap="round">
        <path d="M88 172 q6 -7 12 0 q6 -7 12 0" />
        <path d="M126 164 q6 -7 12 0 q6 -7 12 0" />
        <path d="M100 194 q6 -7 12 0 q6 -7 12 0" />
      </g>

      {/* cuello largo */}
      <rect x="100" y="84" width="40" height="92" rx="19" fill="#FFF6E7" />
      <rect x="126" y="90" width="10" height="76" rx="5" fill="#F4E4CC" opacity="0.7" />

      {/* orejas */}
      <path d="M100 68 C 86 48 86 26 94 18 C 106 30 110 48 110 64 Z" fill="#FFF6E7" />
      <path d="M101 60 C 93 46 93 32 96 27 C 103 36 105 48 105 60 Z" fill="#F2B8A8" />
      <path d="M140 68 C 154 48 154 26 146 18 C 134 30 130 48 130 64 Z" fill="#FFF6E7" />
      <path d="M139 60 C 147 46 147 32 144 27 C 137 36 135 48 135 60 Z" fill="#F2B8A8" />

      {/* cabeza */}
      <ellipse cx="120" cy="86" rx="39" ry="32" fill="#FFF6E7" />
      <circle cx="107" cy="62" r="10" fill="#FFF6E7" />
      <circle cx="121" cy="57" r="11" fill="#FFF6E7" />
      <circle cx="134" cy="63" r="9" fill="#FFF6E7" />
      <circle cx="121" cy="61" r="6" fill="#F4E4CC" opacity="0.75" />

      {/* hocico */}
      <ellipse cx="120" cy="99" rx="22" ry="16" fill="#F6D9BD" />
      <ellipse cx="113" cy="94" rx="2.6" ry="3.4" fill="#6B4A36" />
      <ellipse cx="127" cy="94" rx="2.6" ry="3.4" fill="#6B4A36" />
      <path d="M114 102 Q120 107 126 102" fill="none" stroke="#6B4A36" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="97" cy="97" r="6" fill="#F28B82" opacity="0.5" />
      <circle cx="143" cy="97" r="6" fill="#F28B82" opacity="0.5" />

      {/* ojos */}
      <circle cx="106" cy="84" r="5.2" fill="#2B2320" />
      <circle cx="134" cy="84" r="5.2" fill="#2B2320" />
      <circle cx="107.8" cy="82.2" r="1.9" fill="#FFFFFF" />
      <circle cx="135.8" cy="82.2" r="1.9" fill="#FFFFFF" />
      <path d="M99 76 Q106 72 112 76 M128 76 Q134 72 141 76" fill="none" stroke="#B99C7A" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
    </g>
  );
}

function Osito() {
  return (
    <g>
      {/* patas y brazos */}
      <ellipse cx="88" cy="204" rx="18" ry="14" fill="#3B2A24" />
      <ellipse cx="152" cy="204" rx="18" ry="14" fill="#3B2A24" />
      <ellipse cx="88" cy="208" rx="9" ry="6" fill="#C9A46E" />
      <ellipse cx="152" cy="208" rx="9" ry="6" fill="#C9A46E" />
      <ellipse cx="72" cy="176" rx="14" ry="24" fill="#3B2A24" transform="rotate(18 72 176)" />
      <ellipse cx="168" cy="176" rx="14" ry="24" fill="#3B2A24" transform="rotate(-18 168 176)" />
      {/* cuerpo */}
      <ellipse cx="120" cy="178" rx="48" ry="38" fill="#3B2A24" />
      <ellipse cx="120" cy="186" rx="28" ry="24" fill="#5A4034" opacity="0.85" />
      <path d="M100 190 q8 -8 16 0 M124 190 q8 -8 16 0" fill="none" stroke="#F3D9B8" strokeWidth="4" strokeLinecap="round" opacity="0.55" />

      {/* orejas */}
      <circle cx="84" cy="70" r="16" fill="#3B2A24" />
      <circle cx="156" cy="70" r="16" fill="#3B2A24" />
      <circle cx="84" cy="70" r="8" fill="#6B4B3C" />
      <circle cx="156" cy="70" r="8" fill="#6B4B3C" />

      {/* cabeza */}
      <circle cx="120" cy="106" r="43" fill="#3B2A24" />
      {/* manchas de anteojos */}
      <circle cx="102" cy="101" r="17" fill="#F3D9B8" />
      <circle cx="138" cy="101" r="17" fill="#F3D9B8" />
      <path d="M118 96 Q120 93 122 96" fill="none" stroke="#F3D9B8" strokeWidth="5" strokeLinecap="round" />
      {/* ojos */}
      <circle cx="103" cy="102" r="5.4" fill="#1F1614" />
      <circle cx="137" cy="102" r="5.4" fill="#1F1614" />
      <circle cx="104.8" cy="100.2" r="2" fill="#FFFFFF" />
      <circle cx="138.8" cy="100.2" r="2" fill="#FFFFFF" />
      {/* hocico */}
      <ellipse cx="120" cy="124" rx="20" ry="15" fill="#F3D9B8" />
      <ellipse cx="120" cy="117" rx="7.5" ry="5.5" fill="#2B2320" />
      <path d="M120 122 L120 127 M113 129 Q120 135 127 129" fill="none" stroke="#5A4034" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="88" cy="122" r="6" fill="#F28B82" opacity="0.4" />
      <circle cx="152" cy="122" r="6" fill="#F28B82" opacity="0.4" />
    </g>
  );
}

function Zorrito() {
  return (
    <g>
      {/* cola */}
      <g transform="rotate(28 186 150)">
        <ellipse cx="186" cy="154" rx="24" ry="40" fill="#E8873A" />
        <ellipse cx="200" cy="122" rx="17" ry="21" fill="#FFF6E7" />
      </g>
      {/* patas */}
      <ellipse cx="94" cy="208" rx="16" ry="11" fill="#8A4B2A" />
      <ellipse cx="146" cy="208" rx="16" ry="11" fill="#8A4B2A" />
      {/* cuerpo */}
      <ellipse cx="120" cy="180" rx="42" ry="34" fill="#E8873A" />
      <ellipse cx="120" cy="184" rx="28" ry="25" fill="#FFF6E7" />
      {/* orejas */}
      <path d="M88 86 L 80 40 L 112 68 Z" fill="#E8873A" />
      <path d="M92 78 L 88 52 L 104 68 Z" fill="#5C3A2A" />
      <path d="M152 86 L 160 40 L 128 68 Z" fill="#E8873A" />
      <path d="M148 78 L 152 52 L 136 68 Z" fill="#5C3A2A" />
      {/* cabeza */}
      <path d="M80 112 C 78 82 98 64 120 64 C 142 64 162 82 160 112 C 156 132 138 144 120 144 C 102 144 84 132 80 112 Z" fill="#E8873A" />
      {/* mejillas blancas */}
      <path d="M80 112 C 86 128 102 122 120 136 C 138 122 154 128 160 112 C 156 134 138 144 120 144 C 102 144 84 134 80 112 Z" fill="#FFF6E7" />
      <ellipse cx="120" cy="124" rx="23" ry="16" fill="#FFF6E7" />
      {/* ojos */}
      <circle cx="103" cy="104" r="5.4" fill="#2B2320" />
      <circle cx="137" cy="104" r="5.4" fill="#2B2320" />
      <circle cx="104.8" cy="102.2" r="2" fill="#FFFFFF" />
      <circle cx="138.8" cy="102.2" r="2" fill="#FFFFFF" />
      <circle cx="97" cy="114" r="6" fill="#F28B82" opacity="0.45" />
      <circle cx="143" cy="114" r="6" fill="#F28B82" opacity="0.45" />
      {/* hocico */}
      <ellipse cx="120" cy="118" rx="7" ry="5.2" fill="#2B2320" />
      <path d="M120 123 L120 127 M114 130 Q120 135 126 130" fill="none" stroke="#5C3A2A" strokeWidth="2.6" strokeLinecap="round" />
      {/* copete */}
      <path d="M112 66 Q117 54 122 64 Q128 52 132 66 Z" fill="#F29B4B" />
    </g>
  );
}

function Condor() {
  return (
    <g>
      {/* alas */}
      <path d="M62 172 C 22 150 12 108 32 88 C 50 106 68 122 88 142 Z" fill="#2E3142" />
      <path d="M178 172 C 218 150 228 108 208 88 C 190 106 172 122 152 142 Z" fill="#2E3142" />
      <path d="M32 88 C 42 106 52 120 62 130 C 52 110 44 96 32 88 Z" fill="#4A506B" opacity="0.8" />
      <path d="M208 88 C 198 106 188 120 178 130 C 188 110 196 96 208 88 Z" fill="#4A506B" opacity="0.8" />
      {/* patas */}
      <path d="M106 200 L106 214 M98 214 L114 214 M134 200 L134 214 M126 214 L142 214" stroke="#E0A11B" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* cuerpo */}
      <ellipse cx="120" cy="172" rx="34" ry="40" fill="#232635" />
      {/* collar de plumas blancas */}
      <g fill="#FFF6E7">
        <circle cx="96" cy="138" r="14" />
        <circle cx="112" cy="146" r="15" />
        <circle cx="128" cy="146" r="15" />
        <circle cx="144" cy="138" r="14" />
        <circle cx="120" cy="150" r="15" />
      </g>
      <path d="M104 168 Q120 176 136 168" fill="none" stroke="#4A506B" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      {/* cabeza */}
      <circle cx="120" cy="98" r="27" fill="#C83E4D" />
      {/* cresta */}
      <path d="M104 78 C 100 60 112 52 118 64 C 118 46 132 46 130 62 C 138 52 148 60 138 78 Z" fill="#C83E4D" />
      {/* cara */}
      <circle cx="110" cy="96" r="7" fill="#FBE4E6" opacity="0.65" />
      <circle cx="130" cy="96" r="7" fill="#FBE4E6" opacity="0.65" />
      <circle cx="110" cy="96" r="4.2" fill="#1F1A1C" />
      <circle cx="130" cy="96" r="4.2" fill="#1F1A1C" />
      <circle cx="111.4" cy="94.6" r="1.5" fill="#FFFFFF" />
      <circle cx="131.4" cy="94.6" r="1.5" fill="#FFFFFF" />
      {/* pico */}
      <path d="M111 104 Q120 108 129 104 Q132 118 122 128 Q115 120 111 104 Z" fill="#F2C14E" stroke="#C98A14" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M114 108 Q120 111 126 108" fill="none" stroke="#C98A14" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Delfin() {
  return (
    <g>
      {/* cola */}
      <path d="M72 174 C 48 164 30 168 22 182 C 40 186 46 198 44 214 C 62 206 76 192 72 174 Z" fill="#E97C9C" />
      {/* aleta dorsal */}
      <path d="M116 96 C 112 72 124 58 142 62 C 136 74 136 88 146 92 Z" fill="#E97C9C" />
      {/* cuerpo */}
      <path d="M64 178 C 56 128 92 86 142 82 C 170 80 194 92 202 112 C 180 108 164 114 152 130 C 136 150 120 164 96 176 C 84 182 72 184 64 178 Z" fill="#F29AB2" />
      {/* vientre */}
      <path d="M92 172 C 118 162 140 144 156 122 C 164 112 178 108 198 112 C 188 126 168 140 148 154 C 130 166 110 176 92 172 Z" fill="#FBD0DC" opacity="0.9" />
      {/* aleta pectoral */}
      <path d="M140 132 C 152 146 146 164 130 168 C 132 154 132 142 124 134 Z" fill="#E97C9C" />
      {/* rostro */}
      <path d="M192 108 C 208 108 218 113 220 120 C 210 125 198 122 186 116 Z" fill="#F29AB2" />
      <path d="M190 118 Q200 122 210 120" fill="none" stroke="#C95A7C" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="170" cy="103" r="5.2" fill="#2B2320" />
      <circle cx="171.8" cy="101.2" r="1.9" fill="#FFFFFF" />
      <circle cx="166" cy="116" r="6" fill="#E05C82" opacity="0.4" />
      <path d="M150 90 q8 -8 16 -2" fill="none" stroke="#FBD0DC" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <path d="M122 104 q4 -10 12 -8" fill="none" stroke="#FBD0DC" strokeWidth="3.4" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

function Puma() {
  return (
    <g>
      {/* cola */}
      <path d="M156 190 C 196 198 214 178 208 150 C 203 170 186 174 158 172 Z" fill="#C99A62" />
      <circle cx="207" cy="152" r="7" fill="#5C4632" />
      {/* patas */}
      <ellipse cx="92" cy="206" rx="17" ry="11" fill="#B8874F" />
      <ellipse cx="148" cy="206" rx="17" ry="11" fill="#B8874F" />
      {/* cuerpo */}
      <ellipse cx="120" cy="180" rx="46" ry="34" fill="#C99A62" />
      <ellipse cx="120" cy="186" rx="30" ry="23" fill="#E9D2AC" />
      <path d="M100 190 q8 -6 16 0 M124 190 q8 -6 16 0" fill="none" stroke="#C99A62" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      {/* orejas */}
      <path d="M92 84 L 86 50 L 114 68 Z" fill="#C99A62" />
      <path d="M94 76 L 92 59 L 106 69 Z" fill="#5C4632" />
      <path d="M148 84 L 154 50 L 126 68 Z" fill="#C99A62" />
      <path d="M146 76 L 148 59 L 134 69 Z" fill="#5C4632" />
      {/* cabeza */}
      <circle cx="120" cy="108" r="38" fill="#C99A62" />
      {/* mejillas/muzzle */}
      <circle cx="108" cy="122" r="14" fill="#F0DCBD" />
      <circle cx="132" cy="122" r="14" fill="#F0DCBD" />
      <ellipse cx="120" cy="130" rx="14" ry="10" fill="#F0DCBD" />
      {/* ojos */}
      <circle cx="105" cy="104" r="5" fill="#2B2320" />
      <circle cx="135" cy="104" r="5" fill="#2B2320" />
      <circle cx="106.8" cy="102.2" r="1.9" fill="#FFFFFF" />
      <circle cx="136.8" cy="102.2" r="1.9" fill="#FFFFFF" />
      <path d="M98 96 Q105 93 111 96 M129 96 Q135 93 142 96" fill="none" stroke="#5C4632" strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
      {/* nariz y boca */}
      <path d="M113 116 Q120 112 127 116 Q126 122 120 124 Q114 122 113 116 Z" fill="#4A3328" />
      <path d="M120 124 L120 128 M114 130 Q120 135 126 130" fill="none" stroke="#4A3328" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="92" cy="122" r="6" fill="#F28B82" opacity="0.35" />
      <circle cx="148" cy="122" r="6" fill="#F28B82" opacity="0.35" />
      {/* bigotes */}
      <path d="M100 126 L86 124 M100 130 L88 132 M140 126 L154 124 M140 130 L152 132" stroke="#FFF6E7" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

function speciesArt(species: string) {
  switch (species) {
    case 'pet_osito':
      return <Osito />;
    case 'pet_zorrito':
      return <Zorrito />;
    case 'pet_condor':
      return <Condor />;
    case 'pet_delfin':
      return <Delfin />;
    case 'pet_puma':
      return <Puma />;
    case 'pet_llamita':
    default:
      return <Llama />;
  }
}

function Flower({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return <circle key={angle} cx={Math.cos(rad) * 5.5} cy={Math.sin(rad) * 5.5} r="4.6" fill={color} />;
      })}
      <circle r="3.6" fill={color === '#F2B134' || color === '#FFF6E7' ? '#C83E4D' : '#F2B134'} />
    </g>
  );
}

function Star4({ x, y, size = 1, color = '#F2B134', opacity = 1 }: { x: number; y: number; size?: number; color?: string; opacity?: number }) {
  const s = 7 * size;
  return (
    <path
      d={`M${x} ${y - s} Q${x + s * 0.2} ${y - s * 0.2} ${x + s} ${y} Q${x + s * 0.2} ${y + s * 0.2} ${x} ${y + s} Q${x - s * 0.2} ${y + s * 0.2} ${x - s} ${y} Q${x - s * 0.2} ${y - s * 0.2} ${x} ${y - s} Z`}
      fill={color}
      opacity={opacity}
    />
  );
}

function Aura({ uid }: { uid: string }) {
  const rays = Array.from({ length: 14 }, (_, i) => {
    const a = (i * Math.PI * 2) / 14;
    return {
      x1: 120 + Math.cos(a) * 84,
      y1: 152 + Math.sin(a) * 84,
      x2: 120 + Math.cos(a) * 104,
      y2: 152 + Math.sin(a) * 104,
    };
  });
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF1B8" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#F2B134" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#F2B134" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="120" cy="158" r="108" fill={`url(#${uid}-aura)`} />
      <circle cx="120" cy="158" r="88" fill="none" stroke="#F2B134" strokeWidth="4" opacity="0.55" strokeDasharray="2 12" strokeLinecap="round" />
      <g stroke="#F2B134" strokeWidth="5" strokeLinecap="round" opacity="0.7">
        {rays.map((r, i) => (
          <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} />
        ))}
      </g>
    </g>
  );
}

function Poncho({ y }: { y: number }) {
  return (
    <g transform={`translate(120 ${y})`}>
      <path d="M-50 2 Q0 -12 50 2 L 60 48 Q0 66 -60 48 Z" fill="#C83E4D" />
      <path d="M-53 20 Q0 34 53 20" fill="none" stroke="#F2B134" strokeWidth="7" />
      <path d="M-57 34 Q0 50 57 34" fill="none" stroke="#1EA7A0" strokeWidth="5" />
      <path d="M-60 48 Q0 66 60 48" fill="none" stroke="#FFF6E9" strokeWidth="4" opacity="0.9" />
      <g fill="#FFF6E9" opacity="0.9">
        <path d="M-16 38 l6 -7 6 7 -6 7 z" />
        <path d="M4 40 l6 -7 6 7 -6 7 z" />
        <path d="M-36 36 l5 -6 5 6 -5 6 z" />
        <path d="M26 36 l5 -6 5 6 -5 6 z" />
      </g>
    </g>
  );
}

function Scarf({ y }: { y: number }) {
  return (
    <g transform={`translate(120 ${y})`}>
      <path d="M-42 0 Q0 16 42 0 L 38 18 Q0 34 -38 18 Z" fill="#C83E4D" />
      <path d="M-39 9 Q0 25 39 9" fill="none" stroke="#F2B134" strokeWidth="4.5" />
      <path d="M-37 16 Q0 32 37 16" fill="none" stroke="#FFF6E9" strokeWidth="2.6" strokeDasharray="2 8" strokeLinecap="round" />
      <rect x="20" y="14" width="16" height="36" rx="7" fill="#C83E4D" transform="rotate(-8 28 32)" />
      <rect x="21" y="40" width="16" height="7" rx="3" fill="#F2B134" transform="rotate(-8 29 43)" />
      <path d="M24 54 l3 8 3 -7 3 8 3 -8 3 7" fill="none" stroke="#FFF6E9" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

function Chullo({ x, y, tilt }: { x: number; y: number; tilt: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <circle cx="0" cy="-46" r="12" fill="#FFF6E9" />
      <circle cx="0" cy="-46" r="6" fill="#1EA7A0" />
      <rect x="-39" y="-2" width="15" height="36" rx="7.5" fill="#C83E4D" />
      <rect x="24" y="-2" width="15" height="36" rx="7.5" fill="#C83E4D" />
      <circle cx="-31.5" cy="32" r="6" fill="#F2B134" />
      <circle cx="31.5" cy="32" r="6" fill="#F2B134" />
      <path d="M-34 8 C -34 -24 -14 -38 0 -38 C 14 -38 34 -24 34 8 Q0 -6 -34 8 Z" fill="#C83E4D" />
      <path d="M-31 4 Q0 -10 31 4" fill="none" stroke="#F2B134" strokeWidth="8" strokeLinecap="round" />
      <path d="M-28 -12 Q0 -25 28 -12" fill="none" stroke="#1EA7A0" strokeWidth="6" strokeLinecap="round" />
      <path d="M-20 -23 Q0 -32 20 -23" fill="none" stroke="#FFF6E9" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
    </g>
  );
}

function Flowers({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-32 6 Q0 18 32 6" fill="none" stroke="#3FA34D" strokeWidth="5" strokeLinecap="round" />
      <Flower x={-30} y={4} color="#C83E4D" />
      <Flower x={-16} y={-7} color="#F2B134" />
      <Flower x={0} y={-11} color="#FFF6E7" />
      <Flower x={16} y={-7} color="#F2B134" />
      <Flower x={30} y={4} color="#C83E4D" />
      <circle cx="-36" cy="10" r="6" fill="#3FA34D" />
      <circle cx="36" cy="10" r="6" fill="#3FA34D" />
    </g>
  );
}

export function PetArt({ species, stage, accessories = [], className, label }: PetArtProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const anchors = ANCHORS[species] ?? ANCHORS.pet_llamita;
  const effectStage = stage ?? 0;
  const scale = effectStage >= 2 ? 1.0 : effectStage === 1 ? 0.93 : 0.85;
  const has = (id: string) => accessories.includes(id);
  const aura = has('pacc_guardian');

  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {aura && <Aura uid={uid} />}

      {/* sombra en el suelo */}
      <ellipse cx="120" cy="222" rx="58" ry="9" fill="#1F2A44" opacity="0.1" />

      <g transform={`translate(120 222) scale(${scale}) translate(-120 -222)`}>
        {speciesArt(species)}

        {has('pacc_poncho') && <Poncho y={anchors.ponchoY} />}
        {has('pacc_bufanda') && <Scarf y={anchors.scarfY} />}
        {has('pacc_flores') && <Flowers x={anchors.flowersX} y={anchors.flowersY} />}
        {has('pacc_chullo') && <Chullo x={anchors.hatX} y={anchors.hatY} tilt={anchors.hatTilt} />}

        {(effectStage >= 2 || aura) && (
          <g>
            <Star4 x={30} y={62} size={1.1} />
            <Star4 x={210} y={54} size={0.9} color="#1EA7A0" />
            <Star4 x={200} y={126} size={0.8} color="#C83E4D" />
            <Star4 x={38} y={132} size={1} color="#F2B134" />
            <Star4 x={176} y={26} size={0.7} color="#F2B134" />
            <Star4 x={64} y={28} size={0.6} color="#7B4BB7" />
          </g>
        )}
      </g>
    </svg>
  );
}
