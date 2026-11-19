import { readFileSync } from "node:fs";
import MarkdownIt from "markdown-it";

const markdown = new MarkdownIt({ html: false });

/** @param {string} filename */
export function readTutorialBlocks(filename) {
  const source = readFileSync(`src/public${filename}`, "utf8");

  const tokens = markdown.parse(source, {});
  if (tokens[0]?.type === "heading_open" && tokens[0].tag === "h1") {
    tokens.splice(0, 3);
  }

  /** @type {import("../../components/learning/lesson-body").LessonBlock[]} */
  const blocks = [];
  let start = 0;
  for (const [index, token] of tokens.entries()) {
    if (token.type !== "fence") continue;
    if (start < index) {
      blocks.push({ kind: "html", html: markdown.renderer.render(tokens.slice(start, index), markdown.options, {}) });
    }
    blocks.push({ kind: "code", code: token.content.trimEnd(), language: token.info.trim() || "text" });
    start = index + 1;
  }
  if (start < tokens.length) {
    blocks.push({ kind: "html", html: markdown.renderer.render(tokens.slice(start), markdown.options, {}) });
  }
  return blocks;
}
