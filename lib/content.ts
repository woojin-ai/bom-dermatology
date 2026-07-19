export const studio = {
  name: "BOM DERMATOLOGY",
  shortName: "BOM",
  nameKo: "봄피부과의원",
  neighborhood: "신사",
  phone: "02-7890-1234",
  phoneHref: "tel:0278901234",
  address: "서울 강남구 도산대로 55, 3층",
  hours: [
    { label: "평일", value: "10:00 – 19:30" },
    { label: "토요일", value: "10:00 – 15:00" },
    { label: "일 · 공휴일", value: "휴진" },
  ],
  founded: 2018,
};

export const nav = [
  { label: "홈", href: "#top" },
  { label: "진료 분야", href: "#programs" },
  { label: "진료 원칙", href: "#principles" },
  { label: "원장 소개", href: "#trainers" },
  { label: "후기", href: "#reviews" },
  { label: "오시는길", href: "#visit" },
];

export const heroStats = [
  { label: "누적 진료", value: "12,000+" },
  { label: "진료 연차", value: "9년" },
  { label: "평균 만족도", value: "4.8 / 5" },
  { label: "오픈", value: "2018년" },
];

export const whyUs = [
  {
    title: "원장 직접 진료",
    description: "위임 없이, 예약하신 원장이 처음부터 끝까지 직접 진료합니다.",
  },
  {
    title: "순한 성분 우선",
    description: "자극적인 시술보다 피부 장벽을 지키는 방법을 먼저 권합니다.",
  },
  {
    title: "충분한 상담 시간",
    description: "진료 한 건당 최소 시간을 확보해 급하게 보지 않습니다.",
  },
  {
    title: "기록 기반 관리",
    description: "방문마다 피부 상태를 기록해 변화를 객관적으로 함께 확인합니다.",
  },
];

export const programs = [
  {
    id: "acne",
    title: "여드름 · 염증성 피부",
    englishTitle: "Acne & Inflammatory Skin",
    description: "원인을 먼저 찾고, 필요한 만큼만 치료합니다. 보험 진료 가능합니다.",
    schedule: "초진 상담 30분 이상",
    image: "/images/program-acne.png",
  },
  {
    id: "pigmentation",
    title: "색소 · 미백 케어",
    englishTitle: "Pigmentation Care",
    description: "피부 타입에 맞는 순한 방법부터 단계적으로 접근합니다.",
    schedule: "피부 타입 진단 포함",
    image: "/images/program-pigmentation.png",
  },
  {
    id: "antiaging",
    title: "안티에이징",
    englishTitle: "Anti-Aging",
    description: "무리하지 않는 범위에서 자연스러운 관리 방법을 권합니다.",
    schedule: "정기 관리 플랜 상담",
    image: "/images/program-antiaging.png",
  },
  {
    id: "general",
    title: "일반 피부질환",
    englishTitle: "General Dermatology",
    description: "습진, 두드러기 등 일상적인 피부질환도 성심껏 진료합니다.",
    schedule: "건강보험 적용",
    image: "/images/program-general.png",
  },
];

export const skinProcessSteps = [
  {
    step: "01",
    title: "피부 상태 진단",
    description: "문진과 피부 분석을 통해 지금 피부 타입과 상태를 먼저 정확히 파악합니다.",
  },
  {
    step: "02",
    title: "맞춤 처방",
    description: "진단 결과를 바탕으로 순한 방법부터, 꼭 필요한 만큼만 단계적으로 처방합니다.",
  },
  {
    step: "03",
    title: "사후관리",
    description: "치료 후에도 경과를 기록해 변화를 함께 확인하며 꾸준히 관리합니다.",
  },
];

export const trainers = [
  {
    name: "서지안",
    role: "대표원장 · 피부과 전문의",
    bio: "성분과 원리를 먼저 설명합니다. 무리한 치료는 권하지 않는 것이 원칙입니다.",
    image: "/images/doctor-jian.png",
  },
  {
    name: "홍민석",
    role: "피부과 전문의",
    bio: "여드름 · 염증성 피부질환 진료가 전문입니다. 보험 진료도 성심껏 봅니다.",
    image: "/images/doctor-minseok.png",
  },
];

export const galleryImages = [
  { src: "/images/gallery-reception.png", alt: "BOM DERMATOLOGY 리셉션" },
  { src: "/images/gallery-treatment.png", alt: "진료실" },
  { src: "/images/gallery-consult.png", alt: "상담실" },
  { src: "/images/gallery-waiting.png", alt: "대기 공간" },
  { src: "/images/gallery-lab.png", alt: "피부 분석실" },
];

export const testimonials = [
  {
    quote: "여드름 때문에 갔는데 무조건 시술을 권하지 않고 원인부터 짚어주셨어요.",
    name: "20대 환자",
    detail: "여드름 진료 후기",
  },
  {
    quote: "설명을 정말 자세히 해주셔서 이해하고 결정할 수 있었어요.",
    name: "30대 환자",
    detail: "상담 후기",
  },
  {
    quote: "보험 진료도 성심껏 봐주셔서 좋았습니다.",
    name: "40대 환자",
    detail: "일반 진료 후기",
  },
  {
    quote: "상담 시간이 충분해서 급하게 진행한다는 느낌이 없었어요.",
    name: "환자 후기",
    detail: "상담 후기",
  },
];

export const interestOptions = [
  "여드름 · 염증성 피부",
  "색소 · 미백 케어",
  "안티에이징",
  "일반 피부질환",
];
