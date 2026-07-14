export default function FounderMark() {
  return (
    <svg viewBox="0 0 280 340" className="founder-mark" role="img" aria-label="Illustration of a dress form on a stand">
      <rect x="0" y="0" width="280" height="340" fill="var(--wine)" />
      <ellipse cx="140" cy="300" rx="46" ry="8" fill="var(--wine-deep)" opacity="0.5" />
      <line x1="140" y1="230" x2="140" y2="296" stroke="var(--gold-soft)" strokeWidth="3" />
      <path
        d="M96 96
           C 96 70, 116 54, 140 54
           C 164 54, 184 70, 184 96
           L 190 150
           C 194 176, 190 202, 182 226
           C 170 236, 110 236, 98 226
           C 90 202, 86 176, 90 150
           Z"
        fill="none"
        stroke="var(--paper-raised)"
        strokeWidth="2.5"
      />
      <line x1="140" y1="54" x2="140" y2="230" stroke="var(--paper-raised)" strokeWidth="1" strokeDasharray="2 6" opacity="0.6" />
      <path d="M96 96 C 96 130, 96 190, 98 226" stroke="var(--gold-soft)" strokeWidth="1.6" fill="none" opacity="0.85" />
      <path d="M184 96 C 184 130, 184 190, 182 226" stroke="var(--gold-soft)" strokeWidth="1.6" fill="none" opacity="0.85" />
      <circle cx="140" cy="40" r="7" fill="none" stroke="var(--paper-raised)" strokeWidth="2.5" />
      <line x1="140" y1="47" x2="140" y2="54" stroke="var(--paper-raised)" strokeWidth="2.5" />
    </svg>
  );
}
