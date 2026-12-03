#!/usr/bin/env node
/**
 * Terminal capture helper for the i-Vertix documentation.
 *
 * Runs an interactive SSH session (ssh -tt) against the appliance, feeds keystrokes,
 * emulates the terminal with xterm.js (headless) and writes the final screen as a
 * styled HTML page. Render it to PNG (with numbered markers) via shoot.mjs using a
 * file:// URL.
 *
 * Requires @xterm/headless and @xterm/addon-serialize (resolved from XTERM_MODULES,
 * default ./node_modules).
 *
 * Usage: node scripts/screenshots/term.mjs <spec.json>
 * Spec (object or array):
 * {
 *   "out": "/path/screen.html",
 *   "host": "root@192.168.56.101",   // default IVX_SSH or root@192.168.56.101
 *   "cols": 100, "rows": 30,
 *   "steps": [ {"send": "menu\r", "wait": 1500}, {"send": "\u001b[B"}, ... ],  // wait default 800 ms
 *   "replace": [["i-Vertix4-Central-dev1", "ivertix-central"]],              // optional text masking in the HTML
 *   "dropLines": ["^fd17:", "^192\\.168\\.56\\.101\\s*$"],                 // optional: remove screen lines matching a regex
 *   "title": "optional window title"
 * }
 */
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const require = createRequire(join(process.env.XTERM_MODULES ?? process.cwd() + "/node_modules", "x.js"));
const { Terminal } = require("@xterm/headless");
const { SerializeAddon } = require("@xterm/addon-serialize");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

async function capture(spec) {
    const cols = spec.cols ?? 100, rows = spec.rows ?? 30;
    const term = new Terminal({ cols, rows, allowProposedApi: true, scrollback: 0 });
    const ser = new SerializeAddon();
    term.loadAddon(ser);
    const host = spec.host ?? process.env.IVX_SSH ?? "root@192.168.56.101";
    const ssh = spawn("ssh", ["-tt", "-o", "BatchMode=yes", "-o", "LogLevel=ERROR", host,
        `stty cols ${cols} rows ${rows}; export TERM=xterm-256color LANG=en_US.UTF-8; exec bash -l`], { stdio: ["pipe", "pipe", "pipe"] });
    ssh.stdout.on("data", (d) => term.write(d));
    ssh.stderr.on("data", (d) => term.write(d));
    await sleep(spec.initialWait ?? 2500);
    if (spec.clear !== false) { ssh.stdin.write("clear\r"); await sleep(600); }
    for (const s of spec.steps ?? []) {
        if (s.send !== undefined) ssh.stdin.write(s.send);
        await sleep(s.wait ?? 800);
    }
    await new Promise((r) => term.write("", r));
    let html = ser.serializeAsHTML({ includeGlobalBackground: true });
    // keep only the <pre>…</pre> body produced by the addon
    const pre = html.match(/<pre>[\s\S]*<\/pre>/)?.[0] ?? `<pre>${esc(html)}</pre>`;
    // serializeAsHTML does not escape screen text: escape every "<" / "&" that is not part of the markup it generates
    let body = pre
        .replace(/&(?!(amp|lt|gt|quot|nbsp|#\d+);)/g, "&amp;")
        .replace(/<(?!\/?(span|div|pre)[\s>])/g, "&lt;");
    for (const [a, b] of spec.replace ?? []) body = body.split(a).join(b);
    // drop whole screen lines whose plain text matches one of the regexes (e.g. extra NIC addresses of a dev VM)
    for (const re of spec.dropLines ?? []) {
        const rx = new RegExp(re);
        body = body.replace(/<div>(?:(?!<\/?div)[\s\S])*<\/div>/g, (line) => rx.test(line.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ")) ? "" : line);
    }
    // trim trailing empty lines
    body = body.replace(/(<div>(<span[^>]*>)?(\s|&nbsp;)*(<\/span>)?<\/div>\s*)+(<\/div>\s*<\/pre>)$/, "$5");
    // end the session without leaving anything running
    ssh.stdin.write("\u0003\u0003"); ssh.kill();
    const page = `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;background:#fff}
#term{display:inline-block;padding:0;background:#000;color:#d4d4d4;
font:15px/1.25 "DejaVu Sans Mono","Liberation Mono",monospace}
#term pre{margin:0;font:inherit;white-space:pre}
#term pre div{min-height:1.25em}
#term pre > div{background:#000 !important;font:inherit !important;padding:10px 12px}
</style></head><body><div id="term">${body}</div></body></html>`;
    writeFileSync(spec.out, page);
    console.log(`  saved ${spec.out}`);
}

const specs = process.argv.slice(2).flatMap((f) => { const j = JSON.parse(readFileSync(f, "utf8")); return Array.isArray(j) ? j : [j]; });
for (const s of specs) await capture(s);
process.exit(0);
