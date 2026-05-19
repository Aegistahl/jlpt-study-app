import Link from "next/link";
import type { JlptLevel } from "@/data/jlpt-levels";

type LevelCardProps = {
  level: JlptLevel;
};

export function LevelCard({ level }: LevelCardProps) {
  const href = `/levels/${level.level.toLowerCase()}`;

  return (
    <Link
      href={href}
      className="group flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
      aria-label={`Study ${level.level}`}
    >
      <div>
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="text-3xl font-bold text-slate-950">{level.level}</p>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700 transition group-hover:bg-teal-100">
            JLPT
          </span>
        </div>
        <h2 className="text-lg font-semibold text-slate-950">{level.title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{level.description}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {level.focusAreas.map((area) => (
          <span
            key={`${level.level}-${area}`}
            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
          >
            {area}
          </span>
        ))}
      </div>
    </Link>
  );
}
