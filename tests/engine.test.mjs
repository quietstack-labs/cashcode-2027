import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { QUESTIONS, ARCHETYPES, evaluateAnswers, computeSynergy } from "../site/engine.js";
import { CONFIG } from "../site/config.js";

test("questions and archetypes integrity", () => {
  assert.equal(QUESTIONS.length, 8);
  assert.equal(ARCHETYPES.length, 8);
  for (const q of QUESTIONS) {
    assert.ok(q.en && q.ko, `Question ${q.id} bilingual`);
    assert.equal(q.options.length, 3);
  }
  for (const a of ARCHETYPES) {
    assert.ok(a.en.name && a.ko.name);
    assert.equal(a.en.first1k.length, 3);
    assert.equal(a.ko.first1k.length, 3);
    assert.ok(CONFIG.liveBundles[a.bundleKey], `Bundle exists for ${a.id}`);
  }
});

test("all 8 archetypes are reachable across option combinations", () => {
  const reached = new Set();
  const keys = QUESTIONS.map((q) => q.id);
  const opts = ["a", "b", "c"];
  // Enumerate all 3^8 = 6561 combinations
  for (let n = 0; n < 6561; n++) {
    let x = n;
    const answers = {};
    for (let i = 0; i < 8; i++) {
      answers[keys[i]] = opts[x % 3];
      x = Math.floor(x / 3);
    }
    const res = evaluateAnswers(answers);
    reached.add(res.archetype.id);
    if (reached.size === 8) break;
  }
  assert.equal(reached.size, 8, `Expected all 8 archetypes reachable, got: ${[...reached].join(", ")}`);
});

test("evaluateAnswers produces bounded metrics and valid bands", () => {
  const res = evaluateAnswers({ q1: "a", q2: "a", q3: "b", q4: "a", q5: "a", q6: "a", q7: "b", q8: "a" });
  assert.ok(res.leverageIndex >= 42 && res.leverageIndex <= 98);
  assert.ok(res.monthlyBandUsd.low >= 400);
  assert.ok(res.monthlyBandUsd.high > res.monthlyBandUsd.low);
  assert.ok(res.monthlyBandKrwMan.high > res.monthlyBandKrwMan.low);
});

test("computeSynergy handles distinct and identical pairs", () => {
  const best = computeSynergy("ghost-architect", "signal-storyteller");
  assert.ok(best.score >= 90 && best.score <= 99);
  const same = computeSynergy("ghost-architect", "ghost-architect");
  assert.equal(same.score, 76);
});

test("config live bundles all include CYBER40 and valid Gumroad URLs", () => {
  for (const [k, b] of Object.entries(CONFIG.liveBundles)) {
    assert.match(b.url, /^https:\/\/quietstacklabs\.gumroad\.com\/l\/.+\?offer_code=CYBER40$/, `Valid URL for ${k}`);
  }
  assert.equal(CONFIG.dedicatedKitUrl, "https://quietstacklabs.gumroad.com/l/cashcode-2027?offer_code=CYBER40");
  assert.equal(CONFIG.starterKitUrl, "https://quietstacklabs.gumroad.com/l/cashcode-starter-2027");
});

test("EXP-03 Peek-Inside Kit Preview, Dual CTA, Umami events & brand separation", () => {
  const html = fs.readFileSync(path.join(process.cwd(), "site", "index.html"), "utf8");
  const js = fs.readFileSync(path.join(process.cwd(), "site", "app.js"), "utf8");
  assert.ok(html.includes('id="peek-inside-section"'), "Peek-Inside section exists");
  assert.ok(html.includes('data-peek-tab="calc"') && html.includes('data-peek-tab="sheet"') && html.includes('data-peek-tab="scripts"'), "All 3 preview tabs exist");
  assert.ok(html.includes('data-umami-event="starter-click"'), "Umami starter-click tracked");
  assert.ok(html.includes('data-umami-event="gumroad-click"'), "Umami gumroad-click tracked");
  assert.ok(html.includes("quietstacklabs.gumroad.com/l/cashcode-starter-2027"), "Starter Kit CTA URL present");
  assert.ok(html.includes("quietstacklabs.gumroad.com/l/cashcode-2027?offer_code=CYBER40"), "Full Kit CYBER40 CTA URL present");
  assert.ok(html.includes("$7.20") && html.includes("$0+"), "Dual pricing ($0+ and $7.20) shown");
  const combined = (html + "\n" + js).toLowerCase();
  for (const forbidden of ["cipherhouse", "crypto", "usdc", "x402", "bitcoin", "ethereum", "web3"]) {
    assert.ok(!combined.includes(forbidden), `Brand separation violation: found ${forbidden}`);
  }
});
