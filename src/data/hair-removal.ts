// 제모 페이지 전용 데이터 (가격은 skin-procedures.ts 의 hair-removal 을 그대로 사용)
// 부위 → 탭(얼굴/상체/하체) + 그림에서 칠할 영역

export type Region = "face" | "upper" | "lower";
export type Area =
  | "glabella"
  | "hairline"
  | "philtrum"
  | "chin"
  | "cheeks"
  | "beard"
  | "armpit"
  | "upperArm"
  | "forearm"
  | "hand"
  | "chest"
  | "belly"
  | "thigh"
  | "calf"
  | "foot";

export const REGION_LABEL: Record<Region, string> = {
  face: "얼굴",
  upper: "상체",
  lower: "하체",
};

// 가격표 부위 이름 → 영역
export const AREA_MAP: Record<string, { region: Region; areas: Area[] }> = {
  // 여성
  인중: { region: "face", areas: ["philtrum"] },
  "얼굴 전체": { region: "face", areas: ["glabella", "philtrum", "cheeks"] },
  겨드랑이: { region: "upper", areas: ["armpit"] },
  "겨드랑이 양쪽": { region: "upper", areas: ["armpit"] },
  "팔 상완": { region: "upper", areas: ["upperArm"] },
  "팔 하완": { region: "upper", areas: ["forearm"] },
  "팔 전체": { region: "upper", areas: ["upperArm", "forearm"] },
  "손가락·손등": { region: "upper", areas: ["hand"] },
  "종아리·무릎 전면": { region: "lower", areas: ["calf"] },
  허벅지: { region: "lower", areas: ["thigh"] },
  "다리 전체": { region: "lower", areas: ["thigh", "calf"] },
  "발가락·발등": { region: "lower", areas: ["foot"] },
  // 남성
  풀페이스: { region: "face", areas: ["beard", "philtrum"] },
  "풀페이스 (쿨맨)": { region: "face", areas: ["beard", "philtrum"] },
  "인중+턱끝": { region: "face", areas: ["philtrum", "chin"] },
  헤어라인: { region: "face", areas: ["hairline"] },
  "가슴 전면": { region: "upper", areas: ["chest"] },
  배렛나루: { region: "upper", areas: ["belly"] },
};

// 부위 그림 (원장님 제공 모델 이미지, 348x467) 위에 칠할 영역
export type View = "face" | "arms" | "stand" | "legs";
type Shape =
  | { e: [number, number, number, number] } // 타원 cx cy rx ry
  | { l: [number, number, number, number, number] } // 굵은 선 x1 y1 x2 y2 두께
  | { p: string }; // 경로
export type AreaShape = { view: View; shapes: Shape[] };

export const IMG_SIZE: Record<View, { w: number; h: number }> = {
  face: { w: 348, h: 467 },
  arms: { w: 348, h: 467 },
  stand: { w: 348, h: 467 },
  legs: { w: 420, h: 467 }, // 앞모습 + 뒷모습
};
export const HAIR_IMG = (g: "women" | "men", v: View) =>
  `/hair/${g === "women" ? "w" : "m"}-${v}.webp`;
export const DEFAULT_VIEW: Record<Region, View> = {
  face: "face",
  upper: "stand",
  lower: "legs",
};

export const AREA_SHAPES: Record<
  "women" | "men",
  Partial<Record<Area, AreaShape>>
> = {
  women: {
    glabella: { view: "face", shapes: [{ e: [175, 150, 13, 12] }] },
    philtrum: { view: "face", shapes: [{ e: [175, 237, 15, 9] }] },
    cheeks: {
      view: "face",
      shapes: [{ e: [122, 228, 22, 30] }, { e: [228, 228, 22, 30] }],
    },
    armpit: {
      view: "arms",
      shapes: [{ e: [147, 108, 8, 14] }, { e: [213, 108, 8, 14] }],
    },
    hairline: {
      view: "face",
      shapes: [
        {
          p: "M102 128 Q104 64 175 58 Q246 64 248 128 Q238 84 175 78 Q112 84 102 128 Z",
        },
      ],
    },
    upperArm: {
      view: "stand",
      shapes: [
        { l: [132, 100, 126, 174, 18] },
        { l: [216, 100, 222, 174, 18] },
      ],
    },
    forearm: {
      view: "stand",
      shapes: [
        { l: [126, 174, 123, 240, 15] },
        { l: [222, 174, 225, 240, 15] },
      ],
    },
    hand: {
      view: "stand",
      shapes: [{ e: [121, 257, 11, 17] }, { e: [226, 257, 11, 17] }],
    },
    thigh: {
      view: "legs",
      shapes: [
        { l: [84, 250, 89, 326, 36] },
        { l: [126, 250, 121, 326, 36] },
        { l: [290, 248, 295, 326, 36] },
        { l: [338, 248, 333, 326, 36] },
      ],
    },
    calf: {
      view: "legs",
      shapes: [
        { l: [89, 326, 95, 432, 26] },
        { l: [121, 326, 115, 432, 26] },
        { l: [295, 326, 302, 432, 28] },
        { l: [333, 326, 326, 432, 28] },
      ],
    },
    foot: {
      view: "legs",
      shapes: [{ e: [95, 452, 14, 9] }, { e: [118, 452, 14, 9] }],
    },
  },
  men: {
    beard: {
      view: "face",
      shapes: [
        {
          p: "M110 184 L150 184 Q160 192 160 212 L158 226 Q177 234 196 226 L196 212 Q196 192 206 184 L246 184 Q252 222 247 252 Q240 290 214 306 L242 350 Q178 425 114 350 L140 306 Q114 290 107 252 Q102 222 110 184 Z",
        },
      ],
    },
    philtrum: { view: "face", shapes: [{ e: [177, 239, 15, 8] }] },
    chin: { view: "face", shapes: [{ e: [177, 291, 28, 15] }] },
    armpit: {
      view: "arms",
      shapes: [{ e: [128, 106, 9, 14] }, { e: [232, 106, 9, 14] }],
    },
    upperArm: {
      view: "stand",
      shapes: [{ l: [130, 96, 122, 171, 22] }, { l: [230, 96, 238, 171, 22] }],
    },
    forearm: {
      view: "stand",
      shapes: [
        { l: [120, 171, 118, 236, 18] },
        { l: [238, 171, 239, 236, 18] },
      ],
    },
    chest: { view: "stand", shapes: [{ e: [177, 128, 44, 20] }] },
    belly: { view: "stand", shapes: [{ e: [176, 192, 9, 13] }] },
    hand: {
      view: "stand",
      shapes: [{ e: [116, 257, 12, 18] }, { e: [238, 257, 12, 18] }],
    },
    thigh: {
      view: "legs",
      shapes: [
        { l: [80, 282, 79, 337, 38] },
        { l: [131, 282, 133, 337, 38] },
        { l: [288, 282, 287, 337, 38] },
        { l: [342, 282, 346, 337, 38] },
      ],
    },
    calf: {
      view: "legs",
      shapes: [
        { l: [79, 337, 74, 432, 30] },
        { l: [133, 337, 140, 432, 30] },
        { l: [287, 337, 280, 432, 30] },
        { l: [346, 337, 354, 432, 30] },
      ],
    },
    foot: {
      view: "legs",
      shapes: [{ e: [72, 452, 16, 10] }, { e: [142, 452, 16, 10] }],
    },
  },
};

// 제모 3대 장비 스펙 비교 (제조사·인허가 공개 자료 기준)
export const DEVICE_SPECS = {
  headers: ["클라리티2", "젠틀맥스 프로", "아포지 엘리트+"],
  rows: [
    { label: "제조사", values: ["루트로닉", "캔델라", "사이노슈어"] },
    {
      label: "파장",
      values: ["755 + 1064nm", "755 + 1064nm", "755 + 1064nm"],
    },
    { label: "최대 스팟", values: ["25mm", "24mm", "24mm"] },
    { label: "펄스 폭", values: ["0.1~300ms", "0.25~100ms", "0.1~300ms"] },
    {
      label: "냉각 방식",
      values: ["냉각가스 + 냉풍", "냉각가스", "냉풍"],
    },
  ],
};

export const HAIR_TYPES = [
  {
    type: "굵고 진한 털",
    how: "에너지를 빠르게 흡수해 열이 몰리기 쉬워, 펄스를 길게 잡아 천천히 열을 전달합니다.",
  },
  {
    type: "가늘고 밝은 털",
    how: "반응할 색소가 적어, 출력과 조사 횟수를 조정해 모근까지 열이 닿게 합니다.",
  },
  {
    type: "털이 빽빽한 부위",
    how: "열이 한꺼번에 쌓이지 않도록 구간을 나눠서 조사합니다.",
  },
  {
    type: "피부톤이 어두운 경우",
    how: "피부 표면 반응을 줄이기 위해 파장·출력을 조정하고 쿨링을 충분히 씁니다.",
  },
];

export const STEPS = [
  {
    when: "시술 전",
    what: "신경 쓰이는 부위를 직접 짚어 주시면, 범위를 함께 정합니다.",
  },
  {
    when: "시술 중",
    what: "피부 반응을 보면서 출력과 쿨링을 그때그때 조절합니다.",
  },
  {
    when: "시술 후",
    what: "거울로 직접 확인하시고, 놓친 곳이 없을 때 마무리합니다.",
  },
];

export const INFO = [
  { label: "TIME", title: "시술 시간", value: "부위에 따라 5~40분" },
  { label: "ANESTHESIA", title: "마취", value: "꼼꼼한 마취크림" },
  { label: "RECOVERY", title: "회복", value: "바로 일상생활 가능" },
  { label: "CYCLE", title: "권장 간격", value: "4~8주 간격" },
];

export const RECOMMEND = [
  "면도·왁싱을 매번 하기 번거로우신 분",
  "면도 후 붉어짐·트러블이 자주 생기시는 분",
  "통증이 걱정돼 레이저 제모를 미뤄 오신 분",
  "예전에 제모를 받았지만 남은 털이 신경 쓰이시는 분",
  "부위별로 꼼꼼하게 받고 싶으신 분",
];

export const QNA = [
  {
    q: "몇 번 받아야 하나요?",
    a: "부위와 털의 굵기, 호르몬 영향에 따라 다릅니다. 보통 여성은 5~10회, 남성 수염은 10회 이상 받는 경우가 많습니다. 시간이 지나 일부 털이 다시 자랄 수 있어 영구적인 제거를 약속드리지는 않습니다.",
  },
  {
    q: "많이 아픈가요?",
    a: "고무줄로 가볍게 튕기는 듯한 따끔함과 열감이 있습니다. 이현한방병원은 통증을 줄이기 위해 냉각가스를 항상 최대로 사용하고, 마취크림도 꼼꼼하게 바르고 진행합니다.",
  },
  {
    q: "시술 간격은 어떻게 되나요?",
    a: "털이 자라는 주기에 맞춰 4~8주 간격을 권합니다. 너무 빠르면 반응할 털이 적고, 너무 늦으면 다시 자란 털 때문에 효과를 이어가기 어렵습니다.",
  },
  {
    q: "면도는 꼭 하고 와야 하나요?",
    a: "네. 시술 전날이나 당일 면도해 주세요. 털이 길면 피부 표면에서 열이 생겨 자극이 커집니다. 레이저는 모근에 반응해야 하므로 뽑거나 왁싱은 피해 주세요.",
  },
  {
    q: "다른 피부 시술과 같이 받을 수 있나요?",
    a: "토닝이나 피부관리와 같은 날 받으실 수 있습니다. 같은 날 받으셨다면 진정·보습 관리에 더 신경 써 주세요.",
  },
  {
    q: "제모 후 오돌토돌하게 올라왔어요.",
    a: "열에 대한 일시적인 모낭 반응일 수 있으며 대부분 며칠 안에 가라앉습니다. 손으로 짜지 말고 보습해 주시고, 붓기나 통증이 심해지면 바로 연락 주세요.",
  },
  {
    q: "어떤 장비로 제모하나요?",
    a: "클라리티2 레이저로 시술합니다. 냉각가스 기능을 최대치로 작동합니다.",
  },
  {
    q: "시술 시간은 얼마나 걸리나요?",
    a: "부위에 따라 5~40분 걸립니다.",
  },
  {
    q: "시술 당일 샤워해도 되나요?",
    a: "네, 당일 샤워는 가능합니다. 사우나와 때밀이는 피해 주세요.",
  },
];

export const PREP = [
  "시술 전날 또는 당일, 시술 부위를 면도하고 오세요. 뽑거나 왁싱은 피해 주세요.",
  "시술 후 털은 1~3주에 걸쳐 자연스럽게 빠집니다. 억지로 뽑지 말고 기다려 주세요.",
];
