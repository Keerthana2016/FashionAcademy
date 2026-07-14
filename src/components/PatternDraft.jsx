export default function PatternDraft() {
  return (
    <svg
      className="pattern-draft"
      viewBox="0 0 520 600"
      role="img"
      aria-label="A tailor's bodice pattern draft, annotated with measurements, darts and a grainline — pinned to the drafting table."
    >
      {/* grainline, extends behind the piece */}
      <line x1="260" y1="40" x2="260" y2="560" stroke="var(--ink-soft)" strokeWidth="1.2" opacity="0.5" />
      <path d="M260 40 l-7 14 h14 z" fill="var(--ink-soft)" opacity="0.5" />
      <path d="M260 560 l-7 -14 h14 z" fill="var(--ink-soft)" opacity="0.5" />

      {/* seam allowance — dashed outline, offset outside the cutting line */}
      <path
        d="M132 96
           C 150 60, 210 42, 260 42
           C 312 42, 372 62, 388 100
           L 404 250
           C 408 320, 400 400, 392 470
           L 378 552
           L 148 552
           L 132 468
           C 122 398, 116 320, 120 250
           Z"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="1.6"
        strokeDasharray="7 6"
        opacity="0.85"
      />

      {/* cutting line — the bodice block itself */}
      <path
        d="M150 108
           C 166 74, 214 58, 260 58
           C 306 58, 354 76, 368 110
           L 382 252
           C 386 318, 378 396, 370 462
           L 358 540
           L 166 540
           L 152 462
           C 143 396, 137 318, 141 252
           Z"
        fill="var(--paper-raised)"
        stroke="var(--ink)"
        strokeWidth="2.4"
      />

      {/* shoulder / bust darts */}
      <path d="M186 130 L 220 176 L 200 190" fill="none" stroke="var(--wine)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M340 130 L 306 176 L 326 190" fill="none" stroke="var(--wine)" strokeWidth="2" strokeLinejoin="round" />
      {/* waist dart */}
      <path d="M244 400 L 260 460 L 278 400" fill="none" stroke="var(--wine)" strokeWidth="2" strokeLinejoin="round" />

      {/* centre-front seam */}
      <line x1="260" y1="58" x2="260" y2="540" stroke="var(--ink)" strokeWidth="1" strokeDasharray="2 5" opacity="0.55" />

      {/* notches */}
      <path d="M150 260 l-9 4 v-8 z" fill="var(--ink)" />
      <path d="M370 260 l9 4 v-8 z" fill="var(--ink)" />

      {/* measurement callout: bust */}
      <g fontFamily="var(--font-mono)" fontSize="12" fill="var(--ink-soft)">
        <line x1="150" y1="200" x2="90" y2="200" stroke="var(--ink-soft)" strokeWidth="1" />
        <line x1="90" y1="188" x2="90" y2="212" stroke="var(--ink-soft)" strokeWidth="1" />
        <text x="18" y="204">BUST 34&quot;</text>

        <line x1="368" y1="150" x2="440" y2="150" stroke="var(--ink-soft)" strokeWidth="1" />
        <line x1="440" y1="138" x2="440" y2="162" stroke="var(--ink-soft)" strokeWidth="1" />
        <text x="446" y="154">ARMSCYE</text>

        <line x1="358" y1="540" x2="430" y2="540" stroke="var(--ink-soft)" strokeWidth="1" />
        <line x1="430" y1="528" x2="430" y2="552" stroke="var(--ink-soft)" strokeWidth="1" />
        <text x="436" y="544">HEM 38&quot;</text>
      </g>

      {/* CB label */}
      <text x="264" y="46" fontFamily="var(--font-mono)" fontSize="11" fill="var(--wine)" letterSpacing="1">CF</text>

      {/* pins holding the pattern to the table */}
      <g>
        <line x1="150" y1="108" x2="132" y2="86" stroke="var(--ink)" strokeWidth="1.6" />
        <circle cx="132" cy="86" r="6.5" fill="var(--wine)" />
      </g>
      <g>
        <line x1="368" y1="110" x2="390" y2="88" stroke="var(--ink)" strokeWidth="1.6" />
        <circle cx="390" cy="88" r="6.5" fill="var(--gold)" />
      </g>
      <g>
        <line x1="166" y1="540" x2="152" y2="562" stroke="var(--ink)" strokeWidth="1.6" />
        <circle cx="152" cy="562" r="6.5" fill="var(--wine)" />
      </g>
    </svg>
  );
}
