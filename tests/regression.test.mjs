import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("native page pinch-zoom: universe canvas keeps pan-y pinch-zoom", () => {
  const src = read("src/React/LanguageUniverse.tsx");
  assert.match(src, /canvas\.style\.touchAction\s*=\s*"pan-y pinch-zoom"/);
});

test("no global touch-action suppression anywhere in styles or components", () => {
  const out = execSync(
    'grep -rn "touch-action: none\\|touchAction = \\"none\\"" src/ || true',
    { encoding: "utf8" },
  );
  assert.equal(out.trim(), "");
});

test("page backdrop is gone and the home brain box runs the full scene", () => {
  const out = execSync(
    'grep -rln "PageBackdrop" src/ || true',
    { encoding: "utf8" },
  ).trim();
  assert.equal(out, "");
  const home = read("src/components/home.astro");
  assert.match(home, /<LanguageUniverse client:load \/>/);
  const index = read("src/pages/index.astro");
  assert.doesNotMatch(index, /languageUniverse/);
});

test("letter-glitch canvas honors prefers-reduced-motion", () => {
  const src = read("src/React/LetterGlitch.tsx");
  assert.match(src, /prefers-reduced-motion:\s*reduce/);
});

test("social/meta assets exist and are wired", () => {
  assert.ok(existsSync(new URL("../public/og-image.png", import.meta.url)));
  assert.ok(existsSync(new URL("../public/apple-touch-icon.png", import.meta.url)));
  assert.match(read("public/robots.txt"), /Sitemap: https:\/\/izdrail\.com\/sitemap\.xml/);
  const layout = read("src/layouts/Layout.astro");
  assert.match(layout, /rel="alternate"[^>]*application\/rss\+xml/);
  assert.match(layout, /name="theme-color"/);
});

test("keyboard access: skip link, main landmark, nav aria-current, mode aria-pressed", () => {
  assert.match(read("src/layouts/Layout.astro"), /Skip to content/);
  assert.match(read("src/pages/index.astro"), /id="main-content"/);
  assert.match(read("src/components/nav.astro"), /aria-current=/);
  const uni = read("src/React/LanguageUniverse.tsx");
  assert.match(uni, /aria-pressed=\{mode === m\.id\}/);
});

test("3D scene respects prefers-reduced-motion", () => {
  const src = read("src/React/LanguageUniverse.tsx");
  assert.match(src, /prefers-reduced-motion:\s*reduce/);
  assert.match(src, /const k = reducedMotion \? 1 :/);
});

test("3D scene is keyboard operable without trapping page keys", () => {
  const src = read("src/React/LanguageUniverse.tsx");
  assert.match(src, /tabIndex=\{decorative \? undefined : 0\}/);
  assert.match(src, /onKeyDown=/);
  assert.match(src, /nudge:/);
});

test("skip link target can actually receive focus", () => {
  for (const page of [
    "src/pages/index.astro",
    "src/pages/chat.astro",
    "src/pages/404.astro",
    "src/pages/privacy.astro",
    "src/pages/terms.astro",
    "src/pages/blog/index.astro",
    "src/pages/blog/[...slug].astro",
  ]) {
    assert.match(read(page), /id="main-content" tabindex="-1"/, page);
  }
});

test("chat buttons get a visible keyboard focus ring", () => {
  assert.match(
    read("src/styles/chat.css"),
    /button:focus-visible[\s\S]*outline: 2px solid var\(--chat-sec\)/,
  );
});

test("smooth-scroll hijack does not swallow the skip link", () => {
  assert.match(
    read("src/components/nav.astro"),
    /a\[href\^="#":\]:not\(\[href="#main-content"\]\)/.source
      ? /:not\(\[href="#main-content"\]\)/ : /never/,
  );
});

test("blog sitemap excludes drafts by construction", () => {
  const sm = read("src/pages/sitemap.xml.ts");
  assert.match(sm, /!data\.draft/);
  const rss = read("src/pages/rss.xml.ts");
  assert.match(rss, /!data\.draft/);
});

test("every keyboard-focusable element gets a visible focus ring by default", () => {
  const layout = read("src/layouts/Layout.astro");
  assert.match(
    layout,
    /a:focus-visible,[\s\S]*button:focus-visible[\s\S]*outline:\s*2px solid var\(--sec\)/,
  );
});

test("Escape closes the language detail card", () => {
  const src = read("src/React/LanguageUniverse.tsx");
  assert.match(src, /e\.key === "Escape"\) setSelected\(null\)/);
});


test("izdrail About section contains Stefan's supplied copy verbatim", () => {
  const about = read("src/components/about.astro");
  assert.match(about, /id="about"/);
  assert.match(
    about.replace(/\s+/g, " "),
    /I am super passionate about my work and I seek to make creative and innovative software solutions that are easy to maintain, amazingly user friendly, accurately meet requirements and perform at their best efficiency\. And to do all this while maintaining healthy work relationships with my team and my other colleagues\./,
  );
});


test("Gravity Editor has one real development screenshot and the correct source link", () => {
  const src = read("src/components/projects.astro");
  assert.equal((src.match(/title: "Gravity Editor"/g) || []).length, 1);
  assert.match(src, /link: "\/projects\/gravity-editor\/"/);
  assert.match(src, /synthetic PHP project/);
  assert.match(src, /imageAlt/);
  assert.match(src, /object-contain/);
  const image = readFileSync(new URL("../public/project-gravity-editor-preview.webp", import.meta.url));
  assert.equal(image.toString("ascii", 0, 4), "RIFF");
  assert.equal(image.toString("ascii", 8, 12), "WEBP");
});


test("Energy Tracker preview has public detail route and no private source or broken-domain CTA", () => {
  const cards = read("src/components/projects.astro");
  const detail = read("src/pages/projects/energy-tracker.astro");
  assert.match(cards, /link: "\/projects\/energy-tracker\/"/);
  assert.match(detail, /PREVIEW: simulated sensors, not hardware readings/);
  assert.match(detail, /Real-hardware accuracy has not yet been validated/);
  assert.doesNotMatch(cards + detail, /github\.com\/izdrail\/energy\.izdrail\.com|https?:\/\/energy\.izdrail\.com/);
  assert.ok(existsSync(new URL("../public/project-energy-tracker-preview.webp", import.meta.url)));
});


test("Gravity Editor detail page has four real previews and the public source link", () => {
  const src = read("src/pages/projects/gravity-editor.astro");
  assert.match(src, /PREVIEW: real editor, synthetic projects/);
  assert.match(src, /simulated chat endpoint/);
  assert.match(src, /https:\/\/github\.com\/izdrail\/editor\.izdrail\.com/);
  assert.match(src, /not a new binary release/);
  for (const name of ["php-constructor-completion", "php-auto-import", "ai-chat-streaming", "debug-settings"]) {
    assert.ok(src.includes(name + ".webp"));
    assert.ok(existsSync(new URL(`../public/projects/gravity-editor/${name}.webp`, import.meta.url)));
  }
});


test("homepage keeps all approved certifications and its original project and booking destinations", () => {
  const about = read("src/components/about.astro");
  assert.match(about, /id="certifications"/);
  const labels = [...about.matchAll(/<li\s*>([\s\S]*?)<\/li>/g)].map(([, label]) =>
    label.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
  );
  assert.deepEqual(labels, [
    "UiPath RPA Developer Advanced Certification",
    "SAP IRPA",
    "S/4HANA Sourcing and Procurement",
    "SAP FIORI UX",
    "AWS Architect",
    "GCP Architect",
  ]);
  assert.match(read("src/components/home.astro"), /href="#projects"/);
  assert.match(read("src/components/contact.astro"), /href="https:\/\/calendly\.com\/laravelagency"/);
});


test("homepage art is local and decorative; the language explorer is still a hydrated component", () => {
  for (const [component, filename] of [["home", "laptop"], ["about", "dev"], ["contact", "mail"]]) {
    const src = read(`src/components/${component}.astro`);
    assert.match(src, new RegExp(`<img\\s+src="/portfolio/${filename}\\.webp"[^>]*alt=""`));
    const image = readFileSync(new URL(`../public/portfolio/${filename}.webp`, import.meta.url));
    assert.equal(image.toString("ascii", 8, 12), "WEBP");
    assert.ok(image.byteLength < 70 * 1024, `${filename} stays under 70 KiB`);
  }
  const home = read("src/components/home.astro");
  assert.match(home, /<div class="brainframe">\s*<LanguageUniverse client:load \/>/);
  assert.match(read("src/React/LanguageUniverse.tsx"), /<LetterGlitch/);
  assert.match(read("src/React/SkillsList.tsx"), /aria-expanded=\{expanded\}/);
});
