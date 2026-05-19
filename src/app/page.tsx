import { LevelCard } from "@/components/level-card";
import { jlptLevels } from "@/data/jlpt-levels";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-950 sm:px-8 lg:px-12">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            JLPT Study MVP
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Choose your JLPT level
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            A focused study dashboard for vocabulary, kanji, and grammar practice.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {jlptLevels.map((level) => (
            <LevelCard key={level.level} level={level} />
          ))}
        </div>
      </section>
    </main>
  );
}
