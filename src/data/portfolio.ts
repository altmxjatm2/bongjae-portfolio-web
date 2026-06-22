/**
 * Single source of truth for the portfolio content.
 *
 * Edit copy and data here — components read from these structures so the page
 * stays maintainable. Korean line breaks are intentional: `\n` is rendered as a
 * visual line break in headings, so the narrative reads with the right rhythm.
 */

export const NOTION_URL =
  "https://aiplease.notion.site/1cf438aaa7904cf4b567c94d8ccadbc7?source=copy_link";

/* -------------------------------------------------------------------------- */
/* Profile + navigation                                                       */
/* -------------------------------------------------------------------------- */

export const profile = {
  name: "Bongjae Kim",
  nameKo: "김봉재",
  role: "Brand & Growth Marketer",
  /** Drop public/profile.jpg (or .png) and it is used automatically. */
  profileImage: "/profile.png",
  /** Shown inside the elegant placeholder when no image file exists. */
  initials: "BK",
};

export const nav: { label: string; href: string }[] = [
  { label: "Story", href: "#starting-point" },
  { label: "Proof", href: "#proof" },
  { label: "System", href: "#operating-system" },
];

/* -------------------------------------------------------------------------- */
/* Hero                                                                        */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: "BRAND & GROWTH MARKETER",
  headline: ["광고가 어려운 시장에서,", "성장은 광고가 아니라", "시스템으로 만들었습니다."],
  subcopy:
    "처음엔 브랜드 기준도, CRM도, 오프라인 경험도 없었습니다. 저는 그때마다 회사의 다음 성장 문제를 찾고, 필요한 마케팅 기능을 직접 만들어 팀의 시스템으로 남겼습니다.",
  proofLine:
    "온라인 매출 12배 성장에 기여하고, 쇼룸 월 매출 1.3억, AI Overview 노출 월 5만회까지 만든 그로스형 마케터 김봉재입니다.",
  cta: { label: "3분 스토리 읽기", href: "#starting-point" },
};

/* -------------------------------------------------------------------------- */
/* Starting Point — Growth Gap diagnostic cards                               */
/* -------------------------------------------------------------------------- */

export const growthGap = {
  eyebrow: "STARTING POINT",
  headline: ["화려한 캠페인보다 먼저,", "비어 있는 시스템을 채워야 했습니다."],
  lead: "광고는 막혀 있었고, 브랜드 기준은 없었고, 들어온 고객을 전환과 경험으로 이어주는 구조도 약했습니다. 제가 처음 한 일은 더 큰 캠페인이 아니라, 성장의 빈칸을 찾는 일이었습니다.",
  cards: [
    {
      label: "GAP 01",
      title: ["광고", "제약"],
      body: "전자담배 산업은 직접 광고가 어려운 시장이었습니다. 그래서 브랜드 자체가 유입 채널이 되어야 했습니다.",
      needed: "오가닉 유입 구조",
    },
    {
      label: "GAP 02",
      title: ["브랜드", "기준 부재"],
      body: "규제·총판·차별화 리스크가 동시에 존재했습니다. 콘텐츠를 만들기 전에, 우리가 어떤 브랜드인지부터 정의해야 했습니다.",
      needed: "브랜드 운영체계",
    },
    {
      label: "GAP 03",
      title: ["전환·경험", "시스템 부재"],
      body: "들어온 고객을 구매와 재구매로 이어주는 CRM도, 브랜드를 실제로 경험하게 할 오프라인 접점도 부족했습니다.",
      needed: "CRM · 오프라인 경험 루프",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Proof Strip — headline KPI cards                                            */
/* -------------------------------------------------------------------------- */

export type ProofStat = {
  value: string;
  /** Optional unit shown in a lighter weight after the value. */
  unit?: string;
  label: string;
  detail: string;
  /** Visually emphasize the figure with the accent / growth color. */
  accent?: "blue" | "green";
};

export const proof = {
  title: "제약을 시스템으로 바꾼 결과",
  stats: [
    {
      value: "12",
      unit: "x",
      label: "온라인 매출 성장에 기여",
      detail: "4,700만 → 5.7억 / 월",
      accent: "blue",
    },
    {
      value: "32,094",
      unit: "%",
      label: "CRM 총 ROAS",
      detail: "3개월 매출 기여 9,200만 원",
      accent: "green",
    },
    {
      value: "1.3억",
      unit: "/月",
      label: "쇼룸 월 합산 매출",
      detail: "6개월 만에 3,100만 → 1.3억",
    },
    {
      value: "5만회",
      unit: "/月",
      label: "AI Overview 노출",
      detail: "거의 전무 → 최근 6~7월 기준 월 5만회",
    },
    {
      value: "1 → 4",
      label: "브랜드팀 시스템화",
      detail: "혼자 하던 일을 팀의 운영체계로",
    },
  ] satisfies ProofStat[],
};

/* -------------------------------------------------------------------------- */
/* Story Pivot                                                                 */
/* -------------------------------------------------------------------------- */

export const storyPivot = {
  title: ["저는 채널을 고른 것이 아니라,", "회사의 다음 성장 문제를 따라 이동했습니다."],
  lines: [
    { lead: "브랜드 기준이 없을 때는", build: "브랜드 운영체계를," },
    { lead: "유입이 필요할 때는", build: "오가닉 채널을," },
    { lead: "전환과 재구매가 병목일 때는", build: "CRM을," },
    { lead: "고객 경험이 필요할 때는", build: "오프라인과 쇼룸을," },
    { lead: "AI 검색 시대가 오자", build: "AEO와 자동화를 만들었습니다." },
  ],
};

/* -------------------------------------------------------------------------- */
/* Chapter 01 — Brand Operating System                                         */
/* -------------------------------------------------------------------------- */

export const chapter01 = {
  label: "CHAPTER 01",
  title: ["콘텐츠를 만들기 전에,", "성장의 기준부터 세웠습니다."],
  body: [
    "입사 당시 문제는 단순한 브랜딩 부재가 아니었습니다. 규제 리스크, 총판 리스크, 차별화 리스크가 동시에 존재했고, 팀 안에는 브랜드를 판단할 기준과 협업 시스템도 없었습니다.",
    "그래서 브랜드 정의, 브랜드 아키텍처, Notion 협업 시스템, 피드백 문화와 실행 방식을 먼저 만들었습니다. 임원진에게는 “마일스톤만 정해주시면, 방법은 팀이 찾겠습니다”라고 제안했고, 혼자 하던 브랜드 업무를 4명이 반복할 수 있는 운영체계로 바꿨습니다.",
  ],
  callout: {
    label: "Brand Team",
    value: "1 → 4",
    description: "혼자 하던 일을 팀의 시스템으로 전환",
  },
};

export const brandSystem = {
  label: "BRAND OPERATING SYSTEM",
  title: ["From scattered execution", "to repeatable brand decisions"],
  subtitle: "브랜딩 개념이 없던 팀에 브랜드 기준, 협업 구조, 실행 방식을 이식했습니다.",
  before: {
    label: "BEFORE",
    title: "기준 없는 실행",
    items: [
      "대행사 의존",
      "텔레그램 + 엑셀 중심 협업",
      "브랜드 판단 기준 부재",
      "콘텐츠 운영 기준 부재",
      "피드백 방식 비정형",
    ],
  },
  after: {
    label: "AFTER",
    title: "반복 가능한 운영체계",
    items: [
      "브랜드 정의",
      "Brand Architecture",
      "Notion DB / Kanban",
      "Asset Library",
      "Feedback Loop",
      "Execution Board",
    ],
  },
  changes: [
    {
      key: "Decision 기준",
      from: "없음",
      to: "Purpose · Voice · Personality · Audience",
    },
    {
      key: "Workflow",
      from: "분산된 커뮤니케이션",
      to: "Notion 기반 협업 시스템",
    },
    {
      key: "Team",
      from: "1인 실행",
      to: "4명이 반복 가능한 팀 운영체계",
    },
  ],
  footer: {
    value: "Brand Team 1 → 4",
    description: "혼자 하던 브랜드 업무를 팀의 시스템으로 전환",
  },
};

/* -------------------------------------------------------------------------- */
/* Data Snapshots                                                              */
/* -------------------------------------------------------------------------- */

export type SnapshotStat = {
  value: string;
  unit?: string;
  label: string;
  detail?: string;
  accent?: "blue" | "green";
};

export const organicSnapshot = {
  title: "브랜드가 기준이 되자, 유입도 달라졌습니다.",
  stats: [
    {
      value: "20",
      unit: "x",
      label: "인스타그램 팔로워 성장",
      detail: "200 → 4,100",
      accent: "green",
    },
    {
      value: "20–40만",
      label: "월간 조회수",
      detail: "광고가 어려운 시장에서 만든 오가닉 도달",
    },
  ] satisfies SnapshotStat[],
};

export const crmSnapshot = {
  title: ["들어온 고객을 놓치지 않기 위해,", "전환과 재구매 시스템도 함께 만들었습니다."],
  stats: [
    {
      value: "32,094",
      unit: "%",
      label: "CRM 총 ROAS",
      accent: "green",
    },
    {
      value: "9,200만",
      unit: "원",
      label: "3개월 매출 기여",
    },
    {
      value: "28.59",
      unit: "%",
      label: "CRM 전환율",
    },
  ] satisfies SnapshotStat[],
};

/* -------------------------------------------------------------------------- */
/* Chapter 02 — Offline & Showroom                                             */
/* -------------------------------------------------------------------------- */

export const chapter02 = {
  label: "CHAPTER 02",
  title: ["온라인의 관심을,", "실제 경험과 매출로 옮겼습니다."],
  body: [
    "온라인에서 브랜드 관심은 커졌지만, 고객이 브랜드를 직접 경험하고 구매할 접점은 부족했습니다.",
    "그래서 팝업과 페스티벌을 넘어, 쇼룸 4개 매장의 오픈과 운영 구조를 직접 만들었습니다. 가장 어려웠던 일은 단순히 매장을 여는 것이 아니라, 브랜드 전략에 맞는 부지를 찾고 계약까지 연결하는 일이었습니다.",
    "인테리어 업체 선정, 일정 조율, 매장 컨셉, 운영 방식까지 정리하며 6개월 만에 쇼룸 월 합산 매출을 3,100만에서 1.3억 수준으로 키웠습니다.",
  ],
};

export const retailProof = {
  label: "RETAIL GROWTH PROOF",
  mainValue: "6개월",
  mainTransition: "3,100만 → 1.3억 / 月",
  description: "쇼룸 4개 매장 월 합산 매출",
  subMetrics: [
    {
      key: "4 Showrooms",
      value: "연남 · 이태원 · 성신여대 · 연희",
    },
    {
      key: "Built from zero",
      value: "부지 선정 · 계약 · 인테리어 · 매장 컨셉 · 운영 구조",
    },
    {
      key: "Hardest part",
      value: "브랜드 전략에 맞는 부지를 찾고 계약까지 연결하는 일",
    },
  ],
};

export const gallery = {
  title: "From Interest to Experience",
  description:
    "온라인에서 만든 관심이 실제 공간, 행사, 구매 경험으로 이어진 장면들입니다.",
  items: [
    {
      src: "/offline/showroom-main.jpg",
      category: "Showroom",
      title: "브랜드 경험을 위한 쇼룸 공간",
      caption: "온라인에서 만든 관심을 실제 방문 경험으로 연결한 공간",
    },
    {
      src: "/offline/showroom-detail.jpg",
      category: "Showroom",
      title: "제품이 아니라 경험으로 기억되는 공간",
      caption: "브랜드 무드와 제품 진열, 고객 동선을 함께 설계",
    },
    {
      src: "/offline/customer-experience.jpg",
      category: "Retail",
      title: "고객이 직접 경험하는 접점",
      caption: "방문, 상담, 구매로 이어지는 오프라인 고객 경험",
    },
    {
      src: "/offline/event-popup.jpg",
      category: "Popup",
      title: "오프라인 행사 현장",
      caption: "브랜드를 직접 경험하게 만든 팝업과 페스티벌 접점",
    },
    {
      src: "/offline/paradise-booth.jpg",
      category: "Festival",
      title: "대형 행사에서의 브랜드 경험",
      caption: "규모 있는 부스 운영으로 온라인 밖 접점을 확장",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Chapter 03 — AEO & AI Overview                                              */
/* -------------------------------------------------------------------------- */

export const chapter03 = {
  label: "CHAPTER 03",
  title: ["검색에서 발견되는 브랜드를 넘어,", "AI가 답변하는 브랜드로 확장했습니다."],
  body: [
    "검색 환경은 빠르게 바뀌고 있었습니다. 이제 브랜드는 검색 결과에 노출되는 것에서 끝나지 않고, AI가 답변을 만들 때 참고하고 추천할 수 있는 구조로 정리되어야 했습니다.",
    "그래서 질문형 콘텐츠, 검색 의도 기반 페이지 구조, AI Overview에 적합한 답변형 콘텐츠를 실험했습니다.",
    "그 결과 거의 전무했던 AI Overview 노출을 최근 6~7월 기준 월 5만회 수준까지 성장시켰습니다.",
  ],
  note: "AEO는 AI 검색과 답변 환경에서 브랜드가 추천 후보로 등장하도록 콘텐츠를 구조화하는 작업입니다.",
  callout: {
    label: "AI Overview",
    value: "거의 전무 → 월 5만회",
    description: "최근 6~7월 기준",
  },
};

export const aeoPreview = {
  steps: [
    { key: "Query intent", note: "검색 의도 정의" },
    { key: "Answer-ready content", note: "답변형 콘텐츠 설계" },
    { key: "Structured page", note: "구조화된 페이지" },
    { key: "AI Overview exposure", note: "추천 후보로 등장" },
  ],
  chart: {
    label: "AI Overview 노출",
    from: "거의 전무",
    to: "월 5만회",
    /** Relative bar heights (0–100) for the mini chart. */
    bars: [4, 7, 12, 22, 38, 64, 100],
  },
};

/* -------------------------------------------------------------------------- */
/* Operating System                                                            */
/* -------------------------------------------------------------------------- */

export const operatingSystem = {
  title: ["제가 일하는 방식은 하나입니다.", "없으면 만들고, 되면 시스템으로 남깁니다."],
  steps: [
    {
      no: "01",
      title: "Find the Bottleneck",
      body: "지금 성장을 막는 가장 큰 제약을 먼저 정의합니다.",
    },
    {
      no: "02",
      title: "Build the Missing Function",
      body: "팀에 없는 기능이라도 직접 배우고 작게 도입합니다.",
    },
    {
      no: "03",
      title: "Prove with Data",
      body: "감이 아니라 숫자로 확대·중단을 판단합니다.",
    },
    {
      no: "04",
      title: "Transfer to Team",
      body: "노션, DB, 매뉴얼, 자동화로 팀이 반복할 수 있게 만듭니다.",
    },
    {
      no: "05",
      title: "Move to Next Problem",
      body: "기능이 자리 잡으면 다음 성장 문제로 이동합니다.",
    },
  ],
  footnote: "반복 업무는 Apify → Make → OpenAI → Notion 자동화 파이프라인으로 전환했습니다.",
};

/* -------------------------------------------------------------------------- */
/* Final CTA                                                                   */
/* -------------------------------------------------------------------------- */

export const finalCta = {
  title: [
    "숫자는 결과입니다.",
    "제가 더 보여주고 싶은 것은,",
    "그 숫자가 나오기까지의 판단 과정입니다.",
  ],
  body: "이 웹사이트에는 핵심 성과만 남겼습니다. 문제 정의, 가설, 데이터 해석, 실행 과정, 실패와 조정 과정은 Notion 포트폴리오에 더 자세히 정리했습니다.",
  cta: { label: "Notion에서 전체 케이스 보기", href: NOTION_URL },
};
