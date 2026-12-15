type Speck = { left: string; top: string; size: number; delay: string };

const STARS: Speck[] = [
  { left: "8%", top: "10%", size: 2, delay: "0s" },
  { left: "22%", top: "22%", size: 3, delay: "1.2s" },
  { left: "35%", top: "8%", size: 2, delay: "2.1s" },
  { left: "52%", top: "16%", size: 2, delay: "0.6s" },
  { left: "66%", top: "6%", size: 3, delay: "1.8s" },
  { left: "78%", top: "26%", size: 2, delay: "2.6s" },
  { left: "90%", top: "12%", size: 2, delay: "0.3s" },
  { left: "14%", top: "38%", size: 2, delay: "3s" },
];

const FIREFLIES: Speck[] = [
  { left: "12%", top: "62%", size: 5, delay: "0s" },
  { left: "30%", top: "70%", size: 4, delay: "1.5s" },
  { left: "48%", top: "58%", size: 5, delay: "3s" },
  { left: "68%", top: "68%", size: 4, delay: "4.4s" },
  { left: "86%", top: "60%", size: 5, delay: "2.2s" },
];

/** Decorative twinkling stars and drifting fireflies. Hidden from assistive tech. */
export function Fireflies() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {STARS.map((star) => (
        <span
          key={`${star.left}-${star.top}`}
          className="star absolute rounded-full bg-accent-strong"
          style={{ left: star.left, top: star.top, width: star.size, height: star.size, animationDelay: star.delay }}
        />
      ))}
      {FIREFLIES.map((fly) => (
        <span
          key={`${fly.left}-${fly.top}`}
          className="firefly absolute rounded-full bg-accent"
          style={{
            left: fly.left,
            top: fly.top,
            width: fly.size,
            height: fly.size,
            animationDelay: fly.delay,
            boxShadow: "0 0 12px 3px var(--glow)",
          }}
        />
      ))}
    </div>
  );
}
