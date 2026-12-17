import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";

const read = path => readFileSync(path, "utf8");
const { codeTheme } = JSON.parse(read("theme.json"));
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.setContent(`
    <style>
      body { font: var(--text-base) var(--font-sans); }
      div { font: var(--diffs-font-size) var(--font-mono); }
    </style>
    <span id="ui">GitHub</span>
    <div id="source" class="flex flex-col" style="--diffs-font-size:12px">iiiiWWWW</div>
    <div id="diff" class="w-full max-w-full" style="--diffs-font-size:12px">diff</div>
  `);
  if (process.argv[2]) await page.addStyleTag({ content: read(process.argv[2]) });
  await page.addStyleTag({ content: read("theme.css") });
  const client = await page.context().newCDPSession(page);
  await client.send("DOM.enable");
  await client.send("CSS.enable");
  const { root } = await client.send("DOM.getDocument");
  for (const mode of ["light", "dark"]) {
    const syntax = JSON.parse(read(codeTheme[mode]));
    assert.equal(syntax.name, `github-${mode}-default`);
    assert.equal(syntax.type, mode);
    assert.equal(syntax.tokenColors.length, 49);
    const colors = await page.evaluate(mode => {
      document.documentElement.className = mode;
      const style = getComputedStyle(document.body);
      return ["canvas", "ink", "primary", "diff-added", "diff-removed"].map(
        key => style.getPropertyValue("--" + key).trim()
      );
    }, mode);
    assert.deepEqual(colors, mode === "dark"
      ? ["#0d1117", "#e6edf3", "#1f6feb", "#3fb950", "#f85149"]
      : ["#ffffff", "#1f2328", "#0969da", "#1a7f37", "#cf222e"]);
    assert.equal(syntax.colors["editor.background"], colors[0]);
    assert.equal(syntax.colors["editor.foreground"], colors[1]);
    for (const [selector, size] of [["#ui", 16], ["#source", 16], ["#diff", 15]]) {
      const actual = await page.locator(selector).evaluate(el => {
        const style = getComputedStyle(el);
        const ctx = document.createElement("canvas").getContext("2d");
        ctx.font = style.fontSize + " " + style.fontFamily;
        return [style.fontSize, ctx.measureText("i").width === ctx.measureText("W").width];
      });
      assert.deepEqual(actual, [size + "px", selector !== "#ui"]);
      const { nodeId } = await client.send("DOM.querySelector", { nodeId: root.nodeId, selector });
      const { fonts } = await client.send("CSS.getPlatformFontsForNode", { nodeId });
      assert.ok(fonts.length);
      console.log(mode, selector, size, fonts.map(font => font.familyName));
    }
  }
} finally {
  await browser.close();
}
