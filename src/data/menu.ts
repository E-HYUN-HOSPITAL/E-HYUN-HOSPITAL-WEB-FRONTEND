export type SubMenuItem = {
  label: string;
  key: string;
  type: "scroll" | "link";
};

export type MainMenuItem = {
  label: string;
  key: string;
  /** 상단 메뉴 글자를 눌렀을 때 바로 이동할 주소 */
  href?: string;
  /** 모바일 메뉴 묶음 */
  group: "info" | "clinic" | "beauty";
  children: SubMenuItem[];
};

export const HEADER_MENU: MainMenuItem[] = [
  {
    label: "병원안내",
    key: "intro_main",
    group: "info",
    children: [
      { label: "병원 소개", key: "introduce", type: "scroll" },
      { label: "장비안내", key: "equipment", type: "scroll" },
      { label: "병원내부 사진", key: "hospital", type: "scroll" },
      { label: "비급여 항목 안내", key: "noncovered", type: "scroll" },
      { label: "오시는 길", key: "route", type: "scroll" },
    ],
  },
  {
    label: "통증 클리닉",
    key: "pain",
    href: "/pain",
    group: "clinic",
    children: [
      { label: "초음파 통증 진료", key: "/pain", type: "link" },
      { label: "C-arm 신경차단술", key: "/pain/c-arm", type: "link" },
    ],
  },
  {
    label: "입원재활",
    key: "rehab",
    href: "/rehab",
    group: "clinic",
    children: [
      { label: "입원 식사", key: "/rehab#meal", type: "link" },
      { label: "병실·족욕실", key: "/rehab#room", type: "link" },
      { label: "무릎·어깨 CPM", key: "/rehab#cpm", type: "link" },
      { label: "재활 공간", key: "/rehab#facility", type: "link" },
      { label: "자동차보험", key: "/rehab#insurance", type: "link" },
    ],
  },
  {
    label: "암 면역",
    key: "cancer",
    href: "/cancer",
    group: "clinic",
    children: [{ label: "암 면역 클리닉", key: "/cancer", type: "link" }],
  },
  {
    label: "제모",
    key: "hair",
    href: "/skin/hair-removal",
    group: "beauty",
    children: [
      { label: "여성 제모", key: "/skin/hair-removal/women", type: "link" },
      { label: "남성 제모", key: "/skin/hair-removal/men", type: "link" },
    ],
  },
  {
    label: "리프팅",
    key: "lifting",
    href: "/skin/lifting",
    group: "beauty",
    children: [
      { label: "슈링크 유니버스", key: "/skin/lifting/shurink", type: "link" },
      { label: "올리지오", key: "/skin/lifting/oligio", type: "link" },
      { label: "인모드 FX · 포마", key: "/skin/lifting/inmode", type: "link" },
      {
        label: "포텐자 다이아리프팅",
        key: "/skin/lifting/potenza-dia",
        type: "link",
      },
      {
        label: "아이올리지오",
        key: "/skin/lifting/eye",
        type: "link",
      },
      {
        label: "인소닉 물방울리프팅",
        key: "/skin/lifting/insonic",
        type: "link",
      },
    ],
  },
  {
    label: "미백·기미·홍조·잡티",
    key: "toning",
    href: "/skin/toning",
    group: "beauty",
    children: [
      { label: "피코토닝", key: "/skin/toning/pico", type: "link" },
      { label: "듀얼토닝", key: "/skin/toning/dual", type: "link" },
      {
        label: "레이저토닝 (할리우드)",
        key: "/skin/toning/hollywood",
        type: "link",
      },
      {
        label: "잡티 · 주근깨 딱지 레이저",
        key: "/skin/toning/spot",
        type: "link",
      },
      { label: "제네시스토닝", key: "/skin/toning/genesis", type: "link" },
      { label: "홍조 레이저", key: "/skin/toning/clarity", type: "link" },
      {
        label: "인소닉 물방울 재생관리",
        key: "/skin/toning/insonic",
        type: "link",
      },
      { label: "색소 패키지", key: "/skin/toning/whitening", type: "link" },
    ],
  },
  {
    label: "여드름·모공·흉터",
    key: "acne",
    href: "/skin/acne",
    group: "beauty",
    children: [
      { label: "포텐자", key: "/skin/acne/potenza", type: "link" },
      {
        label: "클라리티2 (홍조·여드름)",
        key: "/skin/acne/clarity2",
        type: "link",
      },
      { label: "골드PTT", key: "/skin/acne/gold-ptt", type: "link" },
      { label: "피코프락셀", key: "/skin/acne/pico-fraxel", type: "link" },
    ],
  },
  {
    label: "스킨부스터",
    key: "booster",
    href: "/skin/booster",
    group: "beauty",
    children: [
      {
        label: "쥬베룩 · PN · PDRN",
        key: "/skin/booster/booster",
        type: "link",
      },
      { label: "메디컬 스킨케어", key: "/skin/booster/skincare", type: "link" },
    ],
  },
  {
    label: "보톡스",
    key: "botox",
    href: "/skin/botox",
    group: "beauty",
    children: [{ label: "보톡스", key: "/skin/botox", type: "link" }],
  },
  {
    label: "문신제거",
    key: "tattoo",
    href: "/skin/tattoo",
    group: "beauty",
    children: [{ label: "문신제거", key: "/skin/tattoo", type: "link" }],
  },
];

/** 모바일 메뉴 구성 */
export const MOBILE_MENU: { title: string; items: SubMenuItem[] }[] = [
  {
    title: "진료",
    items: [
      { label: "초음파 통증 진료", key: "/pain", type: "link" },
      { label: "C-arm 신경차단술", key: "/pain/c-arm", type: "link" },
      { label: "입원재활", key: "/rehab", type: "link" },
      { label: "암 면역 클리닉", key: "/cancer", type: "link" },
    ],
  },
  {
    title: "피부·미용 클리닉",
    items: [
      { label: "제모", key: "/skin/hair-removal", type: "link" },
      { label: "리프팅", key: "/skin/lifting", type: "link" },
      { label: "미백·기미·홍조·잡티", key: "/skin/toning", type: "link" },
      { label: "홍조·여드름·모공·흉터", key: "/skin/acne", type: "link" },
      { label: "스킨부스터", key: "/skin/booster", type: "link" },
      { label: "보톡스", key: "/skin/botox", type: "link" },
      { label: "문신제거", key: "/skin/tattoo", type: "link" },
    ],
  },
  {
    title: "병원안내",
    items: HEADER_MENU[0].children,
  },
];
