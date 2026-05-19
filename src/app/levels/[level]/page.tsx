import Link from "next/link";
import { notFound } from "next/navigation";
import { jlptLevels } from "@/data/jlpt-levels";

type LevelPageProps = {
  params: Promise<{
    level: string;
  }>;
};

const studySections = [
  {
    title: "Vocabulary",
    description: "Core words and phrases for this JLPT level.",
  },
  {
    title: "Kanji",
    description: "Characters, readings, meanings, and examples.",
  },
  {
    title: "Grammar",
    description: "Sentence patterns and usage notes to practice.",
  },
];

export function generateStaticParams() {
  return jlptLevels.map((level) => ({
    level: level.level.toLowerCase(),
  }));
}

export default async function LevelPage({ params }: LevelPageProps) {
  const { level } = await params;
  const currentLevel = jlptLevels.find(
    (jlptLevel) => jlptLevel.level.toLowerCase() === level.toLowerCase(),
  );

  if (!currentLevel) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-950 sm:px-8 lg:px-12">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <Link
          href="/"
          className="w-fit text-sm font-medium text-teal-700 transition hover:text-teal-900"
        >
          Back to levels
        </Link>

        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            {currentLevel.level} Study
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {currentLevel.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            {currentLevel.description}
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          {studySections.map((section) => (
            <article
              key={section.title}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-slate-950">{section.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {section.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
