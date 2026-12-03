/**
 * Minimal PNG codec (8-bit, non-interlaced: grey, RGB, palette, grey+alpha, RGBA) and
 * the marker recoloring used by recolor-counters.mjs. No dependencies besides zlib.
 */
import { inflateSync, deflateSync } from "node:zlib";

const SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const CRC_TABLE = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc32 = (buf) => { let c = -1; for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ -1) >>> 0; };

/** @returns {{width:number,height:number,data:Buffer}|null} RGBA pixels, or null if unsupported */
export function decodePng(buf) {
    if (!buf.subarray(0, 8).equals(SIG)) return null;
    let p = 8, w, h, depth, type, interlace, palette, trns; const idat = [];
    while (p < buf.length) {
        const len = buf.readUInt32BE(p), kind = buf.toString("ascii", p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + len);
        if (kind === "IHDR") { w = d.readUInt32BE(0); h = d.readUInt32BE(4); depth = d[8]; type = d[9]; interlace = d[12]; }
        else if (kind === "PLTE") palette = d;
        else if (kind === "tRNS") trns = d;
        else if (kind === "IDAT") idat.push(d);
        else if (kind === "IEND") break;
        p += 12 + len;
    }
    if (depth !== 8 || interlace) return null;
    const ch = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type];
    if (!ch) return null;
    const raw = inflateSync(Buffer.concat(idat)), stride = w * ch, out = Buffer.alloc(w * h * 4);
    let prev = Buffer.alloc(stride), cur = Buffer.alloc(stride);
    for (let y = 0; y < h; y++) {
        const f = raw[y * (stride + 1)], row = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
        for (let x = 0; x < stride; x++) {
            const a = x >= ch ? cur[x - ch] : 0, b = prev[x], c = x >= ch ? prev[x - ch] : 0;
            let v = row[x];
            if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
            else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
            cur[x] = v & 0xff;
        }
        for (let x = 0; x < w; x++) {
            const o = (y * w + x) * 4, i = x * ch;
            if (type === 0) { out[o] = out[o + 1] = out[o + 2] = cur[i]; out[o + 3] = 255; }
            else if (type === 2) { out[o] = cur[i]; out[o + 1] = cur[i + 1]; out[o + 2] = cur[i + 2]; out[o + 3] = 255; }
            else if (type === 3) { const k = cur[i]; out[o] = palette[k * 3]; out[o + 1] = palette[k * 3 + 1]; out[o + 2] = palette[k * 3 + 2]; out[o + 3] = trns && k < trns.length ? trns[k] : 255; }
            else if (type === 4) { out[o] = out[o + 1] = out[o + 2] = cur[i]; out[o + 3] = cur[i + 1]; }
            else { out[o] = cur[i]; out[o + 1] = cur[i + 1]; out[o + 2] = cur[i + 2]; out[o + 3] = cur[i + 3]; }
        }
        [prev, cur] = [cur, prev];
    }
    return { width: w, height: h, data: out };
}

export function encodePng({ width, height, data }) {
    const stride = width * 4, raw = Buffer.alloc((stride + 1) * height);
    for (let y = 0; y < height; y++) { raw[y * (stride + 1)] = 0; data.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride); }
    const chunk = (kind, d) => { const len = Buffer.alloc(4); len.writeUInt32BE(d.length); const kd = Buffer.concat([Buffer.from(kind, "ascii"), d]); const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(kd)); return Buffer.concat([len, kd, crc]); };
    const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
    return Buffer.concat([SIG, chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}

/** marker colour drawn by shoot.mjs / used by <ImageCounter> by default */
export const MARKER = [139, 0, 0];

/**
 * A pixel is treated as (anti-aliased) marker colour if it can be written as
 * a*MARKER + (1-a)*grey with a in (0.08, 1.06]: red channel exceeds green by up to ~139, green == blue.
 * Returns {a, g} or null.
 */
function markerMix(r, g, b) {
    if (Math.abs(g - b) > 6 || r <= g) return null;
    const a = (r - g) / MARKER[0];
    if (a < 0.08 || a > 1.06) return null;
    // (nearly) solid marker pixels must really be dark red, not e.g. a bright red/pink UI badge
    if (a > 0.9 && r > 165) return null;
    const base = a >= 0.995 ? 0 : g / (1 - a);
    if (base > 262) return null;
    return { a: Math.min(a, 1), g: Math.min(base, 255) };
}

/** count of (nearly) solid marker pixels — 0 means the image carries no numbered markers */
export function countMarkerPixels(img) {
    let n = 0; const d = img.data;
    for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 139) < 22 && d[i + 1] < 22 && d[i + 2] < 22) n++;
    return n;
}

/** replace marker colour (incl. anti-aliasing against neutral backgrounds) with `hex` */
export function recolor(img, hex) {
    const N = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); const d = img.data; let changed = 0;
    for (let i = 0; i < d.length; i += 4) {
        const m = markerMix(d[i], d[i + 1], d[i + 2]);
        if (!m) continue;
        for (let c = 0; c < 3; c++) d[i + c] = Math.round(m.a * N[c] + (1 - m.a) * m.g);
        changed++;
    }
    return changed;
}
