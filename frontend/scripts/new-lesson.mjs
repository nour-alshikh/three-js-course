// Usage: npm run new-lesson -- gsap-basics "GSAP Basics"
// Copies src/app/lessons/_template to the next numbered folder (e.g. 02-gsap-basics)
// and registers it in src/lessons.ts.
import { cpSync, existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [name, title] = process.argv.slice(2);
if (!name || !title) {
  console.error('Usage: npm run new-lesson -- <name> "<Title>"');
  process.exit(1);
}

const lessonsDir = join("src", "app", "lessons");
const numbers = readdirSync(lessonsDir)
  .map((dir) => Number.parseInt(dir, 10))
  .filter((n) => !Number.isNaN(n));
const next = String(Math.max(0, ...numbers) + 1).padStart(2, "0");
const slug = `${next}-${name}`;
const target = join(lessonsDir, slug);

if (existsSync(target)) {
  console.error(`${target} already exists`);
  process.exit(1);
}

cpSync(join(lessonsDir, "_template"), target, { recursive: true });
for (const file of ["lesson.ts", "NOTES.md"]) {
  const path = join(target, file);
  writeFileSync(
    path,
    readFileSync(path, "utf8").replaceAll("__SLUG__", slug).replaceAll("__TITLE__", title)
  );
}

const registry = join("src", "lessons.ts");
const id = `lesson${next}`;
let source = readFileSync(registry, "utf8");
source = source.replace(
  "// lesson-imports",
  `import { lesson as ${id} } from "@/app/lessons/${slug}/lesson";\n// lesson-imports`
);
source = source.replace("  // lesson-entries", `  ${id},\n  // lesson-entries`);
writeFileSync(registry, source);

console.log(`Created ${target}  →  http://localhost:3000/lessons/${slug}`);
