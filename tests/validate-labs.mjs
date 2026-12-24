#!/usr/bin/env node
// Validation for MURTAZA ENGINEERING & TECHNOLOGY LABS (Developer Mortada).
// Usage: node tests/validate-labs.mjs [--live]
import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let pass = 0, fail = 0;
const check = (name, ok) => { console.log((ok ? "PASS " : "FAIL ") + name); ok ? pass++ : fail++; };
const read = f => { try { return readFileSync(join(root, f), "utf8"); } catch { return null; } };
const html = read("index.html");
check("index.html readable", typeof html === "string" && html.length > 20000);
if (!html) { console.log(`\n${pass} passed, ${fail} failed`); process.exit(1); }
const objs = [...html.matchAll(/\{id:"(lab\d+)",code:"(LAB \d+)",order:(\d+),field:"([a-z]+)",status:"([a-z]+)",repo:"([a-z0-9-]+)",url:"([^"]+)"/g)]
  .map(m => ({ id: m[1], code: m[2], order: +m[3], field: m[4], status: m[5], repo: m[6], url: m[7] }));
check("exactly 10 labs with bound url", objs.length === 10);
check("all labs live", objs.length === 10 && objs.every(l => l.status === "live"));
check("orders 1..10 unique", new Set(objs.map(l => l.order)).size === 10 &&
  Math.min(...objs.map(l => l.order)) === 1 && Math.max(...objs.map(l => l.order)) === 10);
check("ids unique", new Set(objs.map(l => l.id)).size === 10);
check("codes unique LAB 01..10", new Set(objs.map(l => l.code)).size === 10 &&
  objs.every(l => /^LAB (0[1-9]|10)$/.test(l.code)));
check("repos unique", new Set(objs.map(l => l.repo)).size === 10);
for (const l of objs)
  check(`${l.code} url bound to repo`, l.url === `https://murtaza-omr.github.io/${l.repo}/`);
const visible = html.replace(/<!--[\s\S]*?-->/g, "");
check("credit Developer Mortada visible", visible.includes("المطور مرتضى") && visible.includes("Developer Mortada"));
check("contact @hd34 + phones visible", visible.includes("instagram.com/hd34") &&
  visible.includes("+17633422732") && visible.includes("+447576061496"));
check("no old credit", !/المبرمج|Programmer Mortada/.test(visible));
check("no password/API-key field",
  !/type\s*=\s*["']?\s*password/i.test(visible) &&
  !/setAttribute\(\s*["']type["']\s*,\s*["']password["']/.test(visible) &&
  !/placeholder\s*=\s*"[^"]*(api[\s_-]?key|api token|enter your key)/i.test(visible));
check("Sabouna assistant endpoint wired", visible.includes("sabouna-ai-production.up.railway.app/api/assistant/chat"));
check("bilingual toggle present", visible.includes('id="langBtn"') && visible.includes('documentElement.dir'));
check("dashboard + cards + modal present",
  visible.includes('id="kpis"') && visible.includes('id="cards"') && visible.includes('id="modalBox"'));
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
check("inline scripts found", scripts.length >= 2);
scripts.forEach((sc, i) => {
  let ok = true; try { new vm.Script(sc); } catch { ok = false; }
  check(`inline script ${i} parses`, ok);
});
for (const f of ["README.md","LICENSE","CONTRIBUTING.md","CODE_OF_CONDUCT.md","CITATION.cff",
                 "docs/ARCHITECTURE.md","docs/SCIENTIFIC_REFERENCES.md","docs/TESTING.md","COMPLETION_REPORT.md"])
  check(`file ${f} present with content`,
    existsSync(join(root, f)) && statSync(join(root, f)).size > 400);
const lic = read("LICENSE") || "";
check("LICENSE is full MIT", lic.includes("MIT License") && lic.includes("Permission is hereby granted"));
const cit = read("CITATION.cff") || "";
check("CITATION cff-version + repo", cit.includes("cff-version: 1.2.0") &&
  cit.includes("github.com/Murtaza-omr/murtaza-engineering-labs"));
if (process.argv.includes("--live")) {
  for (const l of objs) {
    try {
      const r = await fetch(l.url, { redirect: "follow", signal: AbortSignal.timeout(20000) });
      const body = await r.text();
      const identity = body.includes(l.code) || body.includes(l.repo);
      check(`live ${l.code} ${l.url} HTTP ${r.status} identity=${identity}`,
        r.status === 200 && body.length > 5000 && identity);
    } catch (e) { check(`live ${l.code} ${l.url} (${e.message})`, false); }
  }
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
