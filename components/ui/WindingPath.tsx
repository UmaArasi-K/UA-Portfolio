/** A dashed trail that links one realm to the next. Decorative. */
export function WindingPath() {
  return (
    <div aria-hidden="true" className="mx-auto h-20 w-full max-w-3xl overflow-hidden px-6 text-accent">
      <svg viewBox="0 0 600 80" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M0 40 C100 0 160 80 300 40 C440 0 500 80 600 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="3 9"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}
