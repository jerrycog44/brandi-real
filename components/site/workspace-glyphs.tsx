import type { GlyphKind } from '@/lib/site-content'

const label = 'dg-text dg-sub'

/** Precise schematic illustrations for each workspace section. Pure vector, so they stay sharp at any size. */
export function WorkspaceGlyph({ kind }: { kind: GlyphKind }) {
  return (
    <svg viewBox="0 0 240 140" className="h-auto w-full" aria-hidden fill="none">
      {glyphs[kind]}
    </svg>
  )
}

const glyphs: Record<GlyphKind, React.ReactNode> = {
  logos: (
    <>
      <circle cx="52" cy="62" r="34" stroke="var(--line)" strokeDasharray="2 4" />
      <line x1="12" y1="62" x2="92" y2="62" stroke="var(--line)" />
      <line x1="52" y1="22" x2="52" y2="102" stroke="var(--line)" />
      <circle cx="52" cy="62" r="22" fill="var(--foreground)" />
      <path d="M52 40 A22 22 0 0 1 52 84 Z" fill="var(--background)" />
      <rect className="draw" pathLength={1} x="112" y="42" width="40" height="40" rx="10" stroke="var(--signal)" strokeWidth="1.5" />
      <rect x="124" y="54" width="16" height="16" rx="3" fill="var(--signal)" />
      <text x="174" y="72" fill="var(--foreground)" fontSize="26" fontWeight="600" letterSpacing="-1">
        Sg
      </text>
      <text className={label} x="22" y="126">Primary</text>
      <text className={label} x="104" y="126">Secondary</text>
      <text className={label} x="168" y="126">Mono</text>
    </>
  ),
  mockups: (
    <>
      <rect className="draw" pathLength={1} x="16" y="18" width="150" height="96" rx="8" stroke="var(--foreground)" strokeOpacity="0.6" />
      <line x1="16" y1="32" x2="166" y2="32" stroke="var(--line)" />
      {[0, 1, 2].map((dot) => (
        <circle key={dot} cx={26 + dot * 8} cy="25" r="2" fill="var(--muted-foreground)" />
      ))}
      <rect x="28" y="44" width="70" height="40" rx="4" fill="color-mix(in oklch, var(--flare) 30%, transparent)" />
      <rect x="106" y="44" width="48" height="8" rx="2" fill="var(--line)" />
      <rect x="106" y="58" width="36" height="8" rx="2" fill="var(--line)" />
      <rect x="156" y="40" width="58" height="92" rx="12" fill="var(--card)" stroke="var(--signal)" strokeWidth="1.5" />
      <rect x="164" y="54" width="42" height="42" rx="6" fill="color-mix(in oklch, var(--signal) 25%, transparent)" />
      <rect x="176" y="44" width="18" height="3" rx="1.5" fill="var(--line)" />
      <text className={label} x="16" y="130">Web</text>
      <text className={label} x="222" y="76" style={{ writingMode: 'vertical-rl' }}>Mobile</text>
    </>
  ),
  favicons: (
    <>
      <line x1="12" y1="98" x2="228" y2="98" stroke="var(--line)" strokeDasharray="2 4" />
      {[
        { size: 14, x: 22, label: '16' },
        { size: 24, x: 58, label: '32' },
        { size: 38, x: 104, label: '64' },
        { size: 62, x: 160, label: '180' },
      ].map(({ size, x, label: text }) => (
        <g key={text}>
          <rect x={x} y={98 - size} width={size} height={size} rx={size * 0.22} fill="var(--flare)" />
          <rect x={x + size * 0.3} y={98 - size * 0.7} width={size * 0.4} height={size * 0.4} rx={size * 0.08} fill="var(--background)" />
          <text className={label} x={x} y="120">
            {text}px
          </text>
        </g>
      ))}
    </>
  ),
  typography: (
    <>
      {[
        { y: 30, text: 'Cap' },
        { y: 54, text: 'X' },
        { y: 96, text: 'Base' },
      ].map(({ y, text }) => (
        <g key={text}>
          <line x1="12" y1={y} x2="228" y2={y} stroke="var(--line)" strokeDasharray="2 4" />
          <text className={label} x="196" y={y - 4}>
            {text}
          </text>
        </g>
      ))}
      <text x="18" y="96" fill="var(--foreground)" fontSize="88" fontWeight="500" letterSpacing="-4">
        Aa
      </text>
      <line x1="128" y1="68" x2="186" y2="68" stroke="var(--signal)" strokeWidth="2" />
      <line x1="128" y1="78" x2="172" y2="78" stroke="var(--muted-foreground)" />
      <line x1="128" y1="86" x2="180" y2="86" stroke="var(--muted-foreground)" />
      <text className={label} x="18" y="124">Display · Text</text>
    </>
  ),
  palette: (
    <>
      {[
        { fill: 'var(--signal)', hex: '#3FD3B8', name: 'Signal' },
        { fill: 'var(--flare)', hex: '#E8774A', name: 'Flare' },
        { fill: 'var(--foreground)', hex: '#F3EFE6', name: 'Bone' },
        { fill: 'var(--background)', hex: '#0E1013', name: 'Ink' },
      ].map((swatch, index) => (
        <g key={swatch.name}>
          <rect x={12 + index * 56} y="18" width="48" height="72" rx="8" fill={swatch.fill} stroke="var(--line)" />
          <text className="dg-text" x={14 + index * 56} y="108">
            {swatch.name}
          </text>
          <text className={label} x={14 + index * 56} y="122">
            {swatch.hex}
          </text>
        </g>
      ))}
    </>
  ),
  guidelines: (
    <>
      {[2, 1, 0].map((offset) => (
        <g key={offset} transform={`translate(${60 + offset * 22} ${14 + offset * 6}) rotate(${offset * 4})`}>
          <rect width="76" height="100" rx="5" fill="var(--card)" stroke={offset === 0 ? 'var(--foreground)' : 'var(--line)'} strokeOpacity={offset === 0 ? 0.6 : 1} />
          {offset === 0 ? (
            <>
              <rect x="10" y="12" width="56" height="30" rx="3" fill="color-mix(in oklch, var(--signal) 25%, transparent)" />
              {[52, 60, 68, 76].map((y, row) => (
                <line key={y} x1="10" y1={y} x2={row === 0 ? 58 : 50 - row * 4} y2={y} stroke="var(--muted-foreground)" strokeOpacity="0.7" />
              ))}
              <text className={label} x="10" y="94">p.01</text>
            </>
          ) : null}
        </g>
      ))}
      <text className={label} x="12" y="130">48 pages · PDF</text>
    </>
  ),
  custom: (
    <>
      <rect x="70" y="24" width="100" height="80" rx="12" stroke="var(--line)" strokeDasharray="4 5" />
      <line x1="120" y1="50" x2="120" y2="78" stroke="var(--signal)" strokeWidth="1.5" />
      <line x1="106" y1="64" x2="134" y2="64" stroke="var(--signal)" strokeWidth="1.5" />
      <text className={label} x="84" y="126">Your section</text>
    </>
  ),
}
