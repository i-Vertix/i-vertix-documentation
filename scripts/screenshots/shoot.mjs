#!/usr/bin/env node
/**
 * Annotated screenshot helper for the i-Vertix documentation.
 *
 * Drives a headless Chromium through the DevTools protocol (no extra npm deps),
 * logs into the monitoring web UI, opens a page, optionally runs actions, places
 * numbered markers (same look as the <ImageCounter /> component) next to
 * elements, and saves a PNG.
 *
 * Usage:
 *   node scripts/screenshots/shoot.mjs <spec.json> [<spec.json> ...]
 *
 * Spec format (one object or an array of objects):
 * {
 *   "url": "/centreon/main.php?p=60101",      // path or absolute URL
 *   "out": "monitoring_versioned_docs/version-26.10/assets/.../file.png",
 *   "width": 1600, "height": 900,              // viewport (default 1600x900)
 *   "wait": 2500,                              // ms to wait after load (default 2500)
 *   "frame": true,                             // look up selectors inside the legacy iframe#main-content (auto when present)
 *   "actions": [                               // optional, executed in order before annotation
 *     {"click": "css selector"}, {"type": ["css selector", "text"]}, {"wait": 1000},
 *     {"eval": "js statements; `doc` is the page/frame document"}, {"scroll": "css selector"},
 *     {"goto": "/centreon/..."}
 *   ],
 *   "markers": [                               // numbered markers
 *     {"n": 1, "sel": "css selector", "pos": "left|right|top|bottom|center|inside-left", "nth": 0, "text": "optional text match", "dx": 0, "dy": 0, "box": true}
 *   ],
 *   "color": "#8B0000",                         // marker colour; use the page palette (red, blue #1F5FA8, green #2E7D32,
 *                                              // purple #6A1B9A, orange #B45309, teal #00796B) matching <ImageCounter color>
 *   "highlight": true,                         // draw an outline box around every marked element (default true)
 *   "clip": "css selector" | {"x":0,"y":0,"width":800,"height":600},  // optional crop
 *   "fullPage": false
 * }
 *
 * Env: IVX_BASE (default https://192.168.56.101), IVX_USER (admin), IVX_PASS (password),
 *      CHROME (default chromium), IVX_PORT (DevTools port, default random).
 */
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";

const BASE = process.env.IVX_BASE ?? "https://192.168.56.101";
const USER = process.env.IVX_USER ?? "admin";
const PASS = process.env.IVX_PASS ?? "password";
const CHROME = process.env.CHROME ?? "chromium";
const PORT = Number(process.env.IVX_PORT ?? 9300 + Math.floor(Math.random() * 600));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launch() {
    // keep the path short: chromium aborts when its singleton socket path is too long
    const profile = mkdtempSync(join("/tmp", "ivx-chrome-"));
    const proc = spawn(CHROME, [
        "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
        "--hide-scrollbars", "--force-device-scale-factor=1", "--ignore-certificate-errors",
        `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, "about:blank",
    ], { stdio: "ignore", env: { ...process.env, TMPDIR: "/tmp" } });
    for (let i = 0; i < 150; i++) {
        try {
            const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
            const page = list.find((t) => t.type === "page");
            if (page) return { proc, wsUrl: page.webSocketDebuggerUrl, profile };
        } catch { /* not up yet */ }
        await sleep(200);
    }
    proc.kill();
    throw new Error("chromium did not start");
}

function connect(wsUrl) {
    const ws = new WebSocket(wsUrl);
    let id = 0;
    const pending = new Map();
    const listeners = [];
    ws.onmessage = (ev) => {
        const msg = JSON.parse(ev.data);
        if (msg.id && pending.has(msg.id)) {
            const { resolve, reject } = pending.get(msg.id);
            pending.delete(msg.id);
            msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
        } else if (msg.method) listeners.forEach((l) => l(msg));
    };
    const send = (method, params = {}) => new Promise((resolve, reject) => {
        const mid = ++id;
        pending.set(mid, { resolve, reject });
        ws.send(JSON.stringify({ id: mid, method, params }));
    });
    return new Promise((res) => { ws.onopen = () => res({ ws, send, on: (l) => listeners.push(l) }); });
}

async function evaluate(cdp, expression) {
    const r = await cdp.send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
}

async function navigate(cdp, url, wait = 2500) {
    await cdp.send("Page.navigate", { url });
    // wait for load + settle
    for (let i = 0; i < 100; i++) {
        await sleep(200);
        const state = await evaluate(cdp, "document.readyState").catch(() => "loading");
        if (state === "complete") break;
    }
    await sleep(wait);
}

async function login(cdp) {
    await navigate(cdp, `${BASE}/centreon/login`, 2000);
    const loggedIn = await evaluate(cdp, "!location.pathname.includes('login')");
    if (loggedIn) return;
    // the React login page can take a while to render its inputs
    for (let i = 0; i < 60; i++) {
        if (await evaluate(cdp, "!!document.querySelector('input[type=password]')").catch(() => false)) break;
        await sleep(500);
    }
    await evaluate(cdp, `(async () => {
        const setVal = (el, v) => {
            const proto = Object.getPrototypeOf(el);
            Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        };
        const u = document.querySelector('input[name=alias], input[aria-label*="Alias" i], input[type=text]');
        const p = document.querySelector('input[type=password]');
        setVal(u, ${JSON.stringify(USER)});
        setVal(p, ${JSON.stringify(PASS)});
        await new Promise(r => setTimeout(r, 300));
        (document.querySelector('button[type=submit]') || document.querySelector('button')).click();
    })()`);
    for (let i = 0; i < 50; i++) {
        await sleep(300);
        if (await evaluate(cdp, "!location.pathname.includes('login')").catch(() => false)) break;
    }
    await sleep(1500);
}

/** JS that resolves the document to work on (legacy pages live inside iframe#main-content). */
const DOC = (frame) => frame === false
    ? "document"
    : "((() => { const f = document.querySelector('iframe#main-content'); try { return (f && f.contentDocument && f.contentDocument.body) ? f.contentDocument : document; } catch { return document; } })())";

function findExpr(doc, m) {
    const nth = m.nth ?? 0;
    if (m.text) {
        return `(() => { const els = [...${doc}.querySelectorAll(${JSON.stringify(m.sel ?? "*")})]
            .filter(e => (e.innerText || e.value || e.title || '').trim().toLowerCase().includes(${JSON.stringify(m.text.toLowerCase())}));
            // prefer the deepest match
            const deep = els.filter(e => !els.some(o => o !== e && e.contains(o)));
            return deep[${nth}] ?? null; })()`;
    }
    return `(${doc}.querySelectorAll(${JSON.stringify(m.sel)})[${nth}] ?? null)`;
}

async function runAction(cdp, spec, a) {
    const doc = DOC(spec.frame);
    if (a.wait) return sleep(a.wait);
    if (a.click) {
        const target = typeof a.click === "string" ? { sel: a.click } : a.click;
        const ok = await evaluate(cdp, `(() => { const e = ${findExpr(doc, target)}; if (!e) return false; e.scrollIntoView({block:'center'}); e.click(); return true; })()`);
        if (!ok) console.warn(`  ! click target not found: ${JSON.stringify(a.click)}`);
        return sleep(a.after ?? 1200);
    }
    if (a.type) {
        const [sel, text] = a.type;
        await evaluate(cdp, `(() => { const e = ${doc}.querySelector(${JSON.stringify(sel)}); if (!e) return;
            const proto = Object.getPrototypeOf(e); Object.getOwnPropertyDescriptor(proto,'value').set.call(e, ${JSON.stringify(text)});
            e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); })()`);
        return sleep(a.after ?? 800);
    }
    if (a.eval) {
        await evaluate(cdp, `(() => { const doc = ${doc}; ${a.eval} })()`);
        return sleep(a.after ?? 800);
    }
    if (a.scroll) {
        const target = typeof a.scroll === "string" ? { sel: a.scroll } : a.scroll;
        await evaluate(cdp, `(() => { const e = ${findExpr(doc, target)}; if (e) e.scrollIntoView({block:'start'}); })()`);
        return sleep(a.after ?? 600);
    }
    if (a.goto) return navigate(cdp, a.goto.startsWith("http") ? a.goto : BASE + a.goto, a.after ?? 2500);
}

async function annotate(cdp, spec) {
    const markers = spec.markers ?? [];
    if (!markers.length) return [];
    const doc = DOC(spec.frame);
    const highlight = spec.highlight ?? true;
    // Compute target rects in top-level coordinates and draw overlay in top document.
    const expr = `(() => {
        const doc = ${doc};
        const frameEl = doc === document ? null : document.querySelector('iframe#main-content');
        const off = frameEl ? frameEl.getBoundingClientRect() : {left:0, top:0};
        const COLOR = ${JSON.stringify(spec.color ?? "#8B0000")};
        const layer = document.createElement('div');
        layer.id = '__ivx_markers';
        layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483647';
        document.body.appendChild(layer);
        const missing = [];
        const ms = ${JSON.stringify(markers)};
        const finders = [${markers.map((m) => `() => ${findExpr("doc", m)}`).join(",")}];
        ms.forEach((m, i) => {
            const el = finders[i]();
            if (!el) { missing.push(m.n); return; }
            const r = el.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) { missing.push(m.n + ' (hidden)'); return; }
            const x = r.left + off.left, y = r.top + off.top;
            if (y > innerHeight || y + r.height < 0 || x > innerWidth) { missing.push(m.n + ' (off-screen: scroll first or enlarge height)'); return; }
            if (${highlight} && m.box !== false) {
                const b = document.createElement('div');
                b.style.cssText = 'position:fixed;border:2px solid ' + COLOR + ';border-radius:4px;' +
                    'left:' + (x - 3) + 'px;top:' + (y - 3) + 'px;width:' + (r.width + 2) + 'px;height:' + (r.height + 2) + 'px';
                layer.appendChild(b);
            }
            const size = 24;
            let cx, cy;
            const pos = m.pos ?? 'left';
            if (pos === 'left') { cx = x - size - 6; cy = y + r.height / 2 - size / 2; }
            else if (pos === 'right') { cx = x + r.width + 6; cy = y + r.height / 2 - size / 2; }
            else if (pos === 'top') { cx = x + r.width / 2 - size / 2; cy = y - size - 6; }
            else if (pos === 'bottom') { cx = x + r.width / 2 - size / 2; cy = y + r.height + 6; }
            else if (pos === 'top-left') { cx = x - size / 2; cy = y - size / 2; }
            else if (pos === 'top-right') { cx = x + r.width - size / 2; cy = y - size / 2; }
            else if (pos === 'inside-left') { cx = x + 4; cy = y + r.height / 2 - size / 2; }
            else if (pos === 'inside-right') { cx = x + r.width - size - 4; cy = y + r.height / 2 - size / 2; }
            else { cx = x + r.width / 2 - size / 2; cy = y + r.height / 2 - size / 2; }
            cx += m.dx ?? 0; cy += m.dy ?? 0;
            cx = Math.max(2, Math.min(innerWidth - size - 2, cx));
            cy = Math.max(2, Math.min(innerHeight - size - 2, cy));
            const c = document.createElement('div');
            c.textContent = m.n;
            c.style.cssText = 'position:fixed;width:' + size + 'px;height:' + size + 'px;border-radius:50%;' +
                'background:' + COLOR + ';color:#fff;font:bold 14px/24px Arial,sans-serif;text-align:center;' +
                'box-shadow:0 0 0 2px #fff,0 1px 4px rgba(0,0,0,.5);left:' + cx + 'px;top:' + cy + 'px';
            layer.appendChild(c);
        });
        return missing;
    })()`;
    return evaluate(cdp, expr);
}

async function shoot(cdp, spec) {
    const width = spec.width ?? 1600, height = spec.height ?? 900;
    await cdp.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
    // the docs use light screenshots: don't let a dark OS/browser preference switch the UI theme
    await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: spec.colorScheme ?? "light" }] });
    const url = /^(https?|file):/.test(spec.url) ? spec.url : BASE + spec.url;
    await navigate(cdp, url, spec.wait ?? 3500);
    for (const a of spec.actions ?? []) await runAction(cdp, spec, a);
    const missing = await annotate(cdp, spec);
    if (missing.length) console.warn(`  ! markers not placed (selector not found): ${missing.join(", ")}`);
    await sleep(300);
    const params = { format: "png", captureBeyondViewport: !!spec.fullPage };
    if (spec.clip) {
        let clip = spec.clip;
        if (typeof clip === "string") {
            clip = await evaluate(cdp, `(() => { const doc = ${DOC(spec.frame)}; const e = doc.querySelector(${JSON.stringify(clip)});
                if (!e) return null; const f = doc === document ? {left:0,top:0} : document.querySelector('iframe#main-content').getBoundingClientRect();
                const r = e.getBoundingClientRect(); const p = ${spec.clipPadding ?? 36};
                return {x: Math.max(0, r.left + f.left - p), y: Math.max(0, r.top + f.top - p), width: r.width + 2*p, height: r.height + 2*p}; })()`);
        }
        if (clip) params.clip = { ...clip, scale: 1 };
    }
    const { data } = await cdp.send("Page.captureScreenshot", params);
    mkdirSync(dirname(spec.out), { recursive: true });
    writeFileSync(spec.out, Buffer.from(data, "base64"));
    console.log(`  saved ${spec.out}`);
}

const specs = process.argv.slice(2).flatMap((f) => {
    const j = JSON.parse(readFileSync(f, "utf8"));
    return Array.isArray(j) ? j : [j];
});
if (!specs.length) { console.error("usage: shoot.mjs <spec.json>..."); process.exit(1); }

const { proc, wsUrl, profile } = await launch();
try {
    const cdp = await connect(wsUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    if (specs.some((s) => !/^(file:|https?:\/\/(localhost|127\.0\.0\.1))/.test(s.url))) await login(cdp);
    for (const s of specs) {
        console.log(`> ${s.url}`);
        try { await shoot(cdp, s); } catch (e) { console.error(`  ! failed: ${e.message}`); }
    }
    cdp.ws.close();
} finally {
    proc.kill();
    await sleep(1000);
    try { rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch { /* best effort */ }
}
