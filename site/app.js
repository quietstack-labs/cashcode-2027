import { CONFIG } from "./config.js";
import { QUESTIONS, ARCHETYPES, evaluateAnswers, computeSynergy } from "./engine.js";

const UI = {
  en: {
    edition: "EDITION 2027 · ZERO-CAPITAL LAB",
    kicker: "2027 SIDE-INCOME DIAGNOSTIC · 100% PRIVATE",
    heroTitle: "What kind of zero-capital income engine fits your brain?",
    heroLead: "Most people stay stuck at $0 because they copy a side-hustle model built for someone else's personality. Answer 8 sharp questions to reveal your Monetization Archetype, 90-day monthly ceiling, and a shareable editorial card — no signup, 100% in-browser.",
    pills: ["45 seconds · 8 questions", "8 Wealth Archetypes", "9:16 & 16:9 PNG Card", "2-Person Co-Build Synergy"],
    specHeading: "Dossier Output",
    specKeys: ["Archetype Code", "90-Day Band", "Startup Capital", "Privacy Mode"],
    qHint: "Select 1 option",
    back: "Back",
    next: "Next",
    reveal: "Reveal My CashCode",
    kpi1: "90-Day Monthly Ceiling",
    kpi2: "Leverage Index",
    kpi3: "Weekly Commitment",
    axesHeading: "Monetization DNA Profile",
    axisLabels: { build: "Asset Building", speed: "Cash Velocity", audience: "Audience Pull", leverage: "Scalable Leverage" },
    pathHeading: "Zero-Capital First-$1K Roadmap",
    trapLabel: "Money-Leak Trap: ",
    pitchHeading: "Ready-to-Post Offer Positioning",
    copyPitch: "Copy Offer Pitch",
    copySynergy: "Copy Co-Builder Compare Link",
    retake: "Retake Diagnostic",
    cardHeading: "Shareable Editorial Result Card (Privacy-Safe)",
    cardSub: "Export a crisp PNG for Instagram Stories, Threads, or X. Current income is never shown.",
    dlStory: "Download 9:16 Story PNG",
    dlWide: "Download 16:9 X/Threads PNG",
    offerBadge: "CYBER WEEK 40% OFF · CODE CYBER40 AUTO-APPLIED",
    offerTitle: "Turn your archetype into live revenue this weekend",
    offerSub: "Instant download playbooks, auto-calculating Excel/Sheets models, and ready-to-launch templates built by QuietStack Labs.",
    buyNow: "Get Instant Access →",
    recommended: "BEST MATCH FOR YOUR ARCHETYPE",
    copied: "Copied to clipboard",
    compareNotice: (name) => `Co-Builder Challenge active: Finish your 8 questions to score synergy with ${name}.`,
    synKicker: (score) => `CO-BUILDER SYNERGY · ${score}% MATCH`,
    hrsUnit: (h) => `${h} hrs / wk`,
  },
  ko: {
    edition: "2027 에디션 · 무자본 사이드인컴 랩",
    kicker: "2027 부업·수익 DNA 진단 · 100% 브라우저 비공개",
    heroTitle: "내 성향에 딱 맞는 무자본 제2수익 엔진은 무엇일까?",
    heroLead: "대부분의 부업이 0원에서 멈추는 이유는 남의 성향에 맞춘 모델을 억지로 따라 하기 때문입니다. 8개 질문(45초)으로 나의 수익화 아키타입, 90일 월 수익 상한선, 공유용 에디토리얼 카드를 확인하세요.",
    pills: ["45초 · 8문항", "8가지 부업 아키타입", "9:16 · 16:9 PNG 카드", "2인 동업 시너지 비교"],
    specHeading: "진단 리포트 구성",
    specKeys: ["아키타입 코드", "90일 월 상한선", "초기 자본금", "개인정보 보호"],
    qHint: "1개 선택",
    back: "이전",
    next: "다음",
    reveal: "내 CashCode 확인하기",
    kpi1: "90일 현실 월 수익 구간",
    kpi2: "레버리지 지수",
    kpi3: "주당 투입 시간",
    axesHeading: "수익화 DNA 4대 지표",
    axisLabels: { build: "자산 구축력", speed: "현금 회수 속도", audience: "오가닉 확산력", leverage: "확장 레버리지" },
    pathHeading: "무자본 첫 100만 원 실행 로드맵",
    trapLabel: "가장 위험한 수익 누수 함정: ",
    pitchHeading: "바로 복붙하는 첫 상품·서비스 포지셔닝",
    copyPitch: "오퍼 문구 복사",
    copySynergy: "친구/동료 시너지 비교 링크 복사",
    retake: "다시 진단하기",
    cardHeading: "SNS 공유용 에디토리얼 결과 카드 (프라이버시 안전)",
    cardSub: "인스타 스토리·스레드·X에 바로 올릴 수 있는 고해상도 PNG 카드입니다. 현재 연봉·소득은 절대 노출되지 않습니다.",
    dlStory: "9:16 스토리 PNG 저장",
    dlWide: "16:9 X/스레드 PNG 저장",
    offerBadge: "사이버 위크 40% 할인 · CYBER40 자동 적용",
    offerTitle: "이번 주말 바로 실행으로 옮기는 실전 키트",
    offerSub: "QuietStack Labs의 즉시 다운로드 플레이북, 자동 수식 엑셀/구글 시트, 실행 템플릿을 40% 할인가로 바로 시작하세요.",
    buyNow: "40% 할인가로 즉시 받기 →",
    recommended: "내 아키타입 1순위 추천",
    copied: "클립보드에 복사되었습니다",
    compareNotice: (name) => `2인 시너지 비교 모드: 8문항을 완료하면 [${name}]님과의 합작 시너지 점수가 계산됩니다.`,
    synKicker: (score) => `2인 합작 시너지 · ${score}% 매치`,
    hrsUnit: (h) => `주 ${h}시간`,
  },
};

const state = {
  lang: navigator.language && navigator.language.toLowerCase().startsWith("ko") ? "ko" : "en",
  step: 0,
  answers: {},
  result: null,
  partnerArchId: new URLSearchParams(window.location.search).get("c") || null,
};

const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
}

function renderStaticText() {
  const t = UI[state.lang];
  document.documentElement.lang = state.lang;
  $("edition-tag").textContent = t.edition;
  $("hero-kicker").textContent = t.kicker;
  $("hero-title").textContent = t.heroTitle;
  $("hero-lead").textContent = t.heroLead;
  t.pills.forEach((p, i) => { $("pill-" + (i + 1)).textContent = p; });
  $("spec-heading").textContent = t.specHeading;
  t.specKeys.forEach((k, i) => { $("spec-" + (i + 1) + "-k").textContent = k; });
  $("q-hint").textContent = t.qHint;
  $("prev-btn").textContent = t.back;
  $("kpi-1-label").textContent = t.kpi1;
  $("kpi-2-label").textContent = t.kpi2;
  $("kpi-3-label").textContent = t.kpi3;
  $("axes-heading").textContent = t.axesHeading;
  $("path-heading").textContent = t.pathHeading;
  $("trap-label").textContent = t.trapLabel;
  $("pitch-heading").textContent = t.pitchHeading;
  $("copy-pitch-btn").textContent = t.copyPitch;
  $("copy-synergy-btn").textContent = t.copySynergy;
  $("retake-btn").textContent = t.retake;
  $("card-heading").textContent = t.cardHeading;
  $("card-sub").textContent = t.cardSub;
  $("dl-story-btn").textContent = t.dlStory;
  $("dl-wide-btn").textContent = t.dlWide;
  $("offer-badge").textContent = t.offerBadge;
  $("offer-title").textContent = t.offerTitle;
  $("offer-sub").textContent = t.offerSub;

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === state.lang);
  });

  // Cross-links
  const nav = $("cross-links");
  nav.innerHTML = CONFIG.crossTools
    .map((item) => `<a href="${item.url}" target="_blank" rel="noopener">${state.lang === "ko" ? item.labelKo : item.labelEn}</a>`)
    .join("");

  // Partner banner
  const banner = $("compare-banner");
  if (state.partnerArchId) {
    const partner = ARCHETYPES.find((a) => a.id === state.partnerArchId);
    if (partner) {
      banner.classList.remove("hidden");
      $("compare-banner-text").textContent = t.compareNotice(partner[state.lang].name);
    } else {
      banner.classList.add("hidden");
    }
  } else {
    banner.classList.add("hidden");
  }
}

function renderQuestion() {
  const q = QUESTIONS[state.step];
  const t = UI[state.lang];
  const num = String(state.step + 1).padStart(2, "0");
  $("q-counter").textContent = `QUESTION ${num} / 0${QUESTIONS.length}`;
  $("progress-fill").style.width = `${((state.step + 1) / QUESTIONS.length) * 100}%`;
  $("q-title").textContent = q[state.lang];

  const chosen = state.answers[q.id];
  const grid = $("options-grid");
  grid.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opt-btn" + (chosen === opt.id ? " selected" : "");
    btn.innerHTML = `<span class="opt-key">${String.fromCharCode(65 + idx)}</span><span>${opt[state.lang]}</span>`;
    btn.addEventListener("click", () => {
      state.answers[q.id] = opt.id;
      if (state.step < QUESTIONS.length - 1) {
        state.step += 1;
        renderQuestion();
      } else {
        finishQuiz();
      }
    });
    grid.appendChild(btn);
  });

  $("prev-btn").disabled = state.step === 0;
  $("next-btn").disabled = !chosen;
  $("next-btn").textContent = state.step === QUESTIONS.length - 1 ? t.reveal : t.next;
}

function drawCardCanvas(canvas, result, lang, ratio) {
  const isStory = ratio === "story";
  const W = isStory ? 1080 : 1600;
  const H = isStory ? 1920 : 900;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const arch = result.archetype;
  const copy = arch[lang];
  const t = UI[lang];

  // Background paper
  ctx.fillStyle = "#f6f2e9";
  ctx.fillRect(0, 0, W, H);

  // Outer & inner mint border
  const pad = isStory ? 56 : 44;
  ctx.strokeStyle = "#10231c";
  ctx.lineWidth = 4;
  ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
  ctx.strokeStyle = "#a87624";
  ctx.lineWidth = 2;
  ctx.strokeRect(pad + 14, pad + 14, W - (pad + 14) * 2, H - (pad + 14) * 2);

  // Forest top header plate
  const plateH = isStory ? 620 : 350;
  ctx.fillStyle = "#173d2f";
  ctx.fillRect(pad + 16, pad + 16, W - (pad + 16) * 2, plateH);

  // Header metadata
  ctx.fillStyle = "#e6c989";
  ctx.font = `700 ${isStory ? 26 : 22}px "JetBrains Mono", monospace`;
  ctx.fillText(`CASHCODE 2027  //  ${arch.code}  ·  TOP ${arch.rarity}%`, pad + 56, pad + 88);

  // Archetype title
  ctx.fillStyle = "#fcfaf5";
  ctx.font = `600 ${isStory ? 84 : 74}px Georgia, serif`;
  ctx.fillText(copy.name, pad + 56, pad + (isStory ? 210 : 185));

  // Tagline
  ctx.fillStyle = "rgba(252,250,245,0.84)";
  ctx.font = `500 ${isStory ? 32 : 26}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText(copy.tagline, pad + 56, pad + (isStory ? 275 : 238));

  // Superpower pill
  ctx.fillStyle = "rgba(230,201,137,0.16)";
  ctx.fillRect(pad + 56, pad + (isStory ? 330 : 272), isStory ? 540 : 460, isStory ? 66 : 54);
  ctx.strokeStyle = "#e6c989";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(pad + 56, pad + (isStory ? 330 : 272), isStory ? 540 : 460, isStory ? 66 : 54);
  ctx.fillStyle = "#e6c989";
  ctx.font = `700 ${isStory ? 26 : 22}px "JetBrains Mono", monospace`;
  ctx.fillText(`★ ${copy.superpower}`, pad + 78, pad + (isStory ? 373 : 307));

  // KPI strip inside or below plate
  const bandText =
    lang === "ko"
      ? `월 ${result.monthlyBandKrwMan.low}만 – ${result.monthlyBandKrwMan.high}만 원`
      : `$${result.monthlyBandUsd.low.toLocaleString()} – $${result.monthlyBandUsd.high.toLocaleString()}/mo`;

  const bodyY = pad + plateH + (isStory ? 90 : 72);
  ctx.fillStyle = "#a87624";
  ctx.font = `700 ${isStory ? 24 : 20}px "JetBrains Mono", monospace`;
  ctx.fillText(t.kpi1.toUpperCase(), pad + 56, bodyY);

  ctx.fillStyle = "#10231c";
  ctx.font = `700 ${isStory ? 62 : 48}px "JetBrains Mono", monospace`;
  ctx.fillText(bandText, pad + 56, bodyY + (isStory ? 74 : 58));

  ctx.fillStyle = "#a87624";
  ctx.font = `700 ${isStory ? 24 : 20}px "JetBrains Mono", monospace`;
  const levX = isStory ? pad + 56 : W / 2 + 40;
  const levY = isStory ? bodyY + 150 : bodyY;
  ctx.fillText(t.kpi2.toUpperCase(), levX, levY);

  ctx.fillStyle = "#173d2f";
  ctx.font = `700 ${isStory ? 58 : 48}px "JetBrains Mono", monospace`;
  ctx.fillText(`${result.leverageIndex} / 100`, levX, levY + (isStory ? 72 : 58));

  // 4 Axis bars
  const axesStartY = isStory ? levY + 165 : bodyY + 125;
  const barW = isStory ? W - (pad + 56) * 2 : W - (pad + 56) * 2;
  const axisEntries = [
    ["build", result.userAxes.build],
    ["speed", result.userAxes.speed],
    ["audience", result.userAxes.audience],
    ["leverage", result.userAxes.leverage],
  ];
  axisEntries.forEach(([key, val], idx) => {
    const rowY = axesStartY + idx * (isStory ? 118 : 66);
    ctx.fillStyle = "#10231c";
    ctx.font = `600 ${isStory ? 28 : 22}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(t.axisLabels[key], pad + 56, rowY);
    ctx.font = `700 ${isStory ? 28 : 22}px "JetBrains Mono", monospace`;
    ctx.fillText(`${val}`, W - pad - 110, rowY);

    ctx.fillStyle = "#e3e8e1";
    ctx.fillRect(pad + 56, rowY + 16, barW, isStory ? 22 : 14);
    ctx.fillStyle = idx === 3 ? "#a87624" : "#173d2f";
    ctx.fillRect(pad + 56, rowY + 16, Math.round((barW * val) / 100), isStory ? 22 : 14);
  });

  // Footer stamp
  ctx.strokeStyle = "rgba(16,35,28,0.2)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad + 56, H - pad - 92);
  ctx.lineTo(W - pad - 56, H - pad - 92);
  ctx.stroke();

  ctx.fillStyle = "#4b5c54";
  ctx.font = `600 ${isStory ? 24 : 20}px "JetBrains Mono", monospace`;
  ctx.fillText("QUIETSTACK LABS  ·  quietstack-labs.github.io/cashcode-2027", pad + 56, H - pad - 44);
}

function renderResult() {
  if (!state.result) return;
  const r = state.result;
  const arch = r.archetype;
  const copy = arch[state.lang];
  const t = UI[state.lang];

  $("quiz-panel").classList.add("hidden");
  $("result-section").classList.remove("hidden");

  $("res-stamp").textContent = `${arch.code} · TOP ${arch.rarity}% ARCHETYPE`;
  $("res-superpower").textContent = copy.superpower;
  $("res-name").textContent = copy.name;
  $("res-tagline").textContent = copy.tagline;
  $("res-verdict").textContent = copy.verdict;
  $("res-ceiling").textContent =
    state.lang === "ko"
      ? `월 ${r.monthlyBandKrwMan.low}만–${r.monthlyBandKrwMan.high}만 원`
      : `$${r.monthlyBandUsd.low.toLocaleString()}–$${r.monthlyBandUsd.high.toLocaleString()}/mo`;
  $("res-leverage").textContent = `${r.leverageIndex} / 100`;
  $("res-hours").textContent = t.hrsUnit(r.hours);

  // Axis bars
  const axisList = $("axis-list");
  axisList.innerHTML = Object.entries(r.userAxes)
    .map(
      ([k, v]) => `
      <div class="axis-row">
        <div class="axis-meta"><span>${t.axisLabels[k]}</span><span>${v}/100</span></div>
        <div class="bar-bg"><div class="bar-fg" style="width:${v}%"></div></div>
      </div>`
    )
    .join("");

  // Roadmap steps
  $("res-steps").innerHTML = copy.first1k.map((s) => `<li>${s}</li>`).join("");
  $("res-trap").textContent = copy.trap;
  $("res-pitch").textContent = copy.pitch;

  // Synergy check
  const synBox = $("synergy-box");
  if (state.partnerArchId) {
    const syn = computeSynergy(arch.id, state.partnerArchId);
    synBox.classList.remove("hidden");
    $("syn-kicker").textContent = t.synKicker(syn.score);
    $("syn-title").textContent = state.lang === "ko" ? syn.titleKo : syn.titleEn;
    $("syn-desc").textContent = state.lang === "ko" ? syn.descKo : syn.descEn;
  } else {
    synBox.classList.add("hidden");
  }

  // Live Gumroad bundles (prioritize best-matched bundle for archetype)
  const keys = [arch.bundleKey, "solopreneur", "planner", "roas"].filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
  $("offer-grid").innerHTML = keys
    .map((k, idx) => {
      const b = CONFIG.liveBundles[k];
      const title = state.lang === "ko" ? b.nameKo : b.nameEn;
      return `
        <div class="offer-card ${idx === 0 ? "featured" : ""}">
          <div>
            ${idx === 0 ? `<div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--brass);font-weight:700;margin-bottom:6px;">${t.recommended}</div>` : ""}
            <strong style="display:block;font-size:1rem;margin-bottom:6px;">${title}</strong>
            <div class="offer-price"><s>${b.price}</s>${b.salePrice}</div>
          </div>
          <a class="btn ${idx === 0 ? "btn-primary" : "btn-ghost"}" href="${b.url}" target="_blank" rel="noopener" data-umami-event="gumroad-click">${t.buyNow}</a>
        </div>`;
    })
    .join("");

  // Render default 16:9 preview
  drawCardCanvas($("card-canvas"), r, state.lang, "wide");
}

function finishQuiz() {
  state.result = evaluateAnswers(state.answers);
  renderResult();
  $("result-section").scrollIntoView({ behavior: "smooth", block: "start" });
}

function downloadCard(ratio) {
  if (!state.result) return;
  const off = document.createElement("canvas");
  drawCardCanvas(off, state.result, state.lang, ratio);
  const link = document.createElement("a");
  link.download = `cashcode-2027-${state.result.archetype.id}-${ratio}.png`;
  link.href = off.toDataURL("image/png");
  link.click();
}

function bindEvents() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      renderStaticText();
      if (state.result) renderResult();
      else renderQuestion();
    });
  });

  $("prev-btn").addEventListener("click", () => {
    if (state.step > 0) {
      state.step -= 1;
      renderQuestion();
    }
  });

  $("next-btn").addEventListener("click", () => {
    const q = QUESTIONS[state.step];
    if (!state.answers[q.id]) return;
    if (state.step < QUESTIONS.length - 1) {
      state.step += 1;
      renderQuestion();
    } else {
      finishQuiz();
    }
  });

  $("copy-pitch-btn").addEventListener("click", async () => {
    if (!state.result) return;
    await navigator.clipboard.writeText(state.result.archetype[state.lang].pitch);
    showToast(UI[state.lang].copied);
  });

  $("copy-synergy-btn").addEventListener("click", async () => {
    if (!state.result) return;
    const url = `${CONFIG.siteUrl}?c=${encodeURIComponent(state.result.archetype.id)}`;
    await navigator.clipboard.writeText(url);
    showToast(UI[state.lang].copied);
  });

  $("retake-btn").addEventListener("click", () => {
    state.step = 0;
    state.answers = {};
    state.result = null;
    $("result-section").classList.add("hidden");
    $("quiz-panel").classList.remove("hidden");
    renderQuestion();
    $("quiz-panel").scrollIntoView({ behavior: "smooth" });
  });

  $("clear-compare-btn").addEventListener("click", () => {
    state.partnerArchId = null;
    history.replaceState({}, "", window.location.pathname);
    renderStaticText();
    if (state.result) renderResult();
  });

  $("dl-story-btn").addEventListener("click", () => downloadCard("story"));
  $("dl-wide-btn").addEventListener("click", () => downloadCard("wide"));
  const shareXEl = $("share-x-btn");
  if (shareXEl) {
    shareXEl.addEventListener("click", () => {
      if (!state.result) return;
      const url = `${window.location.origin}${window.location.pathname}?c=${encodeURIComponent(state.result.archetype.id)}`;
      const arch = state.result.archetype[state.lang]?.name || state.result.archetype.en?.name || state.result.archetype.id;
      const text = state.lang === "ko"
        ? `내 2027 무자본 부업 DNA: "${arch}" — 45초 수익 아키타입 & 동업 시너지 진단`
        : `My 2027 CashCode side-income DNA: "${arch}" — decode your zero-capital $1K/mo path in 45s`;
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, "_blank", "noopener,noreferrer");
    });
  }
  const shareThreadsEl = $("share-threads-btn");
  if (shareThreadsEl) {
    shareThreadsEl.addEventListener("click", () => {
      if (!state.result) return;
      const url = `${window.location.origin}${window.location.pathname}?c=${encodeURIComponent(state.result.archetype.id)}`;
      const arch = state.result.archetype[state.lang]?.name || state.result.archetype.en?.name || state.result.archetype.id;
      const text = state.lang === "ko"
        ? `내 2027 무자본 부업 DNA: "${arch}" — 45초 수익 아키타입 & 동업 시너지 진단`
        : `My 2027 CashCode side-income DNA: "${arch}" — decode your zero-capital $1K/mo path in 45s`;
      window.open(`https://www.threads.net/intent/post?text=${encodeURIComponent(text)}%0A${encodeURIComponent(url)}`, "_blank", "noopener,noreferrer");
    });
  }
}

renderStaticText();
renderQuestion();
bindEvents();
