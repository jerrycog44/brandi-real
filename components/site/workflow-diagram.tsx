import type React from 'react'

type State = 'idle' | 'active' | 'done'

const stateFor = (step: number, active: number): State =>
  step < active ? 'done' : step === active ? 'active' : 'idle'

const files = ['logo.svg', 'mock.png', 'icon.ico', 'type.otf', 'pal.ase', 'guide.pdf']
const rows = ['Logos', 'Mockups', 'Favicons', 'Type', 'Palette', 'Guides']

/** Left edge (in diagram units) of the camera window that frames each step on small screens. */
const mobileFocus = [0, 180, 310, 310]
const mobileWindow = 330

/**
 * Schematic of the Brandi-real pipeline. Groups light up as the reader advances through the steps.
 * Below `sm`, the diagram renders at a legible scale and pans to the active step instead of shrinking.
 */
export function WorkflowDiagram({ active }: { active: number }) {
  const offset = mobileFocus[active] ?? 0
  return (
    <div className="overflow-hidden">
      <div
        className="diagram-track transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={
          {
            '--track-width': `${(640 / mobileWindow) * 100}%`,
            '--track-shift': `${(-offset / 640) * 100}%`,
          } as React.CSSProperties
        }
      >
        <DiagramSvg active={active} />
      </div>
    </div>
  )
}

function DiagramSvg({ active }: { active: number }) {
  return (
    <svg
      viewBox="0 40 640 280"
      className="h-auto w-full"
      role="img"
      aria-label="Pipeline diagram: files flow into a workspace, become a presentation, are shared through a protected link, and are approved by the client."
    >
      {/* 0 — files into workspace */}
      <g className="dg-group" data-state={stateFor(0, active)}>
        {files.map((file, index) => {
          const y = 66 + index * 40
          return (
            <g key={file}>
              <path className="dg-wire" d={`M104 ${y + 14} C 132 ${y + 14}, 132 180, 160 180`} />
              <rect className="dg-box" x="20" y={y} width="84" height="28" rx="6" />
              <text className="dg-text dg-sub" x="30" y={y + 17}>
                {file}
              </text>
            </g>
          )
        })}
        <rect className="dg-box" x="160" y="50" width="140" height="260" rx="12" />
        <text className="dg-text" x="174" y="74">
          Workspace
        </text>
        <line x1="174" y1="84" x2="286" y2="84" stroke="var(--line)" />
        {rows.map((row, index) => (
          <g key={row}>
            <rect className="dg-fill" x="174" y={96 + index * 33} width="112" height="24" rx="5" />
            <text className="dg-text dg-sub" x="184" y={111 + index * 33}>
              {row}
            </text>
            <circle cx="276" cy={108 + index * 33} r="2" fill="var(--signal)" />
          </g>
        ))}
      </g>

      {/* 1 — presentation */}
      <g className="dg-group" data-state={stateFor(1, active)}>
        <path className="dg-wire" d="M300 180 H340" />
        <rect className="dg-box" x="340" y="80" width="150" height="200" rx="12" />
        <rect x="352" y="92" width="126" height="70" rx="6" fill="color-mix(in oklch, var(--signal) 22%, transparent)" stroke="var(--line)" />
        <line x1="364" y1="140" x2="430" y2="140" stroke="var(--foreground)" strokeWidth="2" />
        <line x1="364" y1="150" x2="404" y2="150" stroke="var(--muted-foreground)" />
        {[0, 1, 2].map((index) => (
          <rect key={index} className="dg-fill" x={352 + index * 43} y="172" width="38" height="38" rx="4" />
        ))}
        <rect className="dg-fill" x="352" y="216" width="126" height="16" rx="4" />
        <text className="dg-text" x="352" y="262">
          Presentation
        </text>
      </g>

      {/* 2 — share link */}
      <g className="dg-group" data-state={stateFor(2, active)}>
        <path className="dg-wire" d="M490 180 C 506 180, 506 120, 520 120" />
        <rect className="dg-box" x="520" y="100" width="110" height="40" rx="20" />
        <text className="dg-text" x="536" y="123">
          brandi-real.vercel.app/acme
        </text>
        <rect className="dg-fill" x="520" y="150" width="50" height="20" rx="10" />
        <text className="dg-text dg-sub" x="531" y="163">
          PW
        </text>
        <rect className="dg-fill" x="578" y="150" width="52" height="20" rx="10" />
        <text className="dg-text dg-sub" x="589" y="163">
          30D
        </text>
      </g>

      {/* 3 — client approval */}
      <g className="dg-group" data-state={stateFor(3, active)}>
        <path className="dg-wire" d="M575 170 V210" />
        <rect className="dg-box" x="520" y="210" width="110" height="96" rx="12" />
        <text className="dg-text" x="534" y="234">
          Client
        </text>
        <text className="dg-text dg-sub" x="534" y="252">
          No account
        </text>
        <rect x="534" y="268" width="82" height="22" rx="11" fill="color-mix(in oklch, var(--signal) 22%, transparent)" />
        <path d="M545 279 l4 4 l8 -8" fill="none" stroke="var(--signal)" strokeWidth="1.5" />
        <text className="dg-text" x="562" y="283" style={{ fill: 'var(--signal)' }}>
          Approved
        </text>
      </g>
    </svg>
  )
}
