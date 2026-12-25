import type { Achievement } from "@/content/types";

export function AchievementList({ achievements }: { achievements: Achievement[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {achievements.map((achievement) => (
        <li key={achievement.title} className="reveal glow-ring rounded-2xl bg-surface p-5">
          <h4 className="font-display text-lg font-semibold">
            <span aria-hidden="true" className="mr-2 text-accent">★</span>
            {achievement.title}
          </h4>
          <p className="mt-2 text-muted">{achievement.detail}</p>
        </li>
      ))}
    </ul>
  );
}
