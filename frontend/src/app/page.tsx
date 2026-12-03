import Link from "next/link";
import { lessons } from "@/lessons";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">Lessons</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Every page is one lesson or experiment. Open one, read its steps, then read its code.
      </p>

      <ol className="mt-8 grid gap-3 sm:grid-cols-2">
        {lessons.map((lesson) => (
          <li key={lesson.slug}>
            <Link
              href={`/lessons/${lesson.slug}`}
              className="block h-full rounded-lg border p-4 transition-colors hover:bg-muted"
            >
              <p className="font-mono text-xs text-muted-foreground">{lesson.slug}</p>
              <h2 className="mt-1 font-medium">{lesson.title}</h2>
              <p dir="auto" className="mt-1 text-sm text-muted-foreground">
                {lesson.goal}
              </p>
              {lesson.tags && lesson.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {lesson.tags.map((tag) => (
                    <span key={tag} className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
