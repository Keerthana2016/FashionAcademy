export default function StitchDivider({ tone = "soft" }) {
  return (
    <svg
      className="stitch-divider"
      viewBox="0 0 1200 18"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ color: tone === "gold" ? "var(--gold)" : "var(--line-soft)" }}
    >
      <line
        x1="0" y1="9" x2="1200" y2="9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="10 8"
      />
    </svg>
  );
}
