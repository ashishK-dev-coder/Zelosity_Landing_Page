/**
 * Server-only: reads visual-data/content.json from process.cwd().
 * After copy into a host app, keep this path or change CONTENT_FILE.
 * Extend VisualContent type for your project's JSON shape.
 */
import { readFileSync } from "fs";
import { join } from "path";

export type VisualContent = Record<string, any>;

const CONTENT_FILE = join(process.cwd(), "visual-data", "content.json");

export function loadVisualContent(): VisualContent {
  try {
    return JSON.parse(readFileSync(CONTENT_FILE, "utf-8")) as VisualContent;
  } catch {
    return {} as VisualContent;
  }
}
