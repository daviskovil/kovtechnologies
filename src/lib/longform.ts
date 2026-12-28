import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";
import { diagram } from "@/lib/diagrams";

const marked = new Marked({
  gfm: true,
  renderer: {
    // ```kind blocks become diagrams; ~~~more blocks become collapsible detail.
    code({ text, lang }) {
      if (lang === "more") return `<details class="d-more"><summary>Read the detail</summary><div>${new Marked({ gfm: true }).parse(text, { async: false })}</div></details>`;
      return diagram(lang ?? "", text) ?? false;
    },
  },
});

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
  let html = marked.parse(body, { async: false }) as string;
  html = html
    .replace(/<h2>(.*?)<\/h2>/g, (_, title: string) => {
      const plain = title.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"');
      const id = slugify(plain);
      toc.push({ id, title: plain });
      return `<h2 id="${id}">${title}</h2>`;
    })
    // Wrap plain markdown tables only; diagram tables bring their own wrapper.
    .replace(/<table>[\s\S]*?<\/table>/g, '<div class="table-wrap">$&</div>');

  return { html, toc, faqs };
}
