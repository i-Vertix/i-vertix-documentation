#!/usr/bin/env node
/**
 * Gives every numbered screenshot on a page its own marker color.
 *
 * For each page with at least two annotated screenshots, the n-th annotated image gets
 * PALETTE[n % PALETTE.length]. The image markers are recoloured into a copy
 * (`<name>-<colour>.png`, next to the original) and the <ImageCounter> references that
 * belong to that image get the matching `color` prop. Counter ownership comes from
 * assign-counters.mjs; counters attached to images without any markers are moved to the
 * nearest annotated image. Images below a TODO-SCREENSHOT comment count as annotated,
 * and the comment is extended with the marker color to use.
 *
 * Usage: node scripts/screenshots/recolor-counters.mjs [--dry] <file.md(x)>...
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, basename, extname } from "node:path";
import { analyse } from "./assign-counters.mjs";
import { decodePng, encodePng, countMarkerPixels, recolor } from "./png.mjs";

export const PALETTE = [
    { name: "red", hex: "#8B0000" },
    { name: "blue", hex: "#1F5FA8" },
    { name: "green", hex: "#2E7D32" },
    { name: "purple", hex: "#6A1B9A" },
    { name: "orange", hex: "#B45309" },
    { name: "teal", hex: "#00796B" },
];

const dry = process.argv.includes("--dry");
const files = process.argv.slice(2).filter((a) => a !== "--dry");
const imgCache = new Map();
const load = (p) => { if (!imgCache.has(p)) { let v = null; try { v = p.endsWith(".png") ? decodePng(readFileSync(p)) : null; } catch { v = null; } imgCache.set(p, v); } return imgCache.get(p); };

for (const file of files) {
    let text = readFileSync(file, "utf8");
    const { imgs } = analyse(text);
    for (const im of imgs) {
        im.abs = join(dirname(file), im.path);
        im.todo = /TODO-SCREENSHOT[^\n]*\*\/\}\s*$/.test(text.slice(Math.max(0, im.at - 600), im.at));
        const px = load(im.abs);
        im.decodable = !!px;
        im.hasMarkers = im.todo || !px || countMarkerPixels(px) >= 40;
    }
    // move counters away from images without markers
    for (const im of imgs) {
        if (im.hasMarkers || !im.counters.length) continue;
        const HEADING = /^#{1,6} /m;
        for (const c of im.counters) {
            const prev = [...imgs].reverse().find((o) => o.at < c.at && o.hasMarkers && o !== im);
            const next = imgs.find((o) => o.at > c.at && o.hasMarkers && o !== im);
            const prevSame = prev && !HEADING.test(text.slice(prev.end, c.at));
            const nextSame = next && !HEADING.test(text.slice(c.end, next.at));
            const target = prevSame ? prev : nextSame ? next : prev ?? next;
            if (!target) continue;
            c.owner = target.idx; target.counters.push(c);
        }
        im.counters = im.counters.filter((c) => c.owner === im.idx);
    }
    const annotated = imgs.filter((im) => im.counters.length);
    if (annotated.length < 2) continue;
    const edits = []; // {at, end, rep}
    annotated.forEach((im, i) => {
        const col = PALETTE[i % PALETTE.length];
        im.col = col;
        if (col.name !== "red") {
            if (im.decodable && !im.todo) {
                const ext = extname(im.path), out = im.path.slice(0, -ext.length) + `-${col.name}.png`;
                const absOut = join(dirname(file), out);
                if (!dry && !existsSync(absOut)) {
                    const px = decodePng(readFileSync(im.abs)); recolor(px, col.hex); writeFileSync(absOut, encodePng(px));
                }
                edits.push({ at: im.at, end: im.end, rep: im.raw.replace(im.path, out) });
            } else if (im.todo) {
                // the existing placeholder image keeps its look; tell the screenshot author which colour to use
                const start = text.lastIndexOf("{/* TODO-SCREENSHOT", im.at), cEnd = text.indexOf("*/}", start);
                if (start >= 0 && !text.slice(start, cEnd).includes("marker color")) edits.push({ at: cEnd, end: cEnd, rep: `; marker color ${col.hex} (${col.name}) `, keep: true });
            } else {
                console.warn(`  ! cannot recolour ${im.path} (not a supported PNG) — its counters stay red`);
                im.col = PALETTE[0];
            }
        }
        for (const c of im.counters) {
            let raw = c.raw.replace(/\s+color="[^"]*"/, "");
            if (im.col.name !== "red") raw = raw.replace("<ImageCounter", `<ImageCounter color="${im.col.hex}"`);
            if (raw !== c.raw) edits.push({ at: c.at, end: c.end, rep: raw });
        }
    });
    edits.sort((a, b) => b.at - a.at);
    for (const e of edits) text = text.slice(0, e.at) + e.rep + text.slice(e.end);
    console.log(`${file}`);
    for (const im of annotated) console.log(`   ${im.col.name.padEnd(6)} ${basename(im.path)} -> ${im.counters.sort((a, b) => a.at - b.at).map((c) => c.num).join(",")}${im.todo ? " (TODO)" : ""}`);
    if (!dry) writeFileSync(file, text);
}
