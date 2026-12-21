# Documentation style guide & screenshot tools

Guidelines for writing the i-Vertix monitoring documentation (current version:
`monitoring_versioned_docs/version-26.10/`) and the helper scripts in this folder that produce
annotated screenshots. The NetFlow pages (`netflow/netflow-setup.mdx`, `netflow/netflow-live-flows.mdx`)
are the reference for the target style.

## Contents

- [Writing rules](#writing-rules)
- [Components](#components)
- [Page structure](#page-structure)
- [Screenshots](#screenshots)
- [Tools](#tools)
- [Checks before committing](#checks-before-committing)

## Writing rules

- Only edit the version you are working on; older versions stay as they are.
- Do not rename/move files or change the front-matter `id`/`slug` of an existing page without
  keeping its URL (sidebars and external links depend on them). If a page must move, keep the old
  URL with a `slug:` in the front matter and update all inbound links (see the cloud discovery split).
- Do not invent features. Every UI label, menu path, field name and behaviour must be verified in the
  live UI or taken from existing, still valid documentation. If something cannot be verified, keep
  the wording generic or leave it out.
- Prose branding: write **i-Vertix** or "the monitoring interface", not "Centreon". Keep "Centreon"
  only where it is a literal UI label or a package/service/file/command name (`centreon-engine`,
  `centreon-broker`, `/etc/centreon`, `gorgoned`, …).
- `.md` files are parsed as MDX: imports and JSX work in `.md` too. Escape `<` as `&lt;` and
  `{` / `}` in prose; keep code in fenced code blocks with a language (`bash`, `ini`, `json`, `yaml`, `sql`).

## Components

Import paths are relative: one `../` per folder level below the version folder, plus two.

```mdx
import Breadcrumb from "../../../../src/components/Breadcrumb";      // file in version-26.10/<a>/<b>/
import ImageCounter from "../../../../src/components/ImageCounter";
import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
```

| Use | Syntax |
| --- | --- |
| Menu path (never `**A > B > C**`) | `<Breadcrumb crumbs={["Configuration", "Hosts", "Hosts"]} />` |
| Callout to a numbered marker in a screenshot | `<ImageCounter num={3} disableMargin />` |
| Callout for the 2nd, 3rd, … screenshot of a page | `<ImageCounter color="#1F5FA8" num={3} disableMargin />` (see [colours](#marker-colours)) |
| Optional / long content (requirements, ports, field reference, troubleshooting, examples) | `<details><summary>Title</summary> … </details>` (blank line after `<summary>` and before `</details>`) |
| Alternatives (GUI vs CLI, object types) | `<Tabs queryString="…"><TabItem value="x" label="X">…</TabItem></Tabs>` |
| Admonitions | `:::note`, `:::tip[Title]`, `:::info`, `:::warning[Title]`, `:::danger[Title]` (blank line after the opening and before the closing `:::`) |

Admonition meaning: **warning** = can break monitoring or lose data, **danger** = destructive or
irreversible, **tip** = best practice, **note** = side information, **info** = context such as
"changes only apply after [exporting the configuration](../monitoring-resources/export-configuration.mdx)".

Small icons inside running text (`click the ![x](icon.png) icon`) are sized to the text line
automatically by `plugins/remark-inline-icons.js` (images ≤ 64 px that share a line with text);
nothing to do in the Markdown.

## Page structure

1. Front matter, imports.
2. A top-of-page `<Breadcrumb>` when the page documents one specific UI page.
3. A 1–3 sentence intro: what it is and why you would use it.
4. Sections following the workflow: prerequisites → steps → reference → troubleshooting.
5. Numbered steps for procedures. Every form field documented, either with an annotated screenshot
   plus an `ImageCounter` list, or with a table (`Field | Description | Default`) in `<details>` for
   the long tail.
6. Relative links to related pages (`./x.md`, `../y/z.mdx`, keep the target's extension).
7. Optional *Troubleshooting* section with one `<details>` per problem.

Typical screenshot block:

```mdx
![Host form](../../assets/monitoring-resources/hosts/host-form-basic-information.png)

- <ImageCounter num={1} disableMargin /> **Name**: the host name used …
- <ImageCounter num={2} disableMargin /> **Alias**: …
```

## Screenshots

- Take them from a test system only. Browse and open forms freely, but never click Save, Delete,
  Apply, Export, Deploy, Install/Update or anything else that changes state. Values typed into a form
  or replaced in the DOM for a screenshot are fine as long as nothing is submitted.
- Numbers in the text must match the markers in the image. View every generated PNG before using it.
- Save new images under `assets/<topic>/` with descriptive kebab-case names. Do not overwrite images
  that other pages may use.
- **Privacy:** never show real customer data, personal names, internal company domains or junk test
  names. Replace them in the DOM before the markers are drawn, using consistent example values:

  | Instead of | Use |
  | --- | --- |
  | test pollers (`asdf`, `1231…`) | `poller-01`, `poller-02` |
  | users / contacts | `jdoe` / John Doe / `jdoe@example.com` |
  | company e-mail domains | `example.com` |
  | test groups / ACL names | `Network team` |
  | hosts | `router-01`, `switch-01`, `ap-05` |
  | appliance hostname in terminal shots | `ivertix-central` |

- Runtime views (Resources Status, graphs, event logs, detail panels) need live monitoring data;
  do not commit empty screenshots of them.

### Marker colours

On a page with more than one numbered screenshot, every screenshot gets its own marker colour, and the
`ImageCounter`s that refer to it carry the same `color`. The first numbered screenshot of a page uses
the default red; the following ones cycle through the palette:

| # | Name | Hex |
| --- | --- | --- |
| 1 | red (default) | `#8B0000` |
| 2 | blue | `#1F5FA8` |
| 3 | green | `#2E7D32` |
| 4 | purple | `#6A1B9A` |
| 5 | orange | `#B45309` |
| 6 | teal | `#00796B` |

### Missing screenshots

When a screenshot cannot be produced yet, write the text as if it existed (ImageCounter list
included), keep the current image (or none), and put a comment directly above the image line:

```mdx
{/* TODO-SCREENSHOT: assets/<topic>/<new-name>.png — <what must be visible>; markers: 1=…, 2=…; marker color #1F5FA8 (blue) */}
```

List all open ones with `grep -rn "TODO-SCREENSHOT" monitoring_versioned_docs/version-26.10`.
After adding the screenshot, point the image line at the new file and delete the comment.

## Tools

All scripts run from the repository root with Node.js and use the system Chromium
(`CHROME` env var to override). They have no npm dependencies, except `term.mjs`.

### `shoot.mjs`: annotated web UI screenshots

```bash
node scripts/screenshots/shoot.mjs spec.json [more.json …]
```

Logs into the monitoring web UI once, then for each spec opens the URL, runs actions, draws numbered
markers (same look as `<ImageCounter>`) with an outline around each target and saves a PNG. Legacy
pages (`/centreon/main.php?p=…`) render inside `iframe#main-content`; selectors are resolved inside
it automatically. `file://` and `localhost` URLs are opened without logging in (for terminal HTML
and local docs previews).

```json
{
  "url": "/centreon/main.php?p=60101",
  "out": "monitoring_versioned_docs/version-26.10/assets/monitoring-resources/hosts/host-list.png",
  "width": 1600, "height": 900, "wait": 3500,
  "color": "#1F5FA8",
  "actions": [
    {"type": ["input[name=searchH]", "sw-0001"]},
    {"eval": "doc.querySelectorAll('td').forEach(td => td.textContent = td.textContent.replace('asdf', 'poller-01'))"},
    {"click": {"sel": "button", "text": "Search"}}
  ],
  "markers": [
    {"n": 1, "sel": "input[name=searchH]", "pos": "left"},
    {"n": 2, "sel": "td", "text": "Alias", "pos": "top"}
  ],
  "clip": "#main-content-wrapper"
}
```

Actions: `click`, `type`, `eval` (statements; `doc` is the page or iframe document), `scroll`,
`goto`, `wait`. Marker options: `sel`, `text`, `nth`, `pos` (`left`, `right`, `top`, `bottom`,
`top-left`, `top-right`, `inside-left`, `inside-right`, `center`), `dx`/`dy`, `box`. Markers on
hidden or off-screen elements are reported, not drawn. React pages may need a `wait` of 8–12 s.

Environment: `IVX_BASE` (default `https://192.168.56.101`), `IVX_USER`, `IVX_PASS`.

The docs use the **light** UI theme. The browser is forced to `prefers-color-scheme: light`
(`"colorScheme"` in a spec overrides it), but the monitoring interface also has a per-user theme
setting: make sure the screenshot user is set to the light theme, otherwise the shots come out dark.

### `term.mjs`: terminal / console screenshots

```bash
XTERM_MODULES=/path/to/node_modules node scripts/screenshots/term.mjs spec.json
node scripts/screenshots/shoot.mjs render.json   # url: file:///…/screen.html, clip: "#term"
```

Runs an `ssh -tt` session (default `root@192.168.56.101`, `IVX_SSH` to override), sends keystrokes,
emulates the terminal with xterm.js and writes the final screen as HTML; render it to PNG (with
markers) through `shoot.mjs`. Needs `@xterm/headless` and `@xterm/addon-serialize` installed
somewhere outside the repo (`npm i @xterm/headless@5.5.0 @xterm/addon-serialize@0.13.0`).

```json
{
  "out": "/tmp/menu.html", "cols": 100, "rows": 45,
  "steps": [{"send": "/opt/i-vertix/scripts/menu/i-vertix-menu.sh\r", "wait": 3500}],
  "replace": [["i-Vertix4-Central-dev1", "ivertix-central"]],
  "dropLines": ["^fd17:", "^192\\.168\\.56\\.101\\s*$"]
}
```

Only read and navigate: never confirm changes (passwords, network, SMTP, timezone, license),
restart services or send test mails. The i-Vertix menu ignores Ctrl-C; the session is closed at the
end of the capture.

### `recolor-counters.mjs`, `assign-counters.mjs`, `png.mjs`: marker colours

```bash
node scripts/screenshots/recolor-counters.mjs --dry <page.md(x)> …   # show the assignment
node scripts/screenshots/recolor-counters.mjs <page.md(x)> …         # apply
```

One-off migration that applied the [marker colours](#marker-colours) to existing pages:
`assign-counters.mjs` decides which `ImageCounter` belongs to which screenshot,
`recolor-counters.mjs` writes recoloured copies (`<name>-blue.png`, …) and adds the `color` props,
`png.mjs` is the dependency-free PNG codec used for it. The assignment is heuristic: always review
the `--dry` output, and note that re-running it overwrites hand-corrected colours. For new
screenshots, simply pass the right `color` to `shoot.mjs` instead.

## Checks before committing

```bash
# open screenshot TODOs
grep -rn "TODO-SCREENSHOT" monitoring_versioned_docs/version-26.10

# full build (reports MDX errors, broken links and broken anchors)
npx docusaurus build --out-dir /tmp/ivx-build
```

Remove images that are no longer referenced by any page of the version (they are tracked in git and
can be restored). After changing `monitoring_versioned_sidebars/<version>-sidebar.yaml`, regenerate the
JSON with `node scripts/build-sidebar.js --docs=monitoring --versioning=26.10`.
