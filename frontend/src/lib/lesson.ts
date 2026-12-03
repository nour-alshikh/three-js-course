/** One step of a lesson: a short line to memorize, plus an optional code reminder. */
export type LessonStep = {
  title: string;
  code?: string;
};

export type Lesson = {
  /** Folder name under src/app/lessons, e.g. "01-first-scene". */
  slug: string;
  title: string;
  /** One line: what this lesson teaches. */
  goal: string;
  tags?: string[];
  steps: LessonStep[];
};
