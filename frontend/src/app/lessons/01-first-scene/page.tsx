import type { Metadata } from "next";
import { LessonShell } from "@/components/lesson-shell";
import { lesson } from "./lesson";
import Scene from "./scene";

export const metadata: Metadata = { title: lesson.title };

export default function Page() {
  return (
    <LessonShell lesson={lesson}>
      <Scene />
    </LessonShell>
  );
}
