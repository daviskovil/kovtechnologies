import fs from "node:fs";
import path from "node:path";

/**
 * Diagrams written as fenced blocks in the long-form markdown.
 * One item per line, fields separated by "|". See staff-augmentation.md.
 */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const icon = (name: string) => {
  try {
    return fs.readFileSync(path.join(process.cwd(), "node_modules", "lucide-static", "icons", `${name}.svg`), "utf8")
      .replace(/<!--[\s\S]*?-->/g, "").replace("<svg", '<svg aria-hidden="true"');
  } catch {
    return "";
  }
};

const rows = (text: string) => text.split("\n").filter((l) => l.trim()).map((l) => l.split("|").map((c) => c.trim()));

export function diagram(kind: string, text: string): string | null {
  const r = rows(text);
  switch (kind) {
    // icon | title | text
    case "cards":
      return `<ul class="d-cards">${r.map(([i, t, d]) => `<li><span class="d-icon">${icon(i)}</span><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join("")}</ul>`;
    // title | text
    case "flow":
      return `<ol class="d-flow">${r.map(([t, d], n) => `<li><span class="d-num">${n + 1}</span><div><strong>${esc(t)}</strong><span>${esc(d)}</span></div></li>`).join("")}</ol>`;
    // node | icon | title | text      link | label
    case "hub":
      return `<div class="d-hub">${r.map(([type, a, b, c]) => type === "link"
        ? `<div class="d-link"><span>${esc(a)}</span>${icon("arrow-left-right")}</div>`
        : `<div class="d-node"><span class="d-icon">${icon(a)}</span><strong>${esc(b)}</strong><span>${esc(c)}</span></div>`).join("")}</div>`;
    // yes|text  or  no|text
    case "fit": {
      const col = (k: string, title: string, ic: string) =>
        `<div class="d-${k}"><p class="d-head">${title}</p><ul>${r.filter((x) => x[0] === k).map(([, t]) => `<li>${icon(ic)}<span>${esc(t)}</span></li>`).join("")}</ul></div>`;
      return `<div class="d-fit">${col("yes", "Good fit", "check")}${col("no", "Wrong tool", "x")}</div>`;
    }
    // first line: criterion | option... ; then: label | 1-4 ...
    case "scores": {
      const [head, ...body] = r;
      const dots = (n: number) => `<span class="d-dots" role="img" aria-label="${n} out of 4">${[1, 2, 3, 4].map((k) => `<i class="${k <= n ? "on" : ""}"></i>`).join("")}</span>`;
      return `<div class="table-wrap"><table class="d-scores"><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${body.map(([l, ...v]) => `<tr><td>${esc(l)}</td>${v.map((n) => `<td>${dots(Number(n))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    }
    // question | answer if yes      (last line: end | answer otherwise)
    case "tree":
      return `<div class="d-tree">${r.map(([q, a]) => q === "end"
        ? `<div class="d-end">${esc(a)}</div>`
        : `<div class="d-branch"><div class="d-q">${esc(q)}</div><div class="d-yes">Yes</div><div class="d-a">${esc(a)}</div></div><div class="d-no">No</div>`).join("")}</div>`;
    // when | you provide | they deliver
    case "timeline": {
      const h = r[0][0] === "head" ? r.shift()! : ["head", "You", "Engineer"];
      return `<ol class="d-time">${r.map(([w, you, them]) => `<li><p class="d-when">${esc(w)}</p><div><p><em>${esc(h[1])}</em>${esc(you)}</p><p><em>${esc(h[2])}</em>${esc(them)}</p></div></li>`).join("")}</ol>`;
    }
    // label | start % | width %     (last line: shared | start % | width % | caption)
    case "overlap": {
      const shared = r.find((x) => x[0] === "shared")!;
      return `<figure class="d-overlap">${r.filter((x) => x[0] !== "shared").map(([l, s, w]) => `<div class="d-row"><span>${esc(l)}</span><div class="d-track"><b style="left:${Number(s)}%;width:${Number(w)}%"></b><mark style="left:${Number(shared[1])}%;width:${Number(shared[2])}%"></mark></div></div>`).join("")}<figcaption>${esc(shared[3] ?? "")}</figcaption></figure>`;
    }
    // risk | fix
    case "pairs":
      return `<ul class="d-pairs">${r.map(([a, b]) => `<li><div class="d-risk">${icon("triangle-alert")}<span>${esc(a)}</span></div>${icon("arrow-right")}<div class="d-fix">${icon("shield-check")}<span>${esc(b)}</span></div></li>`).join("")}</ul>`;
    default:
      return null;
  }
}
