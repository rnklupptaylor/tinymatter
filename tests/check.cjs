// Checks: every local link and image exists, and no page loads anything from another site.
const fs = require("fs"), path = require("path");
const pub = path.join(__dirname, "..", "public");
let bad = 0;
for (const f of fs.readdirSync(pub).filter(f => f.endsWith(".html"))) {
  const html = fs.readFileSync(path.join(pub, f), "utf8");
  if (/\sstyle="/.test(html)) { console.error(`${f}: inline style attribute (blocked by the Content-Security-Policy in _headers)`); bad++; }
  for (const [, attr, url] of html.matchAll(/\b(src|href)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|#)/.test(url)) {
      if (attr === "src" || /rel="(stylesheet|preload|icon)"[^>]*href="https?:/.test(html)) { console.error(`${f}: external resource ${url}`); bad++; }
      continue;
    }
    const local = url.replace(/[#?].*$/, "").replace(/^\//, "") || "index.html";
    const target = path.join(pub, local.endsWith("/") ? local + "index.html" : local);
    if (!fs.existsSync(target)) { console.error(`${f}: missing ${url}`); bad++; }
  }
}
if (bad) { console.error(`${bad} problem(s)`); process.exit(1); }
console.log("All links and images found; nothing loaded from other sites.");
