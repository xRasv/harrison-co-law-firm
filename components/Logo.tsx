type Props = { inverse?: boolean; compact?: boolean };

export default function Logo({ inverse = false, compact = false }: Props) {
  const ink = inverse ? "#F7F1E8" : "#112A25";
  const sub = inverse ? "#A87934" : "#A87934";
  return (
    <div className="flex items-center gap-3">
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden
      >
        <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="2" stroke={ink} strokeWidth="1" />
        <path
          d="M11 11 L11 29 M19 11 L19 29 M11 20 L19 20 M22 11 L26 29 L30 11"
          stroke={ink}
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-tight">
        <div
          style={{ fontFamily: "var(--font-serif)", color: ink, letterSpacing: "0.02em" }}
          className="text-[15px] font-medium"
        >
          HARRISON & CO.
        </div>
        <div
          style={{ color: sub, letterSpacing: "0.32em" }}
          className="text-[8.5px] font-semibold uppercase mt-[2px]"
        >
          Professional Services
        </div>
      </div>
    </div>
  );
}
