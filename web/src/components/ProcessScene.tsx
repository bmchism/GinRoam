import type { SceneId } from "../data/process";


// Original animated SVG scenes for the gin-making process.
// Each is stylized in the gin-premium palette and lightly animated.

export default function ProcessScene({ id, accent }: { id: SceneId; accent: string }) {
  return (
    <div className="scene" style={{ ["--acc" as any]: accent }}>
      <svg viewBox="0 0 200 150" width="100%" height="100%" role="img" aria-label={id}>
        {SCENES[id] || <rect width="200" height="150" fill="none" />}
      </svg>
    </div>
  );
}

const SCENES: Record<string, JSX.Element> = {
  // 1 — A juniper sprig
  botanical: (
    <g>
      <path d="M100 130 Q96 80 104 22" stroke="#6B4423" strokeWidth="3" fill="none" opacity="0.8" />
      {[40, 60, 80, 100].map((y) => (
        <g key={y} stroke="var(--acc)" strokeWidth="3" strokeLinecap="round" opacity="0.7" className="anim-sway" style={{ transformOrigin: `100px ${y}px` }}>
          <line x1="100" y1={y} x2="66" y2={y - 18} />
          <line x1="100" y1={y} x2="134" y2={y - 18} />
        </g>
      ))}
      {[[82, 46], [118, 66], [78, 86], [122, 36], [112, 96]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="#4682B4" opacity="0.85" />
      ))}
    </g>
  ),
  // 2 — Neutral spirit: a tall column still
  neutral: (
    <g>
      <rect x="86" y="18" width="28" height="112" rx="8" fill="#B87333" opacity="0.5" />
      {[38, 56, 74, 92, 110].map((y) => (
        <line key={y} x1="86" y1={y} x2="114" y2={y} stroke="#8B5A2B" strokeWidth="1.5" opacity="0.5" />
      ))}
      <path d="M114 30 Q140 28 140 60 L140 96" stroke="#B87333" strokeWidth="3" fill="none" opacity="0.7" />
      <circle cx="140" cy="108" r="5" fill="var(--acc)" opacity="0.7" className="anim-pulse" />
    </g>
  ),
  // 3 — Maceration: botanicals steeping in a vat
  macerate: (
    <g>
      <path d="M52 56 L60 124 Q100 136 140 124 L148 56 Z" fill="var(--acc)" opacity="0.3" />
      <ellipse cx="100" cy="56" rx="48" ry="12" fill="var(--acc)" opacity="0.45" />
      {[[80, 80], [110, 74], [96, 98], [122, 102], [76, 108]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="#4682B4" opacity="0.8" className="anim-pulse" style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
    </g>
  ),
  // 4 — Distillation: a copper pot still
  distill: (
    <g>
      <ellipse cx="82" cy="100" rx="34" ry="30" fill="#B87333" opacity="0.55" />
      <path d="M66 76 Q78 58 76 38 L90 38 Q88 58 100 76 Z" fill="#B87333" opacity="0.55" />
      <path d="M83 38 Q84 20 118 32 L148 66 L148 110" stroke="#B87333" strokeWidth="4" fill="none" opacity="0.75" />
      <rect x="134" y="112" width="28" height="22" rx="4" fill="var(--acc)" opacity="0.4" />
      <rect x="54" y="128" width="56" height="6" rx="3" fill="#6B4423" opacity="0.5" />
    </g>
  ),
  // 5 — Vapour infusion: vapour rising through a botanical basket
  vapour: (
    <g>
      <ellipse cx="100" cy="112" rx="34" ry="24" fill="#B87333" opacity="0.5" />
      <rect x="78" y="42" width="44" height="30" rx="5" fill="none" stroke="#8B5A2B" strokeWidth="2.5" />
      {[[90, 56], [102, 62], [112, 52]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" fill="#4682B4" opacity="0.8" />
      ))}
      {[88, 100, 112].map((x, i) => (
        <path key={x} d={`M${x} 90 Q${x + 6} 82 ${x} 74 M${x} 38 Q${x + 6} 28 ${x} 18`} stroke="var(--acc)" strokeWidth="2" fill="none" opacity="0.7" className="anim-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
    </g>
  ),
  // 6 — Infusing after distillation: cucumber and rose
  blend: (
    <g>
      <circle cx="74" cy="78" r="28" fill="#6FA67C" opacity="0.6" />
      <circle cx="74" cy="78" r="19" fill="#DDEBC8" opacity="0.8" />
      {[0, 72, 144, 216, 288].map((d) => (
        <ellipse key={d} cx="134" cy="64" rx="10" ry="15" fill="#C2607A" opacity="0.6" transform={`rotate(${d} 134 78)`} />
      ))}
      <circle cx="134" cy="78" r="7" fill="var(--acc)" />
    </g>
  ),
  // 7 — Proofing: water added to the spirit
  proof: (
    <g>
      <path d="M70 68 L74 128 L126 128 L130 68 Z" fill="var(--acc)" opacity="0.3" />
      <path d="M62 50 L70 68 L74 128 L126 128 L130 68 L138 50" stroke="var(--acc)" strokeWidth="2.5" fill="none" opacity="0.7" />
      {[20, 38, 54].map((y, i) => (
        <path key={y} d={`M100 ${y} q6 9 0 11 q-6 -2 0 -11 Z`} fill="#4682B4" className="anim-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
    </g>
  ),
  // 8 — Proofing & bottling
  bottle: (
    <g>
      <rect x="88" y="30" width="24" height="100" rx="6" fill="var(--acc)" opacity="0.7" />
      <rect x="92" y="20" width="16" height="15" rx="4" fill="#8B4513" opacity="0.6" />
      <rect x="94" y="10" width="12" height="12" rx="3" fill="#A0522D" opacity="0.5" />
      <rect x="90" y="70" width="20" height="40" rx="2" fill="rgba(255,255,255,0.12)" />
      <text x="100" y="92" textAnchor="middle" fontSize="6" fill="rgba(255,255,255,0.65)">GIN</text>
      <ellipse cx="100" cy="130" rx="8" ry="3" fill="rgba(0,0,0,0.1)" />
    </g>
  ),
};
