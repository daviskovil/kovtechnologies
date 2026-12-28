import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

export type Longform = {
  html: string;
  toc: { id: string; title: string }[];
  faqs: { q: string; a: string }[];
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/**
 * Long-form copy lives in src/content/longform/<bucket>/<page>.md.
 * Everything under "## Frequently asked questions" (### question, then answer)
 * is rendered as the FAQ accordion and FAQ schema. Read at build time only.
 */
export function getLongform(bucket: string, page: string): Longform | null {
  const file = path.join(process.cwd(), "src", "content", "longform", bucket, `${page}.md`);
  if (!fs.existsSync(file)) return null;
  const [body, faqText = ""] = fs.readFileSync(file, "utf8").split(/^## Frequently asked questions\s*$/m);

  const faqs = faqText
    .split(/^### /m)
    .slice(1)
    .map((block) => {
      const [q, ...rest] = block.split("\n");
      return { q: q.trim(), a: rest.join(" ").trim() };
    });

  const toc: Longform["toc"] = [];
  let html = marked.parse(body, { async: false, gfm: true }) as string;
  html = html
    .replace(/<h2>(.*?)<\/h2>/g, (_, title: string) => {
      const plain = title.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"');
      const id = slugify(plain);
      toc.push({ id, title: plain });
      return `<h2 id="${id}">${title}</h2>`;
    })
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>");

  return { html, toc, faqs };
}
