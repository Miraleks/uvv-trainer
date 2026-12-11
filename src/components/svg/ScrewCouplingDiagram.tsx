interface CalloutSpec {
  num: number;
  lineX1: number;
  lineY1: number;
  lineX2: number;
  lineY2: number;
  cx: number;
  cy: number;
}

const CALLOUTS: CalloutSpec[] = [
  { num: 1, lineX1: 115, lineY1: 107, lineX2: 65, lineY2: 107, cx: 52, cy: 107 },
  { num: 2, lineX1: 210, lineY1: 75, lineX2: 210, lineY2: 32, cx: 210, cy: 24 },
  { num: 3, lineX1: 280, lineY1: 122, lineX2: 280, lineY2: 178, cx: 280, cy: 186 },
  { num: 4, lineX1: 402, lineY1: 158, lineX2: 435, lineY2: 186, cx: 445, cy: 188 },
  { num: 5, lineX1: 485, lineY1: 113, lineX2: 515, lineY2: 178, cx: 520, cy: 186 },
  { num: 6, lineX1: 545, lineY1: 68, lineX2: 545, lineY2: 32, cx: 545, cy: 24 },
  { num: 7, lineX1: 650, lineY1: 138, lineX2: 650, lineY2: 178, cx: 650, cy: 186 },
];

interface ScrewCouplingDiagramProps {
  activePartNum?: number | null;
  onSelectPart?: (num: number) => void;
  onHoverPart?: (num: number | null) => void;
}

export function ScrewCouplingDiagram({
  activePartNum = null,
  onSelectPart,
  onHoverPart,
}: ScrewCouplingDiagramProps) {
  return (
    <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 overflow-x-auto">
      <svg
        viewBox="0 0 760 220"
        className="w-full min-w-[540px] max-w-3xl mx-auto"
        role="img"
        aria-label="Numbered screw coupling diagram (parts 1 to 7)"
      >
        {/* Coupling links (Kupplungslaschen) */}
        <rect
          x="90"
          y="75"
          width="270"
          height="14"
          rx="4"
          fill={activePartNum === 2 ? '#fbbf24' : '#94a3b8'}
          stroke="#334155"
          strokeWidth="2"
        />
        <rect
          x="90"
          y="125"
          width="270"
          height="14"
          rx="4"
          fill={activePartNum === 2 ? '#fbbf24' : '#94a3b8'}
          stroke="#334155"
          strokeWidth="2"
        />

        {/* Coupling pin / bolt 1 (Kupplungsbolzen) */}
        <rect
          x="115"
          y="65"
          width="18"
          height="84"
          rx="3"
          fill={activePartNum === 1 ? '#fbbf24' : '#64748b'}
          stroke="#1e293b"
          strokeWidth="2"
        />

        {/* Left trunnion */}
        <rect x="335" y="68" width="28" height="78" rx="4" fill="#64748b" stroke="#1e293b" strokeWidth="2" />

        {/* Spindle head 3 (Spindelkopf) */}
        <rect
          x="275"
          y="92"
          width="10"
          height="30"
          rx="2"
          fill={activePartNum === 3 ? '#fbbf24' : '#475569'}
          stroke="#1e293b"
          strokeWidth="2"
        />

        {/* Threaded spindle 5 (Kupplungsspindel) */}
        <rect
          x="285"
          y="101"
          width="325"
          height="12"
          fill={activePartNum === 5 ? '#fde68a' : '#cbd5e1'}
          stroke="#334155"
          strokeWidth="2"
        />

        {/* Spindle thread markings */}
        <line x1="375" y1="101" x2="375" y2="113" stroke="#475569" strokeWidth="2" />
        <line x1="390" y1="101" x2="390" y2="113" stroke="#475569" strokeWidth="2" />
        <line x1="405" y1="101" x2="405" y2="113" stroke="#475569" strokeWidth="2" />
        <line x1="465" y1="101" x2="465" y2="113" stroke="#475569" strokeWidth="2" />
        <line x1="480" y1="101" x2="480" y2="113" stroke="#475569" strokeWidth="2" />
        <line x1="495" y1="101" x2="495" y2="113" stroke="#475569" strokeWidth="2" />

        {/* Coupling lever / handle 4 (Kupplungsschwengel) */}
        <rect
          x="430"
          y="95"
          width="16"
          height="24"
          rx="3"
          fill={activePartNum === 4 ? '#fbbf24' : '#64748b'}
          stroke="#1e293b"
          strokeWidth="2"
        />
        <line
          x1="438"
          y1="119"
          x2="385"
          y2="175"
          stroke={activePartNum === 4 ? '#d97706' : '#475569'}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <circle cx="385" cy="175" r="8" fill={activePartNum === 4 ? '#b45309' : '#334155'} />

        {/* Coupling nut / trunnion 6 (Kupplungsmutter) */}
        <rect
          x="530"
          y="68"
          width="30"
          height="78"
          rx="4"
          fill={activePartNum === 6 ? '#fbbf24' : '#64748b'}
          stroke="#1e293b"
          strokeWidth="2"
        />

        {/* Right spindle end */}
        <rect x="610" y="92" width="10" height="30" rx="2" fill="#475569" stroke="#1e293b" strokeWidth="2" />

        {/* Coupling shackle / bow 7 (Kupplungsbügel) */}
        <path
          d="M560 76 H655 C685 76 685 138 655 138 H560"
          fill="none"
          stroke={activePartNum === 7 ? '#fbbf24' : '#94a3b8'}
          strokeWidth="14"
          strokeLinejoin="round"
        />
        <path
          d="M560 76 H655 C685 76 685 138 655 138 H560"
          fill="none"
          stroke="#334155"
          strokeWidth="2"
        />

        {/* Numbered callouts 1..7 */}
        {CALLOUTS.map((callout) => {
          const isActive = activePartNum === callout.num;
          return (
            <g
              key={callout.num}
              className="cursor-pointer"
              onClick={() => onSelectPart?.(callout.num)}
              onMouseEnter={() => onHoverPart?.(callout.num)}
              onMouseLeave={() => onHoverPart?.(null)}
            >
              <line
                x1={callout.lineX1}
                y1={callout.lineY1}
                x2={callout.lineX2}
                y2={callout.lineY2}
                stroke={isActive ? '#d97706' : '#dc2626'}
                strokeWidth={isActive ? 3.5 : 2.5}
              />
              {isActive && (
                <circle
                  cx={callout.cx}
                  cy={callout.cy}
                  r="19"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="3"
                />
              )}
              <circle
                cx={callout.cx}
                cy={callout.cy}
                r="15"
                fill={isActive ? '#0f172a' : '#dc2626'}
              />
              <text
                x={callout.cx}
                y={callout.cy + 5}
                textAnchor="middle"
                fill={isActive ? '#fbbf24' : '#ffffff'}
                fontWeight="bold"
                fontSize="14"
              >
                {callout.num}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
