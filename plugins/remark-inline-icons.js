/**
 * remark plugin: marks small images that sit inside running text (e.g. "click the ![x](icon.png) icon")
 * with the class `ivx-inline-icon`, so CSS can size them to the text line instead of their
 * native pixel size. Images alone in a paragraph / table cell / list item are left untouched.
 *
 * Runs after Docusaurus' default remark plugins (add it to `remarkPlugins`), when images are
 * already MDX JSX `img` elements carrying `width`/`height` attributes.
 */
const MAX_ICON_PX = 64;
const CLASS = "ivx-inline-icon";

const isImg = (n) => n && ((n.type === "mdxJsxTextElement" && n.name === "img") || n.type === "image");
const attr = (n, name) => n.attributes?.find((a) => a.type === "mdxJsxAttribute" && a.name === name);
const numAttr = (n, name) => {
    const a = attr(n, name);
    if (!a) return undefined;
    const v = typeof a.value === "object" && a.value !== null ? a.value.value : a.value;
    const num = parseInt(v, 10);
    return Number.isNaN(num) ? undefined : num;
};
const hasText = (n) =>
    (n.type === "text" && n.value.trim() !== "") ||
    n.type === "inlineCode" || n.type === "strong" || n.type === "emphasis" || n.type === "link" ||
    (n.type === "mdxJsxTextElement" && n.name !== "img" && n.name !== "br");

function mark(node) {
    if (node.type === "image") {
        node.data = node.data || {};
        node.data.hProperties = { ...(node.data.hProperties || {}), className: CLASS };
        return;
    }
    const cls = attr(node, "className");
    if (!cls) node.attributes.push({ type: "mdxJsxAttribute", name: "className", value: CLASS });
    else if (typeof cls.value === "string" && !cls.value.split(/\s+/).includes(CLASS)) cls.value += ` ${CLASS}`;
}

function walk(node) {
    const kids = node.children;
    if (!kids) return;
    if (kids.some(isImg) && kids.some(hasText)) {
        for (const k of kids) {
            if (!isImg(k)) continue;
            const w = numAttr(k, "width"), h = numAttr(k, "height");
            if ((w !== undefined || h !== undefined) && Math.max(w ?? 0, h ?? 0) <= MAX_ICON_PX) mark(k);
        }
    }
    kids.forEach(walk);
}

module.exports = function remarkInlineIcons() {
    return (tree) => walk(tree);
};
