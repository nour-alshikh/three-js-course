import type { Lesson } from "@/lib/lesson";
import { lesson as lesson01 } from "@/app/lessons/01-first-scene/lesson";
// lesson-imports (npm run new-lesson adds imports above this line)

/** Every lesson, in order. The home page is built from this list. */
export const lessons: Lesson[] = [
  lesson01,
  // lesson-entries (npm run new-lesson adds entries above this line)
];
