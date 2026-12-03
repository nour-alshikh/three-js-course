"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeftIcon, ListOrderedIcon, XIcon } from "lucide-react";
import type { Lesson } from "@/lib/lesson";

/**
 * Shared frame for every lesson page: the scene fills the screen, and a
 * toggleable panel lists the lesson's steps so you can review while watching.
 */
export function LessonShell({ lesson, children }: { lesson: Lesson; children: ReactNode }) {
  const [open, setOpen] = useState(true);

  return (
    <main className="relative flex-1 overflow-hidden">
      <div className="absolute inset-0">{children}</div>

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4">
        <Link
          href="/"
          className="pointer-events-auto flex items-center gap-2 rounded-md bg-background/80 px-3 py-1.5 text-sm backdrop-blur"
        >
          <ArrowLeftIcon className="size-4" />
          All lessons
        </Link>

        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="pointer-events-auto flex items-center gap-2 rounded-md bg-background/80 px-3 py-1.5 text-sm backdrop-blur"
          >
            <ListOrderedIcon className="size-4" />
            Steps
          </button>
        )}
      </div>

      {open && (
        <aside className="absolute bottom-4 right-4 top-4 flex w-80 max-w-[calc(100%-2rem)] flex-col overflow-hidden rounded-lg border bg-background/90 backdrop-blur">
          <div className="flex items-start justify-between gap-2 border-b p-4">
            <div>
              <p className="font-mono text-xs text-muted-foreground">{lesson.slug}</p>
              <h1 className="text-base font-semibold">{lesson.title}</h1>
              <p dir="auto" className="mt-1 text-sm text-muted-foreground">
                {lesson.goal}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Hide steps"
              className="rounded p-1 hover:bg-muted"
            >
              <XIcon className="size-4" />
            </button>
          </div>

          <ol className="flex-1 space-y-3 overflow-y-auto p-4">
            {lesson.steps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-xs">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p dir="auto" className="text-sm">
                    {step.title}
                  </p>
                  {step.code && (
                    <pre className="mt-1 overflow-x-auto rounded bg-muted px-2 py-1 font-mono text-xs">
                      <code>{step.code}</code>
                    </pre>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </aside>
      )}
    </main>
  );
}
