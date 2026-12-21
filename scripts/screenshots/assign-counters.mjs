#!/usr/bin/env node
/**
 * Works out which <ImageCounter> references belong to which screenshot on a page.
 *
 * Rules (per page, in document order):
 *  - counters between two images belong to the previous image, unless the numbering
 *    restarts at 1 (then that counter and the following ones belong to the next image)
 *    or a heading lies between the previous image and the counter (then: next image);
 *  - counters before the first image belong to the first image;
 *  - an explicit `img={k}` prop (1-based index of the image on the page) overrides the rules.
 *
 * Usage: node scripts/screenshots/assign-counters.mjs <file.md(x)>...  → JSON on stdout
 */
import { readFileSync } from "node:fs";

const IMG = /!\[[^\]]*\]\(([^)\s]+\.(?:png|jpe?g|gif))\)/gi;
const IC = /<ImageCounter\b([^>]*?)\/>/g;
const HEADING = /^#{1,6} /m;

export function analyse(text) {
    const toks = [];
    for (const m of text.matchAll(IMG)) toks.push({ k: "img", at: m.index, end: m.index + m[0].length, path: m[1], raw: m[0] });
    for (const m of text.matchAll(IC)) {
        const num = Number(m[1].match(/num=\{(\d+)\}/)?.[1] ?? m[1].match(/>\s*(\d+)/)?.[1] ?? NaN);
        const img = m[1].match(/img=\{(\d+)\}/)?.[1];
        toks.push({ k: "ic", at: m.index, end: m.index + m[0].length, num, img: img ? Number(img) : undefined, raw: m[0] });
    }
    toks.sort((a, b) => a.at - b.at);
    const imgs = toks.filter((t) => t.k === "img");
    imgs.forEach((t, i) => { t.idx = i; t.counters = []; });
    let prevImg = null, lastNum = null, pending = [];
    const headingBetween = (a, b) => HEADING.test(text.slice(a, b));
    // "click the <IC 1> button" inside a step whose screenshot follows directly (indented or next line)
    const attachedToNext = (t) => {
        const lineStart = text.lastIndexOf("\n", t.at) + 1;
        const before = text.slice(lineStart, t.at);
        if (/^\s*(?:[-*]|\d+\.)?\s*$/.test(before)) return false; // definition style: "- <IC n> **Field**"
        const next = imgs.find((i) => i.at > t.at);
        if (!next) return false;
        const between = text.slice(t.end, next.at);
        if (HEADING.test(between) || /\n\s*(?:[-*]|\d+\.)\s/.test(between) || /:::/.test(between)) return false;
        if ((between.match(/\n\s*\n/g) ?? []).length > 1) return false;
        // only when the screenshot is part of the same step (indented) or introduced by "...:"
        const imgLine = text.slice(text.lastIndexOf("\n", next.at) + 1, next.at);
        return /^\s+$/.test(imgLine) || /:\s*$/.test(between.replace(/\s+$/, "").split("\n").filter((l) => l.trim()).pop() ?? "");
    };
    for (const t of toks) {
        if (t.k === "img") {
            for (const c of pending) { c.owner = t.idx; t.counters.push(c); }
            pending = [];
            prevImg = t; lastNum = null;
            continue;
        }
        if (t.img !== undefined) { const o = imgs[t.img - 1]; if (o) { t.owner = o.idx; o.counters.push(t); } continue; }
        const restart = lastNum !== null && lastNum > 1 && t.num === 1;
        // a fresh "1" after a heading with no counters yet for the previous image: pick the nearer image
        let freshNearNext = false;
        if (lastNum === null && t.num === 1 && prevImg && headingBetween(prevImg.end, t.at)) {
            const next = imgs.find((i) => i.at > t.at);
            freshNearNext = !!next && (next.at - t.end) < (t.at - prevImg.end);
        }
        if (!prevImg || pending.length || restart || freshNearNext || attachedToNext(t)) {
            pending.push(t);
        } else {
            t.owner = prevImg.idx; prevImg.counters.push(t); lastNum = t.num;
        }
    }
    // counters after the last image with nothing following: give them to the last image
    for (const c of pending) if (prevImg) { c.owner = prevImg.idx; prevImg.counters.push(c); }
    return { toks, imgs };
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const out = {};
    for (const f of process.argv.slice(2)) {
        const { imgs } = analyse(readFileSync(f, "utf8"));
        out[f] = imgs.filter((i) => i.counters.length).map((i) => ({ idx: i.idx, path: i.path, nums: i.counters.map((c) => c.num) }));
    }
    console.log(JSON.stringify(out, null, 1));
}
