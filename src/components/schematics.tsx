/** Inline SVG schematics in KOV colours. */
const C = { cobalt: "#1e22b4", flame: "#ff5a00", ink: "#0b0e1f", mist: "#f4f5fa", line: "#c4c8ff", white: "#ffffff", slate: "#5b6172" };

export function OperatingModel() {
  const layer = (y: number, fill: string, title: string, chips: string[], textFill: string, chipFill: string, chipText: string, stroke: string) => {
    const w = (480 - (chips.length - 1) * 10) / chips.length;
    return (
      <g>
        <rect x="10" y={y} width="500" height="96" rx="16" fill={fill} stroke={stroke} strokeWidth="2" />
        <text x="260" y={y + 28} textAnchor="middle" fontSize="13" fontWeight="800" letterSpacing="1.2" fill={textFill}>{title}</text>
        {chips.map((c, i) => (
          <g key={c}>
            <rect x={20 + i * (w + 10)} y={y + 44} width={w} height="38" rx="9" fill={chipFill} />
            <text x={20 + i * (w + 10) + w / 2} y={y + 68} textAnchor="middle" fontSize="13" fontWeight="700" fill={chipText}>{c}</text>
          </g>
        ))}
      </g>
    );
  };
  const link = (y: number) => (
    <g stroke={C.flame} strokeWidth="2.5">
      {[150, 370].map((x) => <path key={x} d={`M${x} ${y} v34`} strokeDasharray="5 5" className="kov-flow" />)}
    </g>
  );
  return (
    <svg viewBox="0 0 520 388" className="w-full" role="img" aria-label="Operating model in three layers: your US or UK executive alignment, KOV AI and security engine, and Pune execution pods">
      {layer(8, C.white, "GOVERNANCE · YOUR US / UK LEADERSHIP", ["Executive alignment", "SLA & roadmap ownership"], C.cobalt, C.mist, C.ink, C.line)}
      {link(104)}
      {layer(146, C.cobalt, "AI & SECURITY ENGINE", ["Claude AI Agents", "KOV Desk Ops", "Security SOC"], C.white, C.white, C.cobalt, C.cobalt)}
      {link(242)}
      {layer(284, C.white, "PUNE EXECUTION PODS", ["Product & Cloud", "SAP & Enterprise", "India GCC"], C.flame, "#fff3ed", C.ink, C.flame)}
    </svg>
  );
}

/** Approximate working days on a UTC clock. */
export function FollowTheSun() {
  const rows = [
    { label: "Pune", from: 4, to: 13, fill: C.flame, what: "Sprints · reconciliation · monitoring" },
    { label: "UK", from: 9, to: 17, fill: C.cobalt, what: "Strategy · reviews · sign-off" },
    { label: "US East", from: 14, to: 22, fill: "#7b7ef8", what: "Reviews · priorities · sign-off" },
  ];
  const x = (h: number) => 90 + (h / 24) * 610;
  return (
    <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white p-4">
      <svg viewBox="0 0 730 230" className="w-full min-w-[640px]" role="img" aria-label="Working hours on a 24 hour clock: Pune overlaps the UK in the Indian afternoon; US East starts in the Indian evening">
        {[0, 4, 8, 12, 16, 20, 24].map((h) => (
          <g key={h}><line x1={x(h)} x2={x(h)} y1="18" y2="190" stroke={C.line} strokeDasharray="3 5" /><text x={x(h)} y="208" textAnchor="middle" fontSize="11" fill={C.slate}>{String(h % 24).padStart(2, "0")}:00</text></g>
        ))}
        {rows.map((r, i) => (
          <g key={r.label}>
            <text x="12" y={52 + i * 58} fontSize="14" fontWeight="800" fill={C.ink}>{r.label}</text>
            <rect x={x(r.from)} y={30 + i * 58} width={x(r.to) - x(r.from)} height="36" rx="9" fill={r.fill} />
            <text x={(x(r.from) + x(r.to)) / 2} y={53 + i * 58} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.white}>{r.what}</text>
          </g>
        ))}
        <text x="365" y="226" textAnchor="middle" fontSize="11" fill={C.slate}>Times in UTC, indicative. Overlap windows, including US hours, are agreed per engagement.</text>
      </svg>
    </div>
  );
}

export function BotDiagram() {
  const stages = [["BUILD", "We hire, set up and run the first pod", "#c4c8ff"], ["OPERATE", "Shared governance while the centre matures", "#565aec"], ["TRANSFER", "Team, knowledge and processes move to you", "#ff5a00"]] as const;
  return (
    <svg viewBox="0 0 520 330" className="w-full" role="img" aria-label="Build, operate, transfer model for an India capability centre">
      {stages.map(([t, d, c], i) => (
        <g key={t}>
          <rect x={10 + i * 34} y={10 + i * 108} width="432" height="86" rx="16" fill={C.white} stroke={c} strokeWidth="3" />
          <rect x={10 + i * 34} y={10 + i * 108} width="12" height="86" rx="6" fill={c} />
          <text x={42 + i * 34} y={46 + i * 108} fontSize="18" fontWeight="800" fill={C.ink}>{i + 1}. {t}</text>
          <text x={42 + i * 34} y={72 + i * 108} fontSize="13" fill={C.slate}>{d}</text>
          {i < 2 && <path d={`M${60 + i * 34} ${96 + i * 108} v22`} stroke={C.flame} strokeWidth="2.5" strokeDasharray="4 4" />}
        </g>
      ))}
    </svg>
  );
}

export function PodGovernance() {
  const node = (x: number, y: number, t: string, s: string, fill: string, text: string) => (
    <g>
      <rect x={x} y={y} width="150" height="62" rx="12" fill={fill} stroke={C.line} strokeWidth="1.5" />
      <text x={x + 75} y={y + 27} textAnchor="middle" fontSize="13" fontWeight="800" fill={text}>{t}</text>
      <text x={x + 75} y={y + 46} textAnchor="middle" fontSize="11" fill={text}>{s}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 520 300" className="w-full" role="img" aria-label="Pod governance: your product owner sets priorities, a KOV pod lead runs engineers and quality">
      {node(185, 8, "Your owner", "priorities & sign-off", C.white, C.ink)}
      {node(185, 116, "KOV Pod Lead", "plan · quality · report", C.cobalt, C.white)}
      {node(8, 228, "Engineers", "build", "#fff3ed", C.ink)}
      {node(185, 228, "QA", "test", "#fff3ed", C.ink)}
      {node(362, 228, "Specialists", "as needed", "#fff3ed", C.ink)}
      <g stroke={C.flame} strokeWidth="2.5" fill="none" strokeDasharray="5 5">
        <path d="M260 70v46" className="kov-flow" /><path d="M260 178v50 M260 200H83v28 M260 200h177v28" />
      </g>
    </svg>
  );
}
