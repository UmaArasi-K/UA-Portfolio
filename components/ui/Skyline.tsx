/** Layered hills and a moon that drift at different speeds as you scroll. Purely decorative. */
export function Skyline() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="parallax-moon absolute right-4 top-4 h-10 w-10 rounded-full sm:right-[10%] sm:top-[14%] sm:h-24 sm:w-24"
        style={{ background: "radial-gradient(circle at 35% 35%, var(--accent-strong), var(--accent))", boxShadow: "0 0 60px 18px var(--glow)", opacity: 0.85 }}
      />
      <svg className="parallax-far absolute bottom-0 left-0 w-full" viewBox="0 0 1440 320" preserveAspectRatio="none" height="55%">
        <path fill="var(--hill-far)" d="M0 220 C180 120 320 160 480 190 C660 225 760 90 960 120 C1140 148 1260 210 1440 150 L1440 320 L0 320 Z" />
      </svg>
      <svg className="parallax-mid absolute bottom-0 left-0 w-full" viewBox="0 0 1440 320" preserveAspectRatio="none" height="38%">
        <path fill="var(--hill-mid)" d="M0 190 C200 250 360 120 560 170 C760 220 900 110 1100 150 C1260 182 1360 230 1440 190 L1440 320 L0 320 Z" />
      </svg>
      <svg className="absolute bottom-[-1px] left-0 w-full" viewBox="0 0 1440 120" preserveAspectRatio="none" height="16%">
        <path fill="var(--hill-near)" d="M0 70 C240 20 420 90 720 60 C1020 30 1200 90 1440 50 L1440 120 L0 120 Z" />
      </svg>
    </div>
  );
}
