// Deterministic bilingual Side-Income DNA & 90-Day Blueprint Engine (Zero Dependencies)

export const QUESTIONS = [
  {
    id: "q1",
    axis: "build_vs_deal",
    en: "When you have 4 free hours on a Saturday, which feels more energizing?",
    ko: "토요일에 4시간의 여유가 생겼을 때, 어떤 활동이 더 에너지를 주나요?",
    options: [
      { id: "a", en: "Building a clean digital product, tool, or template once to sell repeatedly", ko: "한 번 만들어 계속 팔 수 있는 디지털 템플릿·툴·콘텐츠 제작", scores: { build: 3, speed: 0, audience: 0, leverage: 2 } },
      { id: "b", en: "Solving one high-value problem directly for a paying client this week", ko: "이번 주 바로 돈이 들어오는 고단가 문제 해결·외주·컨설팅", scores: { build: -2, speed: 3, audience: -1, leverage: 1 } },
      { id: "c", en: "Writing a sharp thread, breakdown, or short video people bookmark & share", ko: "사람들이 저장하고 공유할 만한 날카로운 스레드·뉴스레터·숏폼 제작", scores: { build: 1, speed: 1, audience: 3, leverage: 2 } },
    ],
  },
  {
    id: "q2",
    axis: "public_vs_quiet",
    en: "How do you feel about showing your real name and face online?",
    ko: "온라인에서 실명과 얼굴을 공개하며 활동하는 것에 대해 어떻게 생각하나요?",
    options: [
      { id: "a", en: "Hard pass — I want a faceless brand, pen name, or quiet storefront", ko: "완전 비공개 선호 — 얼굴 없는 브랜드·필명·조용한 스토어 운영", scores: { build: 2, speed: 0, audience: -3, leverage: 1 } },
      { id: "b", en: "Comfortable sharing ideas & case studies if it brings inbound buyers", ko: "인바운드 고객이 들어온다면 아이디어·인사이트 공유는 얼마든지 가능", scores: { build: 0, speed: 1, audience: 3, leverage: 2 } },
      { id: "c", en: "Prefer direct 1-on-1 DMs, niche communities, or partner deals over posting", ko: "불특정 다수 포스팅보다 1:1 DM·소수 커뮤니티·제휴 딜이 편함", scores: { build: -1, speed: 2, audience: -1, leverage: 2 } },
    ],
  },
  {
    id: "q3",
    axis: "speed_vs_compound",
    en: "What is your #1 priority over the next 30 days?",
    ko: "앞으로 30일 안에 가장 먼저 이루고 싶은 목표는 무엇인가요?",
    options: [
      { id: "a", en: "Fast first cash ($500–$1,500) to prove this works immediately", ko: "일단 빠르게 첫 현금(50~200만 원)을 만들어 실행 확신 얻기", scores: { build: -1, speed: 3, audience: 0, leverage: 0 } },
      { id: "b", en: "Shipping a scalable micro-asset that earns while I sleep by Q1 2027", ko: "2027년 1분기부터 자는 동안에도 팔리는 확장형 디지털 자산 구축", scores: { build: 3, speed: -2, audience: 1, leverage: 3 } },
      { id: "c", en: "Growing a sticky audience or search magnet that feeds multiple offers", ko: "여러 상품으로 연결되는 검색 유입 툴이나 팬덤 채널 키우기", scores: { build: 1, speed: -1, audience: 3, leverage: 2 } },
    ],
  },
  {
    id: "q4",
    axis: "skill",
    en: "Which unfair advantage feels closest to what people already ask you for?",
    ko: "주변 사람들이 이미 당신에게 자주 물어보거나 부탁하는 강점은 무엇인가요?",
    options: [
      { id: "a", en: "Systems, spreadsheets, AI workflows, code, or fixing messy processes", ko: "시스템화, 엑셀/노션, AI 자동화, 코딩, 복잡한 업무 정리", scores: { build: 3, speed: 0, audience: -1, leverage: 2 }, skill: "systems" },
      { id: "b", en: "Taste, aesthetics, curation, visual storytelling, or spotting trends early", ko: "취향·안목, 디자인, 큐레이션, 트렌드 포착, 보기 좋게 패키징하기", scores: { build: 2, speed: 1, audience: 2, leverage: 1 }, skill: "curation" },
      { id: "c", en: "Explaining complex ideas simply, writing hooks, or persuading people", ko: "복잡한 걸 쉽게 설명하기, 글쓰기·카피라이팅, 설득과 협상", scores: { build: -1, speed: 2, audience: 2, leverage: 2 }, skill: "persuasion" },
    ],
  },
  {
    id: "q5",
    axis: "ticket",
    en: "Which revenue math feels more natural to hit $2,000/month?",
    ko: "월 250만 원($2,000)을 만든다면 어느 쪽 수학이 더 현실적으로 느껴지나요?",
    options: [
      { id: "a", en: "200 buyers × $10–$15 impulse digital kits driven by search & viral cards", ko: "검색·바이럴 카드로 유입된 200명 × 1.5만 원 디지털 키트 판매", scores: { build: 2, speed: -1, audience: 2, leverage: 3 } },
      { id: "b", en: "4 clients × $500 fixed-scope weekend sprints (no retainers, clean handoff)", ko: "주말 집중 48시간 패키지 4건 × 65만 원 (명확한 범위, 깔끔한 납품)", scores: { build: -2, speed: 3, audience: -2, leverage: 1 } },
      { id: "c", en: "High-intent free tool or newsletter earning recurring affiliate & sponsor fees", ko: "무료 계산기·뉴스레터 트래픽으로 반복 제휴 커미션 & 스폰서 수익", scores: { build: 1, speed: -1, audience: 1, leverage: 3 } },
    ],
  },
  {
    id: "q6",
    axis: "blocker",
    en: "Be honest: what usually kills your side projects before they make $1?",
    ko: "솔직하게 말해, 그동안 부업이 첫 수익을 내기 전에 멈췄던 가장 큰 이유는?",
    options: [
      { id: "a", en: "Over-building in secret for weeks without putting a checkout link live", ko: "결제 링크도 안 올리고 혼자 몇 주 동안 완성도만 다듬다 지침", scores: { build: 2, speed: -2, audience: -2, leverage: 0 }, trap: "perfection" },
      { id: "b", en: "Shiny-object hopping — starting 5 ideas and never finishing distribution", ko: "새 아이디어에 혹해서 5개를 시작하고 정작 홍보·판매까지 못 감", scores: { build: 0, speed: 1, audience: 2, leverage: 1 }, trap: "scatter" },
      { id: "c", en: "Hating awkward self-promotion and undercharging for real expertise", ko: "어색한 자기홍보가 싫어서 가격을 너무 낮게 받거나 제안을 못 보냄", scores: { build: -1, speed: 2, audience: -1, leverage: -1 }, trap: "undercharge" },
    ],
  },
  {
    id: "q7",
    axis: "hours",
    en: "How many realistic focused hours per week can you commit without burning out?",
    ko: "번아웃 없이 매주 현실적으로 집중 투자할 수 있는 시간은 몇 시간인가요?",
    options: [
      { id: "a", en: "4–6 hours/week (2 focused evenings or 1 Sunday morning)", ko: "주 4–6시간 (평일 저녁 2회 또는 일요일 오전 집중)", hours: 5, scores: { build: 1, speed: 0, audience: 0, leverage: 2 } },
      { id: "b", en: "8–12 hours/week (consistent weeknight + Saturday sprint)", ko: "주 8–12시간 (평일 루틴 + 토요일 반나절 스프린트)", hours: 10, scores: { build: 1, speed: 1, audience: 1, leverage: 1 } },
      { id: "c", en: "15+ hours/week (serious 90-day escape-velocity sprint)", ko: "주 15시간 이상 (90일 안에 월급 외 제2 파이프라인 구축)", hours: 16, scores: { build: 0, speed: 2, audience: 1, leverage: 2 } },
    ],
  },
  {
    id: "q8",
    axis: "channel",
    en: "Pick the distribution loop you could repeat every week for 90 days:",
    ko: "90일 동안 매주 지치지 않고 반복할 수 있는 유입(마케팅) 방식은?",
    options: [
      { id: "a", en: "Evergreen SEO / Pinterest / free utility calculators that pull searchers", ko: "검색 유입(SEO)·핀터레스트·무료 진단/계산기로 자동 유입 만들기", scores: { build: 2, speed: -1, audience: -1, leverage: 3 } },
      { id: "b", en: "Short punchy X / Threads / Reels posts with shareable visual result cards", ko: "X·스레드·릴스에 공유하고 싶은 결과 카드·실전 케이스 올리기", scores: { build: 0, speed: 1, audience: 3, leverage: 2 } },
      { id: "c", en: "Answering explicit buyer requests on marketplaces, RFPs & niche boards", ko: "크몽·프리랜서 플랫폼·니치 게시판의 실제 의뢰에 맞춤형 제안하기", scores: { build: -2, speed: 3, audience: -2, leverage: 0 } },
    ],
  },
];

export const ARCHETYPES = [
  {
    id: "ghost-architect",
    code: "CC-01",
    rarity: 11,
    multiplier: 1.35,
    bundleKey: "solopreneur",
    en: {
      name: "The Ghost Architect",
      tagline: "Quiet Systems · Faceless Micro-Asset Builder",
      verdict: "You don't need personal-brand fame to print recurring side income. Your highest ROI comes from building crisp, reusable systems—spreadsheets, Notion vaults, AI workflows—and letting search + storefronts sell while you stay anonymous.",
      first1k: [
        "Week 1–2: Turn 1 recurring headache you already solved into a 5-sheet template or AI starter kit ($12–$29).",
        "Week 3–6: Publish a free interactive calculator or checklist page that funnels directly into your checkout link.",
        "Week 7–12: Stack 3 adjacent kits in one storefront bundle + seasonal 40% launch promo.",
      ],
      trap: "Building in stealth for 6 weeks without shipping a live checkout URL in Week 1.",
      pitch: "Stop rebuilding your [workflow] from scratch every Monday. Grab the plug-and-play 2027 System Kit — zero setup, instant download, works in 10 minutes.",
      superpower: "Build Once, Sell 500×",
    },
    ko: {
      name: "고스트 아키텍트",
      tagline: "얼굴 없는 시스템 · 무자본 디지털 자산 설계자",
      verdict: "인플루언서가 될 필요가 없습니다. 엑셀·노션 템플릿, AI 자동화 키트처럼 한 번 제대로 설계해 둔 '조용한 자산'을 검색과 스토어에 올려두고 반복 판매할 때 가장 높은 시급이 나옵니다.",
      first1k: [
        "1–2주차: 내가 이미 해결해 둔 실무·생활 문제 1개를 5시트 템플릿/자동화 키트(1.5~3.9만 원)로 패키징.",
        "3–6주차: 무료 계산기·체크리스트 웹페이지를 배포해 검색 유입 → 유료 결제 링크로 자동 연결.",
        "7–12주차: 연관 키트 3종을 번들로 묶고 시즌 프로모션(얼리버드/연말)으로 객단가 2배 상승.",
      ],
      trap: "결제 링크를 올리지 않은 채 혼자 6주 동안 완벽주의 디테일만 다듬다 지치는 함정.",
      pitch: "매주 월요일마다 반복하던 [업무/관리]를 10분 만에 끝내세요. 설치 없이 바로 쓰는 2027 실전 시스템 키트 — 한 번 받아 평생 재사용합니다.",
      superpower: "1회 설계 · 500회 반복 판매",
    },
    axes: { build: 92, speed: 54, audience: 28, leverage: 90 },
    synergyBest: ["signal-storyteller", "leverage-broker"],
  },
  {
    id: "midnight-curator",
    code: "CC-02",
    rarity: 13,
    multiplier: 1.25,
    bundleKey: "planner",
    en: {
      name: "The Midnight Curator",
      tagline: "High-Taste Packaging · Desire-First Digital Goods",
      verdict: "People don't buy raw information—they buy curated clarity and aesthetic relief. Your eye for taste lets you package everyday desires (2027 planning, glow-up, dating, money resets) into high-margin impulse playbooks.",
      first1k: [
        "Week 1–2: Pick 1 high-desire seasonal angle (2027 reset, wedding, budget, or career glow-up) and craft a 15-page editorial PDF + tracker ($9–$15).",
        "Week 3–6: Share 3 before/after preview spreads + a free 1-page sample on Pinterest, Threads & X.",
        "Week 7–12: Bundle 2 complementary playbooks at 25% off to lift average order value above $20.",
      ],
      trap: "Spending hours tweaking fonts while forgetting to post 3 clear product mockups where buyers browse.",
      pitch: "Everything you need for a calmer, wealthier 2027 in one editorial kit — no cluttered apps, just print-ready pages and auto-calculating trackers.",
      superpower: "Turning Chaos into Desire",
    },
    ko: {
      name: "미드나잇 큐레이터",
      tagline: "고감도 패키징 · 욕망 직격 디지털 상품 제작자",
      verdict: "사람들은 정보가 아니라 '정리된 안목과 기분 좋은 해결책'에 지갑을 엽니다. 2027 플래너·글로우업·연애·재테크처럼 욕망이 뚜렷한 주제를 감각적인 플레이북과 키트로 묶을 때 구매 전환이 폭발합니다.",
      first1k: [
        "1–2주차: 수요가 확실한 테마(2027 리셋·재무·웨딩·글로우업) 1개를 15p 에디토리얼 PDF + 트래커(1.2~1.9만 원)로 제작.",
        "3–6주차: 스레드·핀터레스트·X에 내지 미리보기 3컷과 무료 1p 샘플을 올려 자연 유입 확보.",
        "7–12주차: 관련 플레이북 2종 번들 할인으로 평균 객단가를 2.5만 원 이상으로 확장.",
      ],
      trap: "폰트와 여백만 며칠째 고치면서 정작 구매자가 보는 채널에 목업 이미지 3장 올리는 걸 미루는 함정.",
      pitch: "복잡한 앱 대신 하루 5분이면 끝나는 2027 올인원 에디토리얼 키트 — 자동 계산 시트와 프린트용 플레이북을 한 번에 받아보세요.",
      superpower: "평범한 정보를 욕망 상품으로 변환",
    },
    axes: { build: 84, speed: 68, audience: 74, leverage: 82 },
    synergyBest: ["micro-tool-alchemist", "weekend-operator"],
  },
  {
    id: "asymmetric-closer",
    code: "CC-03",
    rarity: 9,
    multiplier: 1.55,
    bundleKey: "solopreneur",
    en: {
      name: "The Asymmetric Closer",
      tagline: "High-Ticket Micro-Consulting · Zero-Ad Cash Velocity",
      verdict: "Why chase 200 tiny sales when 3 crisp clients pay $500–$1,200 each? You generate the fastest legal cash in 7–14 days by offering fixed-scope audits, AI workflow setups, or conversion makeovers to active buyers.",
      first1k: [
        "Week 1: Define one razor-sharp 48-hour deliverable ($490 fixed price, clear before/after outcome, 50% upfront).",
        "Week 2–4: Reply to 15 explicit public RFPs, freelance listings, and founder hiring threads with a 60-second custom teardown.",
        "Week 5–12: Productize your checklist into a $29 toolkit so non-buyers still convert into passive revenue.",
      ],
      trap: "Quoting hourly rates or open-ended retainers instead of fixed-price, high-margin outcome sprints.",
      pitch: "In 48 hours I'll audit and automate your [core bottleneck] so your team saves 8+ hours/week — flat $490, zero meetings required.",
      superpower: "Fastest Path to $1,000 Cash",
    },
    ko: {
      name: "비대칭 딜 클로저",
      tagline: "고단가 마이크로 컨설팅 · 최단기 현금 회수형",
      verdict: "1만 원짜리 200개를 팔기보다 65만 원짜리 확실한 해결책 3건을 닫는 쪽이 당신에게 훨씬 빠릅니다. 명확한 범위의 48시간 자동화·전환율 진단·세팅 패키지로 7~14일 내 첫 현금을 만들 수 있습니다.",
      first1k: [
        "1주차: 48시간 안에 납품 가능한 고정가 패키지 1개 정의 (예: 65만 원 정액, 선금 50%, 명확한 산출물).",
        "2–4주차: 공개된 의뢰·프리랜서 플랫폼·구인 스레드 15곳에 60초 맞춤형 진단 제안서 발송.",
        "5–12주차: 실제 납품에 쓴 체크리스트를 3.9만 원 디지털 키트로 상품화해 거절 고객도 수익화.",
      ],
      trap: "결과물 기반 정액제가 아니라 저단가 시급제로 견적을 내어 시간만 갈아 넣는 함정.",
      pitch: "48시간 안에 귀사의 [핵심 병목]을 자동화해 매주 8시간을 아껴드립니다. 미팅 최소화, 정액 65만 원, 테스트 완료된 산출물 즉시 인도.",
      superpower: "7일 내 첫 100만 원 최단기 돌파",
    },
    axes: { build: 42, speed: 96, audience: 48, leverage: 76 },
    synergyBest: ["ghost-architect", "digital-landlord"],
  },
  {
    id: "signal-storyteller",
    code: "CC-04",
    rarity: 14,
    multiplier: 1.4,
    bundleKey: "solopreneur",
    en: {
      name: "The Signal Storyteller",
      tagline: "Attention-to-Checkout · Viral Insight Engine",
      verdict: "Attention is free leverage when you turn real insights into bookmarkable posts. You thrive by publishing sharp teardowns, relatable diagnostics, and 'steal my template' threads that convert readers straight into buyers.",
      first1k: [
        "Week 1–2: Pick 1 painful niche problem and write 5 'show-your-work' breakdowns linking to a $9–$19 starter playbook.",
        "Week 3–6: Attach a free shareable diagnostic or visual scorecard so readers organically repost your link.",
        "Week 7–12: Capture email opt-ins + plug 2 high-paying recurring affiliate tools you genuinely use.",
      ],
      trap: "Chasing vanity likes with generic motivational quotes instead of buyer-intent teardowns with a clear CTA.",
      pitch: "I tested 12 ways to fix [painful problem] so you don't have to. Here's the exact 3-step breakdown — grab the full swipe file below.",
      superpower: "Free Organic Distribution",
    },
    ko: {
      name: "시그널 스토리텔러",
      tagline: "주목도를 결제로 바꾸는 바이럴 인사이트 엔진",
      verdict: "당신의 무기는 광고비 0원으로 시선을 끄는 스토리텔링입니다. 실전 케이스 분석, 저장하고 싶은 체크리스트, 바이럴 진단 카드를 스레드·X·릴스에 올려 팬덤과 결제를 동시에 끌어올 수 있습니다.",
      first1k: [
        "1–2주차: 독자가 뼈아파하는 문제 1개를 잡아 실전 해부 글 5편 발행 + 1.2~2.5만 원 실전 키트 연결.",
        "3–6주차: 독자가 자기 결과를 SNS에 자랑할 수 있는 무료 진단/카드 툴을 붙여 자연 확산(K-팩터) 가동.",
        "7–12주차: 뉴스레터 구독자 확보 + 실제 쓰는 SaaS 제휴 링크 2개로 반복 커미션 추가.",
      ],
      trap: "구매 의도가 없는 뻔한 명언 글로 좋아요만 모으고 정작 결제 링크(CTA)를 빼먹는 함정.",
      pitch: "[핵심 문제]를 해결하려고 12가지 방법을 직접 테스트했습니다. 진짜 통했던 3단계 요약과 바로 복사해 쓰는 스크립트 전체를 정리했습니다.",
      superpower: "광고비 0원 오가닉 폭발력",
    },
    axes: { build: 62, speed: 78, audience: 96, leverage: 86 },
    synergyBest: ["ghost-architect", "micro-tool-alchemist"],
  },
  {
    id: "micro-tool-alchemist",
    code: "CC-05",
    rarity: 10,
    multiplier: 1.45,
    bundleKey: "roas",
    en: {
      name: "The Micro-Tool Alchemist",
      tagline: "Free Interactive Magnet → Paid Playbook Upsell",
      verdict: "Free single-purpose web tools (calculators, decoders, generators) outrank blog posts and earn backlinks automatically. You win by shipping tiny zero-server web utilities that give instant value and upsell a $12–$29 pro kit.",
      first1k: [
        "Week 1–2: Ship 1 focused zero-server web calculator/decoder on GitHub Pages solving a high-intent query.",
        "Week 3–6: Place a contextual 'Unlock Full Playbook + Excel Tracker' CTA right inside the result screen.",
        "Week 7–12: Interlink 3 micro-tools into a mini hub + publish 2 technical/how-to walkthroughs for SEO backlinks.",
      ],
      trap: "Over-engineering accounts, databases, and logins when a 100% client-side tool ships in one weekend.",
      pitch: "Run the free 30-second calculator — no signup, 100% private in your browser. Want the 5-sheet Excel model & scripts? Unlock the Pro Kit.",
      superpower: "Product-Led Organic Traffic",
    },
    ko: {
      name: "마이크로 툴 연금술사",
      tagline: "무료 웹 유틸리티 자석 → 유료 프로 키트 업셀",
      verdict: "회원가입 없는 무료 계산기·진단기·생성기 하나가 블로그 글 50개보다 강력한 유입을 만듭니다. 서버비 0원 정적 웹툴로 즉각적 가치를 주고, 결과 화면에서 1.5~3.9만 원 프로 키트로 전환시킬 때 압도적 효율이 납니다.",
      first1k: [
        "1–2주차: 검색 수요가 명확한 무료 계산기/진단기 1개를 서버비 0원(GitHub Pages)으로 배포.",
        "3–6주차: 결과 화면 바로 아래에 '풀 리포트 + 자동 계산 엑셀 키트 열기' 맥락형 CTA 배치.",
        "7–12주차: 관련 미니 툴 3개를 상호 링크로 묶고 제작기 아티클 2편으로 검색 백링크 확보.",
      ],
      trap: "로그인·DB·결제 서버부터 만들다 출시가 한 달 밀리는 함정 (클라이언트 단독 + 외부 결제 링크면 주말 완성).",
      pitch: "가입 없이 30초 만에 내 수치를 바로 계산해보세요. 브라우저 안에서 100% 안전하게 동작하며, 실전 엑셀·스크립트는 프로 키트로 즉시 받습니다.",
      superpower: "제품 자체가 마케팅이 되는 구조",
    },
    axes: { build: 95, speed: 64, audience: 56, leverage: 94 },
    synergyBest: ["signal-storyteller", "midnight-curator"],
  },
  {
    id: "weekend-operator",
    code: "CC-06",
    rarity: 15,
    multiplier: 1.3,
    bundleKey: "solopreneur",
    en: {
      name: "The Weekend Operator",
      tagline: "Productized 48-Hour Service · Predictable Side Cash",
      verdict: "You love crisp checklists, clean handoffs, and getting paid reliably without chasing viral luck. Packaging a repeatable 3-hour service (resume/ATS overhaul, landing-page audit, notion workspace setup) gives you steady weekend cash.",
      first1k: [
        "Week 1: Productize 1 repeatable task you finish in <=3 hours into a $149–$299 fixed package.",
        "Week 2–4: List on 2 trusted local/global marketplaces + showcase 2 anonymized before/after samples.",
        "Week 5–12: Automate 70% of delivery with your own templates so effective hourly rate crosses $100/hr.",
      ],
      trap: "Accepting custom scope creep that turns a 3-hour weekend package into a 15-hour nightmare.",
      pitch: "Send your current [asset] Friday night, get a polished, conversion-ready upgrade back by Sunday 6 PM — flat $199, zero calls needed.",
      superpower: "Reliable Repeatable Cashflow",
    },
    ko: {
      name: "위켄드 오퍼레이터",
      tagline: "규격화된 48시간 주말 서비스 · 예측 가능한 현금흐름",
      verdict: "운에 맡기는 바이럴보다 확실한 체크리스트와 깔끔한 납품을 선호합니다. 이력서/ATS 개편, 랜딩페이지 개선, 노션/자동화 세팅처럼 3시간 안에 끝나는 작업을 고정가 상품으로 만들면 매주 안정적 부수입이 쌓입니다.",
      first1k: [
        "1주차: 3시간 내 완료 가능한 작업을 19~39만 원 고정가 '주말 48시간 패키지'로 규격화.",
        "2–4주차: 검증된 플랫폼 2곳에 등록하고 전/후 비교 샘플 2건으로 신뢰 확보.",
        "5–12주차: 작업의 70%를 자체 템플릿으로 자동화해 실질 시급을 15만 원 이상으로 끌어올림.",
      ],
      trap: "고객의 추가 요청(스코프 크립)을 거절 못 해 3시간짜리 작업을 15시간 야근으로 만드는 함정.",
      pitch: "금요일 밤에 기존 자료만 보내주세요. 일요일 오후 6시까지 바로 성과 나는 완성본으로 돌려드립니다. 통화 없이 깔끔한 정액제.",
      superpower: "운에 흔들리지 않는 안정적 현금흐름",
    },
    axes: { build: 56, speed: 88, audience: 36, leverage: 64 },
    synergyBest: ["midnight-curator", "leverage-broker"],
  },
  {
    id: "digital-landlord",
    code: "CC-07",
    rarity: 16,
    multiplier: 1.2,
    bundleKey: "planner",
    en: {
      name: "The Digital Landlord",
      tagline: "Evergreen Seasonal Assets · Compounding Shelf Portfolio",
      verdict: "Think like a portfolio owner, not a one-hit wonder. By stacking evergreen seasonal kits (2027 planners, tax organizers, wedding budgets, meal systems) across search and marketplaces, each small listing pays rent every month.",
      first1k: [
        "Week 1–2: Launch 1 high-intent seasonal kit 45 days ahead of peak demand (Jan planners, Q1 taxes, spring weddings).",
        "Week 3–6: Publish a free printable sample + cross-link every product inside the PDF footer.",
        "Week 7–12: Expand to 5–8 evergreen SKUs with unified storefront branding so 1 buyer buys 2+ kits.",
      ],
      trap: "Expecting a single $9 listing to pay rent on Day 1 instead of stacking 5 complementary evergreen shelves.",
      pitch: "Ready-to-use 2027 templates engineered with auto-checking formulas — download once, save 10+ hours every season.",
      superpower: "Compounding Multi-SKU Rent",
    },
    ko: {
      name: "디지털 랜드로드",
      tagline: "에버그린 시즌 자산 · 다품목 월세형 포트폴리오",
      verdict: "단타 대박보다 '매달 월세처럼 팔리는 디지털 부동산'을 모으는 전략이 맞습니다. 2027 플래너·세금 정리·웨딩·식단처럼 매년 반복되는 검색 수요 상품 5~8종을 쌓아두면 복리로 매출이 누적됩니다.",
      first1k: [
        "1–2주차: 성수기 45일 전 선점(1월 신년 플래너, 1~4월 세금/재무, 봄 웨딩)으로 첫 에버그린 키트 출시.",
        "3–6주차: 무료 1페이지 샘플 배포 + 모든 PDF 하단에 연관 상품 교차 링크 삽입.",
        "7–12주차: 통일된 브랜드로 5~8개 SKU를 확장해 1명이 2개 이상 묶음 구매하는 구조 완성.",
      ],
      trap: "1만 원짜리 상품 딱 1개 올려두고 첫날 매출이 안 난다고 포기하는 함정 (5개 묶음부터 복리 시작).",
      pitch: "매년 반복되는 계획·정산·예산 관리를 자동 수식 템플릿으로 끝내세요. 한 번 받으면 매 시즌 10시간 이상 아낍니다.",
      superpower: "시간이 지날수록 커지는 디지털 월세",
    },
    axes: { build: 86, speed: 46, audience: 42, leverage: 88 },
    synergyBest: ["asymmetric-closer", "signal-storyteller"],
  },
  {
    id: "leverage-broker",
    code: "CC-08",
    rarity: 12,
    multiplier: 1.38,
    bundleKey: "roas",
    en: {
      name: "The Leverage Broker",
      tagline: "Zero-Inventory Distribution · Affiliate & Sponsor Hub",
      verdict: "You don't need to build heavy software to capture recurring payouts. By curating comparison hubs, ROI calculators, and transparent tool stacks, you earn 20–40% recurring affiliate commissions and B2B sponsorships with zero fulfillment.",
      first1k: [
        "Week 1–2: Build a crisp 1-page comparison or ROI calculator for 3 high-LTV software tools (20–30% recurring commission).",
        "Week 3–6: Write 3 honest 'X vs Y for [specific job]' breakdowns with full affiliate disclosure and concrete numbers.",
        "Week 7–12: Add a $15 starter swipe-file/template upsell so both tool-buyers and DIYers monetize.",
      ],
      trap: "Spamming raw referral links without giving users a genuine calculator, benchmark, or honest tradeoff table first.",
      pitch: "Compare real monthly costs and ROI across the top 3 tools in 20 seconds — transparent math, zero fluff, plus free starter configs.",
      superpower: "Zero Fulfillment · Recurring Cut",
    },
    ko: {
      name: "레버리지 브로커",
      tagline: "무재고 유통 허브 · 반복 제휴 커미션 & 스폰서 모델",
      verdict: "거대한 제품을 직접 개발하지 않아도 높은 마진을 가져갈 수 있습니다. 수익형 소프트웨어 비교 허브·ROI 계산기·검증된 툴 스택을 투명하게 큐레이션해 20~40% 반복 제휴 커미션과 스폰서 수익을 얻는 구조가 최적입니다.",
      first1k: [
        "1–2주차: 단가 높은 SaaS·AI 툴 3종(반복 커미션 20~30%)의 실제 비용·ROI 비교 계산기 1페이지 구축.",
        "3–6주차: 솔직한 장단점과 실측 수치로 '직군별 A vs B 비교' 가이드 3편 발행(제휴 고지 준수).",
        "7–12주차: 세팅 가이드 키트(1.9만 원)를 함께 붙여 툴 가입자와 DIY 독자 양쪽에서 수익화.",
      ],
      trap: "가치 있는 비교표나 계산기 없이 단순 추천 링크만 뿌려 신뢰를 잃는 함정.",
      pitch: "상위 3개 툴의 실제 월 비용과 투자대비효율(ROI)을 20초 만에 비교하세요. 과장 없는 실측 수치와 무료 초기 세팅법까지 제공합니다.",
      superpower: "재고·CS 0원 · 반복 커미션",
    },
    axes: { build: 64, speed: 72, audience: 70, leverage: 95 },
    synergyBest: ["ghost-architect", "weekend-operator"],
  },
];

export function evaluateAnswers(answersMap) {
  const totals = { build: 0, speed: 0, audience: 0, leverage: 0 };
  let hours = 8;
  let skill = "systems";
  let trap = "perfection";

  for (const q of QUESTIONS) {
    const chosenId = answersMap[q.id];
    const opt = q.options.find((o) => o.id === chosenId) || q.options[0];
    if (opt.scores) {
      totals.build += opt.scores.build || 0;
      totals.speed += opt.scores.speed || 0;
      totals.audience += opt.scores.audience || 0;
      totals.leverage += opt.scores.leverage || 0;
    }
    if (opt.hours) hours = opt.hours;
    if (opt.skill) skill = opt.skill;
    if (opt.trap) trap = opt.trap;
  }

  // Normalize user axes to 0..100 for radar/bar & nearest-archetype matching
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const userAxes = {
    build: clamp(Math.round(52 + totals.build * 4.6), 12, 98),
    speed: clamp(Math.round(52 + totals.speed * 5.0), 12, 98),
    audience: clamp(Math.round(50 + totals.audience * 5.2), 12, 98),
    leverage: clamp(Math.round(52 + totals.leverage * 4.5), 18, 98),
  };

  // Weighted Euclidean distance to all 8 archetypes (all 8 guaranteed reachable)
  let best = ARCHETYPES[0];
  let bestDist = Infinity;
  for (const arch of ARCHETYPES) {
    const db = (userAxes.build - arch.axes.build) * 1.15;
    const ds = (userAxes.speed - arch.axes.speed) * 1.1;
    const da = (userAxes.audience - arch.axes.audience) * 1.15;
    const dl = (userAxes.leverage - arch.axes.leverage) * 0.9;
    const dist = Math.sqrt(db * db + ds * ds + da * da + dl * dl);
    if (dist < bestDist) {
      bestDist = dist;
      best = arch;
    }
  }

  // Realistic 90-day monthly side-income ceiling band (USD + KRW)
  const baseLow = Math.round((hours * 75 * best.multiplier) / 50) * 50;
  const baseHigh = Math.round((hours * 165 * best.multiplier) / 100) * 100;
  const leverageIndex = clamp(
    Math.round((userAxes.build * 0.28 + userAxes.leverage * 0.37 + userAxes.audience * 0.18 + userAxes.speed * 0.17)),
    42,
    98
  );

  return {
    archetype: best,
    userAxes,
    hours,
    skill,
    trap,
    leverageIndex,
    monthlyBandUsd: { low: Math.max(400, baseLow), high: Math.max(1100, baseHigh) },
    monthlyBandKrwMan: {
      low: Math.round((Math.max(400, baseLow) * 1380) / 100000) * 10,
      high: Math.round((Math.max(1100, baseHigh) * 1380) / 100000) * 10,
    },
  };
}

export function computeSynergy(archIdA, archIdB) {
  const a = ARCHETYPES.find((x) => x.id === archIdA) || ARCHETYPES[0];
  const b = ARCHETYPES.find((x) => x.id === archIdB) || ARCHETYPES[1];
  if (a.id === b.id) {
    return {
      score: 76,
      a,
      b,
      titleEn: "Mirror Operators — Fast Alignment, Watch Distribution Blindspot",
      titleKo: "미러 오퍼레이터 — 호흡은 완벽, 마케팅·유통 역할 분담 필수",
      descEn: "You share the exact same instincts. Split ownership strictly: one person owns shipping, the other owns weekly distribution & outreach.",
      descKo: "사고방식이 완전히 통하는 조합입니다. 단, 둘 다 같은 일만 하지 않도록 한 명은 제작, 한 명은 매주 유통·세일즈로 역할을 명확히 나누세요.",
    };
  }
  const isBestPair = a.synergyBest.includes(b.id) || b.synergyBest.includes(a.id);
  const compBuild = Math.abs(a.axes.build - b.axes.build);
  const compAud = Math.abs(a.axes.audience - b.axes.audience);
  const rawScore = isBestPair ? 92 + ((compBuild + compAud) % 7) : 78 + Math.min(13, Math.round((compBuild + compAud) / 11));
  const score = Math.min(99, rawScore);

  const builder = a.axes.build >= b.axes.build ? a : b;
  const grower = a.axes.audience >= b.axes.audience ? a : b;

  return {
    score,
    a,
    b,
    titleEn: isBestPair ? "Powerhouse Co-Build Pair (Top 8% Synergy)" : "Balanced Side-Hustle Duo",
    titleKo: isBestPair ? "최상위 공동 창업 시너지 (상위 8% 조합)" : "균형 잡힌 사이드 프로젝트 듀오",
    descEn: `${builder.en.name} ships the core asset in 48h while ${grower.en.name} drives traffic and closing. Best joint weekend sprint: 1 free micro-tool + $15 playbook split 50/50.`,
    descKo: `${builder.ko.name}가 48시간 안에 핵심 자산을 만들고, ${grower.ko.name}가 트래픽과 전환을 책임지는 구조가 최적입니다. 추천 주말 합작: 무료 웹툴 1개 + 1.9만 원 키트 50:50 수익 분배.`,
  };
}
