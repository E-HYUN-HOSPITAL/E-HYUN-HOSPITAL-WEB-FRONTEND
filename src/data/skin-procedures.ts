// 피부·미용 시술 가격 — 이 파일만 고치면 카테고리/시술 페이지 가격이 모두 바뀝니다.
// 가격 표시 원칙
//  - [첫시술 EVENT] : 첫 방문 1회 한정 가격. regular(정가)를 함께 적으면 취소선으로 표시
//  - [EVENT]        : 상시 이벤트 가격(회차별). 정가가 있으면 취소선으로 함께 표시
//  - 모든 가격 VAT 별도

export type FirstEvent = {
  name: string;
  sub?: string;
  regular?: string;
  price: string;
};

export type EventRow = {
  /** 표 안에서 구분 제목 (이 줄 위에 한 줄 띄워 표시) */
  group?: string;
  name: string;
  sub?: string;
  best?: boolean;
  regular?: string;
  prices: string[]; // eventHeaders 순서, 없는 칸은 "-"
};

export type SkinProcedure = {
  slug: string;
  name: string;
  eng: string;
  summary: string; // 카드에 보이는 한 줄
  desc: string[]; // 시술 페이지 본문
  equipment?: { name: string; img?: string };
  first?: FirstEvent[];
  eventHeaders?: string[];
  events?: EventRow[];
  notices?: string[];
  md?: boolean;
  /** 카드형 목록에 쓰는 이미지 (없으면 equipment.img) */
  cardImg?: string;
  /** 카드에 보이는 첫 시술 안내 한 줄 */
  cardFirst?: string;
  /** 가격 대신 '상담 후 안내' 표시 */
  priceByConsult?: boolean;
  /** 카드를 누르면 이 시술 페이지로 (예: 인모드 FX·포마 → inmode) */
  linkTo?: string;
  /** 카드 사진을 꽉 채워서 보여줌 (배너형 이미지) */
  cardCover?: boolean;
  /** 카드 목록에는 안 보이고 상세 페이지만 있는 시술 */
  hidden?: boolean;
  /** 카드에 보일 시작 가격 (자동 최저가 대신) */
  cardPrice?: string;
  /** 카드 목록 묶음 이름 (CARD_GROUPS 키) */
  group?: string;
};

export type SkinCategory = {
  slug: string;
  title: string;
  eng: string;
  lead: string;
  /** 카테고리 첫 화면 오른쪽 큰 사진 */
  heroImg?: string;
  /** 상단 사진을 자르지 않고 통째로 보여줌 */
  heroFull?: boolean;
  procedures: SkinProcedure[];
};

const won = (v: string) => v;

/** 할인율(%) — 정가·할인가가 모두 있을 때만 */
export const discountRate = (regular?: string, price?: string) => {
  const n = (v: string) => Number(v.replace(/[^\d]/g, "")) || 0;
  if (!regular || !price || !n(regular)) return 0;
  return Math.round((1 - n(price) / n(regular)) * 100);
};

/**
 * 정가(취소선)를 보여줘도 되는지.
 * 50% 이상 할인은 과도한 할인(환자 유인)으로 볼 수 있어 정가·할인율을 표시하지 않는다.
 */
export const showRegular = (regular?: string, price?: string) =>
  !!regular && discountRate(regular, price) < 50;

/* ---------------- 제모 ---------------- */
const hair: SkinCategory = {
  slug: "hair-removal",
  title: "제모",
  eng: "Laser Hair Removal",
  lead: "클라리티2 레이저로 부위별 제모. 첫 방문은 체험가로 시작할 수 있습니다.",
  procedures: [
    {
      slug: "women",
      name: "여성 제모",
      eng: "Women",
      summary: "인중 · 얼굴 · 겨드랑이 · 팔 · 다리",
      desc: [
        "클라리티2의 755nm 알렉산드라이트 파장으로 진행하며, 냉각 기능이 함께 작동합니다.",
        "털의 성장 주기에 맞춰 4~8주 간격으로 여러 회 진행합니다.",
      ],
      equipment: {
        name: "클라리티2",
        img: "/equipments/clean/clarity2.webp",
      },
      first: [
        { name: "인중", regular: won("9,900"), price: won("4,900") },
        {
          name: "얼굴 전체",
          sub: "미간+인중+볼",
          regular: "38,000",
          price: "19,000",
        },
      ],
      eventHeaders: ["1회", "5회", "10회"],
      events: [
        { name: "인중", prices: ["9,900", "44,000", "79,000"] },
        {
          name: "얼굴 전체",
          sub: "미간+인중+볼",
          prices: ["38,000", "169,000", "299,000"],
        },
        { name: "겨드랑이", prices: ["9,900", "44,000", "79,000"] },
        { name: "팔 상완", prices: ["59,000", "259,000", "469,000"] },
        { name: "팔 하완", prices: ["59,000", "259,000", "469,000"] },
        { name: "팔 전체", prices: ["99,000", "449,000", "799,000"] },
        { name: "손가락·손등", prices: ["18,000", "73,000", "-"] },
        { name: "종아리·무릎 전면", prices: ["69,000", "309,000", "549,000"] },
        { name: "허벅지", prices: ["79,000", "359,000", "629,000"] },
        { name: "다리 전체", prices: ["129,000", "579,000", "1,029,000"] },
        { name: "발가락·발등", prices: ["18,000", "73,000", "-"] },
        { name: "헤어라인", prices: ["19,000", "118,000", "189,000"] },
      ],
    },
    {
      slug: "men",
      name: "남성 제모",
      eng: "Men",
      summary: "풀페이스(쿨맨) · 겨드랑이 · 팔 · 다리 · 가슴",
      desc: [
        "굵고 진한 남성 수염·체모에 맞춰 출력과 횟수를 정합니다.",
        "털의 성장 주기에 맞춰 4~8주 간격으로 여러 회 진행합니다.",
      ],
      equipment: {
        name: "클라리티2",
        img: "/equipments/clean/clarity2.webp",
      },
      first: [
        { name: "풀페이스 (쿨맨)", regular: "69,000", price: "35,000" },
        { name: "겨드랑이 양쪽", regular: "18,000", price: "9,900" },
      ],
      eventHeaders: ["1회", "5회", "10회"],
      events: [
        {
          name: "풀페이스",
          sub: "쿨맨",
          prices: ["69,000", "309,000", "549,000"],
        },
        {
          name: "인중+턱끝",
          sub: "하순 아래쪽 제외",
          prices: ["49,000", "219,000", "399,000"],
        },
        { name: "겨드랑이", prices: ["18,000", "78,000", "139,000"] },
        { name: "팔 상완", prices: ["79,000", "359,000", "629,000"] },
        { name: "팔 하완", prices: ["79,000", "359,000", "629,000"] },
        { name: "손가락·손등", prices: ["24,000", "97,000", "-"] },
        { name: "종아리·무릎 전면", prices: ["89,000", "399,000", "699,000"] },
        { name: "허벅지", prices: ["99,000", "469,000", "889,000"] },
        { name: "다리 전체", prices: ["179,000", "849,000", "1,599,000"] },
        { name: "발가락·발등", prices: ["24,000", "97,000", "-"] },
        { name: "가슴 전면", prices: ["59,000", "259,000", "469,000"] },
        {
          name: "배렛나루",
          sub: "배꼽 밑",
          prices: ["24,000", "97,000", "179,000"],
        },
      ],
    },
  ],
};

/* ---------------- 리프팅 ---------------- */
const lifting: SkinCategory = {
  slug: "lifting",
  heroImg: "/equipments/clean/lifting-hero.webp",
  heroFull: true,
  title: "리프팅",
  eng: "Lifting",
  lead: "처짐의 위치와 피부 두께에 맞춰 장비를 고릅니다.",
  procedures: [
    {
      slug: "shurink",
      name: "슈링크 유니버스",
      eng: "Shurink Universe",
      summary: "집속 초음파(HIFU) 리프팅",
      desc: [
        "집속 초음파 에너지를 피부 속 원하는 깊이에 모아 작은 열 응고점을 만드는 리프팅입니다.",
      ],
      equipment: {
        name: "슈링크 유니버스",
        img: "/equipments/clean/shurink.webp",
      },
      cardImg: "/equipments/clean/shurink-banner.webp",
      cardCover: true,
      cardFirst: "[첫 시술 EVENT] 슈링크 유니버스 100샷",
      first: [
        { name: "슈링크 유니버스 100샷", regular: "39,000", price: "19,000" },
        { name: "슈링크 유니버스 300샷", regular: "99,000", price: "57,000" },
      ],
      eventHeaders: ["1회", "3회 PKG"],
      events: [
        { name: "100샷", prices: ["39,000", "-"] },
        { name: "300샷", prices: ["99,000", "239,000"] },
        { name: "600샷", prices: ["179,000", "439,000"] },
        { name: "900샷", prices: ["268,000", "679,000"] },
      ],
    },
    {
      slug: "oligio",
      name: "올리지오",
      eng: "Oligio",
      summary: "고주파(RF) 리프팅",
      desc: ["고주파(RF) 열 에너지를 진피층에 전달하는 리프팅입니다."],
      equipment: { name: "올리지오", img: "/equipments/clean/oligio.webp" },
      cardImg: "/equipments/clean/oligio-banner.webp",
      cardCover: true,
      cardFirst: "[첫 시술 EVENT] 정품팁 올리지오 100샷",
      first: [
        { name: "정품팁 올리지오 100샷", price: "120,000" },
        { name: "정품팁 올리지오 300샷", regular: "440,000", price: "360,000" },
        { name: "정품팁 올리지오 600샷", regular: "810,000", price: "660,000" },
      ],
      eventHeaders: ["1회"],
      events: [
        { name: "300샷", prices: ["440,000"] },
        { name: "600샷", prices: ["810,000"] },
      ],
    },
    {
      slug: "inmode-fx",
      name: "인모드 FX",
      eng: "InMode FX",
      summary: "턱밑·볼 라인 고주파 윤곽",
      desc: ["고주파와 고전압 펄스를 함께 쓰는 인모드 FX 핸드피스 시술입니다."],
      equipment: { name: "인모드", img: "/equipments/clean/inmode.webp" },
      cardImg: "/equipments/clean/inmode-fx-card.webp",
      cardCover: true,
      linkTo: "inmode",
      cardFirst: "[첫 시술 EVENT] 인모드 FX 1부위",
      first: [
        { name: "FX 1부위", regular: "28,000", price: "9,000" },
        { name: "FX 얼굴 전체", regular: "68,000", price: "34,000" },
        { name: "FX + 포마 얼굴 전체", regular: "99,000", price: "59,000" },
      ],
      eventHeaders: ["1회", "3회"],
      events: [
        { name: "FX 1부위", prices: ["28,000", "-"] },
        {
          name: "FX 얼굴 전체",
          sub: "고주파 주입 6분 · 실제 시술 10분 이상",
          prices: ["68,000", "179,000"],
        },
        {
          name: "[파워] FX 얼굴 전체",
          sub: "고주파 주입 8분 · 실제 시술 15분 이상",
          prices: ["90,000", "239,000"],
        },
        { name: "FX + 포마 얼굴 전체", prices: ["99,000", "259,000"] },
        {
          name: "[파워] FX + 포마 얼굴 전체",
          sub: "고주파 주입 8분 + 포마 8K",
          prices: ["170,000", "469,000"],
        },
        {
          name: "FX 또는 포마 1년권",
          sub: "얼굴 전체 · 월 1회 · 총 12회",
          prices: ["599,000", "-"],
        },
      ],
    },
    {
      slug: "inmode-forma",
      name: "인모드 포마",
      eng: "InMode Forma",
      summary: "온도를 지키는 고주파 탄력",
      desc: [
        "피부 온도를 실시간으로 확인하며 고주파 열을 전달하는 인모드 포마 핸드피스 시술입니다.",
      ],
      equipment: { name: "인모드", img: "/equipments/clean/inmode.webp" },
      cardImg: "/equipments/clean/inmode-forma-card.webp",
      cardCover: true,
      linkTo: "inmode",
      cardFirst: "[첫 시술 EVENT] 인모드 포마 1부위",
      first: [
        { name: "포마 1부위", regular: "28,000", price: "9,000" },
        { name: "포마 얼굴 전체", regular: "68,000", price: "34,000" },
        { name: "FX + 포마 얼굴 전체", regular: "99,000", price: "59,000" },
      ],
      eventHeaders: ["1회", "3회"],
      events: [
        { name: "포마 1부위", sub: "2K", prices: ["28,000", "-"] },
        { name: "포마 얼굴 전체", sub: "4~6K", prices: ["68,000", "179,000"] },
        {
          name: "[파워] 포마 얼굴 전체",
          sub: "8K 이상",
          prices: ["90,000", "239,000"],
        },
        { name: "FX + 포마 얼굴 전체", prices: ["99,000", "259,000"] },
        {
          name: "[파워] FX + 포마 얼굴 전체",
          sub: "고주파 주입 8분 + 포마 8K",
          prices: ["170,000", "469,000"],
        },
        {
          name: "FX 또는 포마 1년권",
          sub: "얼굴 전체 · 월 1회 · 총 12회",
          prices: ["599,000", "-"],
        },
      ],
    },
    {
      slug: "inmode",
      name: "인모드 FX · 포마",
      eng: "InMode FX · Forma",
      summary: "FX로 라인, 포마로 탄력",
      desc: ["인모드 FX와 포마 두 가지 핸드피스로 진행하는 고주파 시술입니다."],
      equipment: { name: "인모드", img: "/equipments/clean/inmode.webp" },
      hidden: true,
      first: [
        {
          name: "FX 1부위",
          sub: "고주파 주입 2분 · 실제 시술 4분 이상",
          regular: "28,000",
          price: "9,000",
        },
        { name: "포마 1부위", sub: "2K", regular: "28,000", price: "9,000" },
        {
          name: "FX 얼굴 전체",
          sub: "고주파 주입 6분 · 실제 시술 10분 이상",
          regular: "68,000",
          price: "34,000",
        },
        {
          name: "포마 얼굴 전체",
          sub: "4~5K",
          regular: "68,000",
          price: "34,000",
        },
        { name: "FX + 포마 얼굴 전체", regular: "99,000", price: "59,000" },
      ],
      eventHeaders: ["1회", "3회"],
      events: [
        {
          group: "인모드 FX",
          name: "FX 1부위",
          sub: "고주파 주입 2분 · 실제 시술 4분 이상",
          prices: ["28,000", "-"],
        },
        {
          name: "FX 얼굴 전체",
          sub: "고주파 주입 6분 · 실제 시술 10분 이상",
          prices: ["68,000", "179,000"],
        },
        {
          name: "[파워] FX 얼굴 전체",
          sub: "고주파 주입 8분 · 실제 시술 15분 이상",
          prices: ["90,000", "239,000"],
        },
        {
          group: "인모드 포마",
          name: "포마 1부위",
          sub: "2K",
          prices: ["28,000", "-"],
        },
        { name: "포마 얼굴 전체", sub: "4~6K", prices: ["68,000", "179,000"] },
        {
          name: "[파워] 포마 얼굴 전체",
          sub: "8K 이상",
          prices: ["90,000", "239,000"],
        },
        {
          group: "FX + 포마",
          name: "FX + 포마 얼굴 전체",
          prices: ["99,000", "259,000"],
        },
        {
          name: "[파워] FX + 포마 얼굴 전체",
          sub: "FX 고주파 주입 8분 + 포마 8K 이상",
          prices: ["170,000", "469,000"],
        },
        {
          group: "1년권",
          name: "FX 또는 포마 1년권",
          sub: "얼굴 전체 중 택1 · 월 1회 · 총 12회",
          prices: ["599,000", "-"],
        },
      ],
    },
    {
      slug: "potenza-dia",
      name: "포텐자 다이아리프팅",
      eng: "Potenza Diamond",
      summary: "바늘 없는 다이아 팁 고주파",
      desc: [
        "바늘 없이 피부 표면에 닿는 다이아 팁으로 고주파를 전달하는 리프팅입니다.",
      ],
      equipment: { name: "포텐자", img: "/equipments/clean/potenza.webp" },
      cardImg: "/equipments/clean/potenza-dia-banner.webp",
      cardCover: true,
      cardFirst: "[첫 시술 EVENT] 포텐자 다이아리프팅 100샷",
      first: [
        { name: "다이아 100샷", regular: "99,000", price: "89,000" },
        { name: "다이아 500샷", regular: "295,000", price: "270,000" },
      ],
      eventHeaders: ["1회"],
      events: [
        { name: "다이아 100샷", prices: ["99,000"] },
        { name: "다이아 300샷", prices: ["189,000"] },
        { name: "다이아 500샷", prices: ["295,000"] },
        { name: "다이아 1000샷", prices: ["529,000"] },
      ],
    },
    {
      slug: "eye",
      name: "아이올리지오",
      eng: "Eye Oligio",
      summary: "눈가 전용 팁 고주파 리프팅",
      desc: ["눈가 전용 EYE 팁으로 진행하는 올리지오 시술입니다."],
      equipment: { name: "올리지오", img: "/equipments/clean/oligio.webp" },
      cardImg: "/equipments/clean/oligio-eye-banner.webp",
      cardCover: true,
      cardFirst: "[첫 시술 EVENT] 정품팁 EYE 올리지오 100샷",
      first: [
        {
          name: "정품팁 EYE 올리지오 100샷",
          regular: "120,000",
          price: "89,000",
        },
        {
          name: "정품팁 EYE 올리지오 300샷",
          regular: "310,000",
          price: "265,000",
        },
        {
          name: "정품팁 EYE 올리지오 600샷",
          sub: "200샷 3회 또는 300샷 2회로 나누어 사용 가능",
          regular: "539,000",
          price: "499,000",
        },
        {
          name: "아이올리지오 300샷 + 아이PN 2cc + 다크서클 피코토닝 1000샷",
          regular: "389,000",
          price: "339,000",
        },
      ],
      eventHeaders: ["1회"],
      events: [
        { name: "정품팁 EYE 올리지오 100샷", prices: ["120,000"] },
        { name: "정품팁 EYE 올리지오 300샷", prices: ["310,000"] },
        {
          name: "정품팁 EYE 올리지오 600샷",
          sub: "200샷 3회 또는 300샷 2회로 나누어 사용 가능",
          prices: ["539,000"],
        },
        {
          name: "아이올리지오 300샷 + 아이PN 2cc + 다크서클 피코토닝 1000샷",
          prices: ["389,000"],
        },
      ],
    },
    {
      slug: "insonic",
      name: "인소닉 물방울리프팅",
      eng: "Insonic",
      summary: "통증 부담 적은 초음파 관리",
      desc: ["초음파 진동을 이용해 피부를 관리하는 시술입니다."],
      equipment: { name: "인소닉", img: "/equipments/clean/insonic.webp" },
      eventHeaders: ["1회", "10회"],
      events: [
        { name: "물방울 재생관리 12분", prices: ["70,000", "600,000"] },
        { name: "물방울 리프팅 24분", prices: ["100,000", "-"] },
      ],
    },
  ],
};

/* ---------------- 미백·기미·홍조·잡티 (토닝) ---------------- */
const toningDesc = (d: string): string[] => [
  d,
  "시술 후 진정관리까지 포함된 가격입니다.",
];
const toning: SkinCategory = {
  slug: "toning",
  heroImg: "/equipments/clean/doctor-laser.webp",
  title: "미백·기미·홍조·잡티",
  eng: "Pigment · Toning",
  lead: "색소는 깊이에 따라 치료가 달라집니다. 분석 후 맞춤 토닝을 고릅니다.",
  procedures: [
    {
      slug: "pico",
      name: "피코토닝",
      eng: "Pico Toning",
      summary: "기미 · 잡티 · ABNOM 미세 색소까지",
      desc: toningDesc(
        "피코초(1조분의 1초) 단위로 레이저를 조사하는 토닝입니다.",
      ),
      equipment: { name: "피코플러스", img: "/equipments/clean/picoplus.webp" },
      cardImg: "/equipments/clean/pico-toning-card.webp",
      cardCover: true,
      cardFirst: "[첫 시술 EVENT] 피코토닝 + 진정관리",
      cardPrice: "40,000",
      first: [
        {
          name: "피코토닝 + 진정관리",
          sub: "3000샷 이상",
          regular: "110,000",
          price: "40,000",
        },
        {
          name: "듀얼토닝 + 진정관리",
          sub: "4000샷 이상",
          regular: "95,000",
          price: "33,000",
        },
        {
          name: "할리우드토닝 + 진정관리",
          sub: "3000샷 이상 · 토닝 · PTP · Q4",
          regular: "70,000",
          price: "25,000",
        },
        {
          name: "제네시스토닝 + 진정관리",
          sub: "3000샷 이상",
          regular: "70,000",
          price: "25,000",
        },
      ],
      eventHeaders: ["1회", "5회", "10회"],
      events: [
        {
          name: "피코토닝 + 진정관리",
          sub: "3000샷 이상",
          regular: "110,000",
          prices: ["78,000", "360,000", "660,000"],
        },
        {
          name: "듀얼토닝 + 진정관리",
          sub: "4000샷 이상",
          regular: "95,000",
          prices: ["78,000", "360,000", "660,000"],
        },
        {
          name: "할리우드토닝 + 진정관리",
          sub: "3000샷 이상 · 토닝 · PTP · Q4",
          regular: "70,000",
          prices: ["54,000", "240,000", "432,000"],
        },
        {
          name: "제네시스토닝 + 진정관리",
          sub: "3000샷 이상",
          regular: "70,000",
          prices: ["54,000", "240,000", "432,000"],
        },
      ],
    },
    {
      slug: "laser",
      name: "레이저 미백토닝",
      eng: "Laser Toning",
      summary: "헐리우드 토닝 · 듀얼 · 제네시스",
      desc: toningDesc(
        "헐리우드 스펙트라(토닝 · PTP · Q4)와 제네시스를 피부에 맞춰 고르는 토닝입니다.",
      ),
      equipment: {
        name: "헐리우드 스펙트라 · 클라리티2",
        img: "/equipments/clean/hollywood.webp",
      },
      cardImg: "/equipments/clean/laser-toning-card.webp",
      cardCover: true,
      cardFirst: "[첫 시술 EVENT] 할리우드 · 제네시스토닝",
      first: [
        {
          name: "피코토닝 + 진정관리",
          sub: "3000샷 이상",
          regular: "110,000",
          price: "40,000",
        },
        {
          name: "듀얼토닝 + 진정관리",
          sub: "4000샷 이상",
          regular: "95,000",
          price: "33,000",
        },
        {
          name: "할리우드토닝 + 진정관리",
          sub: "3000샷 이상 · 토닝 · PTP · Q4",
          regular: "70,000",
          price: "25,000",
        },
        {
          name: "제네시스토닝 + 진정관리",
          sub: "3000샷 이상",
          regular: "70,000",
          price: "25,000",
        },
      ],
      eventHeaders: ["1회", "5회", "10회"],
      events: [
        {
          name: "피코토닝 + 진정관리",
          sub: "3000샷 이상",
          regular: "110,000",
          prices: ["78,000", "360,000", "660,000"],
        },
        {
          name: "듀얼토닝 + 진정관리",
          sub: "4000샷 이상",
          regular: "95,000",
          prices: ["78,000", "360,000", "660,000"],
        },
        {
          name: "할리우드토닝 + 진정관리",
          sub: "3000샷 이상 · 토닝 · PTP · Q4",
          regular: "70,000",
          prices: ["54,000", "240,000", "432,000"],
        },
        {
          name: "제네시스토닝 + 진정관리",
          sub: "3000샷 이상",
          regular: "70,000",
          prices: ["54,000", "240,000", "432,000"],
        },
      ],
    },
    {
      slug: "clarity",
      name: "클라리티2 레이저",
      eng: "Clarity Toning",
      summary: "홍조 · 붉은기 · 염증 진정",
      desc: [
        "1064nm 롱펄스 에너지로 붉은기와 염증을 가라앉히고 모공·탄력까지 관리하는 토닝입니다.",
      ],
      cardImg: "/equipments/clean/clarity-card.webp",
      cardCover: true,
      equipment: {
        name: "클라리티2",
        img: "/equipments/clean/clarity2.webp",
      },
      eventHeaders: ["1회", "5회", "10회"],
      events: [
        {
          name: "홍조 레이저 (클라리티)",
          sub: "3000샷 이상",
          regular: "100,000",
          prices: ["60,000", "230,000", "430,000"],
        },
      ],
    },
    {
      slug: "spot",
      name: "잡티 · 주근깨 딱지 레이저",
      eng: "Spot Laser",
      summary: "잡티 · 흑자 · 주근깨를 콕 집어서",
      desc: [
        "색소 하나하나에 레이저를 정확히 조준해 얇은 딱지로 떨어뜨리는 잡티 제거 시술입니다.",
      ],
      equipment: {
        name: "피코플러스 · 헐리우드 스펙트라 · 클라리티2",
        img: "/equipments/clean/hollywood.webp",
      },
      cardImg: "/equipments/clean/spot-card.webp",
      cardCover: true,
      cardFirst: "[EVENT] 피코 흑자 제거 1개부터",
      eventHeaders: ["1회", "리터치 포함 (2~3개월 내)"],
      events: [
        {
          group: "주근깨",
          name: "피코 주근깨 딱지 레이저 풀페이스",
          prices: ["99,000", "160,000"],
        },
        {
          group: "흑자 · 잡티",
          name: "피코 흑자 제거 1개",
          sub: "3mm 이하",
          prices: ["20,000", "35,000"],
        },
        {
          name: "피코 흑자 제거 1개",
          sub: "3mm ~ 1cm",
          prices: ["50,000", "90,000"],
        },
        {
          name: "피코 흑자 제거 1개",
          sub: "1cm 이상",
          prices: ["90,000", "160,000"],
        },
        { name: "피코 흑자 제거 풀페이스", prices: ["270,000", "450,000"] },
      ],
    },
    {
      slug: "whitening",
      name: "색소 패키지",
      eng: "Premium Whitening",
      summary: "피코토닝 + 복합 레이저 + 맞춤 관리",
      desc: [
        "회차마다 레이저와 관리를 바꿔 가며 구성하는 색소 치료 패키지입니다.",
        "회차별 구성은 피부 상태에 따라 조정될 수 있습니다.",
      ],
      equipment: {
        name: "피코플러스 · 헐리우드 스펙트라 · 클라리티2",
        img: "/equipments/clean/picoplus.webp",
      },
      cardImg: "/equipments/clean/pigment-package-card.webp",
      cardCover: true,
      cardFirst: "듀얼 화이트닝 5회 · 프리미엄 색소 10회",
      eventHeaders: ["패키지가"],
      events: [
        { name: "듀얼 화이트닝 5회 패키지", prices: ["900,000"] },
        {
          name: "프리미엄 색소 10회 패키지",
          best: true,
          prices: ["1,500,000"],
        },
      ],
    },
    {
      slug: "insonic",
      name: "인소닉 물방울 재생관리",
      eng: "Insonic Care",
      summary: "토닝 후 진정 · 재생 초음파 관리",
      desc: ["초음파 진동으로 토닝 후 피부 진정과 재생을 돕는 관리입니다."],
      equipment: { name: "인소닉", img: "/equipments/clean/insonic.webp" },
      eventHeaders: ["1회", "10회"],
      events: [{ name: "물방울 재생관리 12분", prices: ["70,000", "600,000"] }],
    },
    {
      slug: "dual",
      name: "듀얼토닝",
      eng: "",
      summary: "",
      desc: [],
      hidden: true,
      linkTo: "laser",
    },
    {
      slug: "hollywood",
      name: "할리우드토닝",
      eng: "",
      summary: "",
      desc: [],
      hidden: true,
      linkTo: "laser",
    },
    {
      slug: "genesis",
      name: "제네시스토닝",
      eng: "",
      summary: "",
      desc: [],
      hidden: true,
      linkTo: "laser",
    },
  ],
};

/* ---------------- 홍조·여드름·모공·흉터 ---------------- */
const acne: SkinCategory = {
  slug: "acne",
  title: "여드름·모공·흉터",
  eng: "Acne · Pore · Scar",
  lead: "여드름 염증부터 모공 · 흉터 · 피부결까지, 단계에 맞춰 시술을 고릅니다.",
  procedures: [
    {
      slug: "potenza",
      name: "고민부위 집중관리 포텐자 니들 RF",
      eng: "Potenza",
      summary: "고주파 마이크로니들 · 스킨부스터 함께",
      desc: [
        "미세한 바늘(마이크로니들)로 피부 속에 고주파 에너지를 전달하는 장비입니다.",
        "펌핑팁을 사용하면 쥬베룩·엑소좀·리쥬필업·PDRN·PN 힐러 등 스킨부스터를 함께 주입할 수 있습니다.",
        "모든 구성에 크라이오 + LED + 시트팩 관리가 포함됩니다.",
      ],
      cardFirst: "[정품팁] 첫 시술 EVENT 포텐자 350샷",
      equipment: { name: "포텐자", img: "/equipments/clean/potenza.webp" },
      first: [
        {
          name: "포텐자 350샷",
          sub: "+ 크라이오 · LED · 시트팩",
          regular: "120,000",
          price: "89,000",
        },
        {
          name: "포텐자 350샷 + 쥬베룩 3cc",
          sub: "펌핑팁",
          regular: "229,000",
          price: "199,000",
        },
        {
          name: "포텐자 350샷 + 엑소좀 2.5cc",
          sub: "펌핑팁",
          regular: "219,000",
          price: "179,000",
        },
        {
          name: "포텐자 350샷 + 리쥬필업 4cc",
          sub: "펌핑팁",
          regular: "239,000",
          price: "199,000",
        },
        {
          name: "포텐자 350샷 + PDRN 2cc",
          sub: "펌핑팁",
          regular: "209,000",
          price: "169,000",
        },
        {
          name: "포텐자 350샷 + PN 힐러 2cc",
          sub: "펌핑팁",
          regular: "219,000",
          price: "179,000",
        },
      ],
      eventHeaders: ["1회", "3회"],
      events: [
        {
          name: "포텐자 350샷 이상",
          sub: "기본팁 + 크라이오 · LED · 시트팩",
          prices: ["120,000", "330,000"],
        },
        {
          name: "포텐자 350샷 이상 + 쥬베룩 3cc",
          sub: "펌핑팁 + 크라이오 · LED · 시트팩",
          best: true,
          prices: ["229,000", "619,000"],
        },
        {
          name: "포텐자 350샷 이상 + 엑소좀 2.5cc",
          sub: "펌핑팁 + 크라이오 · LED · 시트팩",
          best: true,
          prices: ["219,000", "589,000"],
        },
        {
          name: "포텐자 350샷 이상 + 리쥬필업 4cc",
          sub: "펌핑팁 + 크라이오 · LED · 시트팩",
          best: true,
          prices: ["239,000", "619,000"],
        },
        {
          name: "포텐자 350샷 이상 + PDRN 2cc",
          sub: "펌핑팁 + 크라이오 · LED · 시트팩",
          prices: ["209,000", "559,000"],
        },
        {
          name: "포텐자 350샷 이상 + PN 힐러 2cc",
          sub: "펌핑팁 + 크라이오 · LED · 시트팩",
          prices: ["219,000", "589,000"],
        },
      ],
      notices: [
        "전용 팁 비용 별도: 기본 N-25 44,000원 · 부스터 CP-25 66,000원",
      ],
    },
    {
      slug: "gold-ptt",
      name: "여드름치료 골드PTT",
      cardImg: "/equipments/clean/goldptt-card.webp",
      cardCover: true,
      eng: "Gold PTT",
      summary: "여드름 피지샘 관리 (압출·스케일링 포함)",
      desc: [
        "금 나노입자 앰플과 레이저를 이용하는 여드름 관리입니다.",
        "압출관리 + 금나노 앰플 + 레이저 + 진정관리로 구성됩니다.",
      ],
      equipment: {
        name: "클라리티2",
        img: "/equipments/clean/clarity2.webp",
      },
      eventHeaders: ["1회", "3회", "5회"],
      events: [
        {
          name: "골드PTT (압출+스케일링 포함)",
          regular: "250,000",
          prices: ["170,000", "430,000", "710,000"],
        },
      ],
    },
    {
      slug: "pico-fraxel",
      name: "모공 흉터 결개선 피코프락셀 MLA테크닉",
      cardImg: "/equipments/clean/picofraxel-card.webp",
      cardCover: true,
      eng: "Pico Fraxel (MLA)",
      summary: "모공 · 흉터 · 피부결",
      desc: [
        "피코초 레이저를 프락셔널 렌즈(MLA)로 조사하는 시술입니다.",
        "모공·흉터·피부결 관리에 사용합니다.",
      ],
      equipment: { name: "피코플러스", img: "/equipments/clean/picoplus.webp" },
      eventHeaders: ["1회", "5회", "10회"],
      events: [
        {
          name: "피코프락셀(MLA)",
          regular: "220,000",
          prices: ["129,000", "529,000", "999,000"],
        },
        {
          name: "피코프락셀(MLA) + 재생스케일링",
          sub: "제스너필링 + 인소닉 12분",
          prices: ["199,000", "799,000", "1,499,000"],
        },
      ],
    },
    {
      slug: "clarity",
      name: "클라리티2 레이저",
      eng: "Clarity II",
      summary: "홍조 · 염증성 여드름 · 모공",
      desc: ["1064nm 롱펄스로 붉은기와 염증을 가라앉히는 레이저입니다."],
      equipment: { name: "클라리티2", img: "/equipments/clean/clarity2.webp" },
      cardImg: "/equipments/clean/clarity-card.webp",
      cardCover: true,
      linkTo: "/skin/toning/clarity",
      eventHeaders: ["1회", "5회", "10회"],
      events: [
        {
          name: "클라리티2 레이저",
          sub: "3000샷 이상",
          regular: "100,000",
          prices: ["60,000", "230,000", "430,000"],
        },
      ],
    },
    {
      slug: "peel",
      name: "여드름 필링 · 관리",
      eng: "Acne Peel & Care",
      summary: "트라바필 · 제스너필링 · 재생스케일링",
      desc: [],
      equipment: { name: "피부관리", img: "/equipments/clean/care-face.webp" },
      cardCover: true,
      linkTo: "/skin/care/peel",
      cardPrice: "60,000",
    },
    {
      slug: "clarity2",
      name: "클라리티2",
      eng: "",
      summary: "",
      desc: [],
      hidden: true,
      linkTo: "/skin/toning/clarity",
    },
  ],
};
const booster: SkinCategory = {
  slug: "booster",
  heroImg: "/equipments/clean/booster-hero.webp",
  title: "스킨부스터",
  eng: "Skin Booster",
  lead: "같은 약물이라도 넣는 방법이 다릅니다. 포텐자 펌핑팁, 손주사, 더마샤인 중 피부에 맞게 고릅니다.",
  procedures: [
    {
      slug: "potenza",
      name: "포텐자 펌핑팁 스킨부스터",
      eng: "Potenza Pumping Tip",
      summary: "니들 RF로 길을 내고 스킨부스터를 함께",
      desc: ["포텐자 펌핑팁으로 고주파와 스킨부스터를 동시에 전달합니다."],
      equipment: { name: "포텐자", img: "/equipments/clean/potenza.webp" },
      linkTo: "/skin/acne/potenza",
      cardPrice: "169,000",
    },
    {
      slug: "injection",
      name: "손주사 · 더마샤인 스킨부스터",
      eng: "Juvelook · PN Healer · PDRN",
      summary: "쥬베룩 · PN 힐러 · PDRN",
      desc: [
        "원하는 깊이에 손주사로, 또는 더마샤인프로로 정해진 양을 고르게 주입합니다.",
      ],
      equipment: {
        name: "더마샤인프로",
        img: "/equipments/dermatology/dermashinepro.png",
      },
      cardImg: "/equipments/clean/booster-card.webp",
      cardCover: true,
      eventHeaders: ["1회", "3회"],
      events: [
        {
          group: "쥬베룩 스킨",
          name: "쥬베룩스킨 4cc",
          sub: "0.5앰플",
          prices: ["120,000", "329,000"],
        },
        {
          name: "쥬베룩스킨 4cc + 인소닉 재생관리",
          prices: ["179,000", "499,000"],
        },
        {
          group: "PN 힐러",
          name: "PN 힐러 2cc",
          sub: "1앰플",
          prices: ["90,000", "239,000"],
        },
        {
          name: "PN 힐러 2cc + 인소닉 재생관리",
          prices: ["149,000", "409,000"],
        },
        {
          name: "PN 힐러 4cc",
          sub: "2앰플",
          prices: ["130,000", "359,000"],
        },
        {
          name: "PN 힐러 4cc + 인소닉 재생관리",
          prices: ["189,000", "529,000"],
        },
        {
          group: "PDRN",
          name: "PDRN 4cc",
          sub: "2앰플",
          prices: ["90,000", "239,000"],
        },
        { name: "PDRN 4cc + 인소닉 재생관리", prices: ["149,000", "409,000"] },
      ],
    },
    {
      slug: "juvelook",
      name: "쥬베룩",
      eng: "",
      summary: "",
      desc: [],
      hidden: true,
      linkTo: "injection",
    },
    {
      slug: "pn",
      name: "PN",
      eng: "",
      summary: "",
      desc: [],
      hidden: true,
      linkTo: "injection",
    },
    {
      slug: "pdrn",
      name: "PDRN",
      eng: "",
      summary: "",
      desc: [],
      hidden: true,
      linkTo: "injection",
    },
    {
      slug: "booster",
      name: "스킨부스터",
      eng: "",
      summary: "",
      desc: [],
      hidden: true,
      linkTo: "injection",
    },
    {
      slug: "skincare",
      name: "메디컬 스킨케어",
      eng: "",
      summary: "",
      desc: [],
      hidden: true,
      linkTo: "/skin/care",
    },
  ],
};
const botox: SkinCategory = {
  slug: "botox",
  title: "보톡스",
  eng: "Botulinum Toxin",
  lead: "내성 없는 프리미엄 보톡스, 코어톡스. MD 원장님이 직접 진료하고 시술합니다.",
  procedures: [
    {
      slug: "coretox",
      name: "코어톡스 보톡스",
      eng: "Coretox",
      summary: "주름 · 윤곽 · 바디 · 스킨보톡스",
      md: true,
      desc: ["MD 원장님이 직접 진료하고 시술합니다."],
      cardImg: "/equipments/clean/botox-card.webp",
      cardCover: true,
      eventHeaders: ["코어톡스"],
      events: [
        {
          group: "주름 보톡스",
          name: "이마 · 미간 · 눈가 · 콧잔등 · 자갈턱",
          sub: "1부위",
          prices: ["35,000"],
        },
        { name: "주름 3부위 패키지", prices: ["99,000"] },
        { name: "주름 5부위 패키지", best: true, prices: ["159,000"] },
        { group: "윤곽 보톡스", name: "사각턱", prices: ["59,000"] },
        { name: "침샘", sub: "귀밑 · 턱라인", prices: ["69,000"] },
        { name: "측두근", prices: ["79,000"] },
        {
          group: "스킨보톡스",
          name: "얼굴 전체 스킨보톡스",
          prices: ["220,000"],
        },
        {
          name: "이마 스킨보톡스",
          sub: "눈 무거움 · 안검하수가 불편하신 분",
          prices: ["100,000"],
        },
        {
          group: "바디 · 다한증",
          name: "승모근",
          sub: "200U",
          prices: ["180,000"],
        },
        { name: "다한증 (겨드랑이)", sub: "50U", prices: ["190,000"] },
        { name: "바디 50U 추가", prices: ["69,000"] },
      ],
    },
    {
      slug: "wrinkle",
      name: "주름",
      eng: "",
      summary: "",
      desc: [],
      hidden: true,
      linkTo: "coretox",
    },
    {
      slug: "contour",
      name: "윤곽",
      eng: "",
      summary: "",
      desc: [],
      hidden: true,
      linkTo: "coretox",
    },
    {
      slug: "body",
      name: "바디",
      eng: "",
      summary: "",
      desc: [],
      hidden: true,
      linkTo: "coretox",
    },
  ],
};
const tattoo: SkinCategory = {
  slug: "tattoo",
  title: "문신제거",
  eng: "Tattoo Removal",
  lead: "피코 레이저로 문신 색소를 나눠서 제거합니다. 크기별 가격을 공개합니다.",
  procedures: [
    {
      slug: "pico",
      name: "지우고 싶은 흔적, 피코로 깨끗하게",
      cardImg: "/equipments/clean/tattoo-card.webp",
      cardCover: true,
      eng: "Pico Tattoo Removal",
      summary: "크기별 가격",
      desc: [
        "피코플러스 레이저로 진행합니다.",
        "문신의 색·깊이에 따라 필요한 횟수가 다릅니다.",
      ],
      equipment: {
        name: "피코플러스",
        img: "/equipments/clean/picoplus.webp",
      },
      eventHeaders: ["1회", "5회", "10회"],
      events: [
        {
          name: "500원 동전 사이즈",
          regular: "60,000",
          prices: ["50,000", "199,000", "379,000"],
        },
        {
          name: "1 x 5 cm",
          regular: "90,000",
          prices: ["69,000", "289,000", "529,000"],
        },
        {
          name: "1 x 10 cm",
          regular: "150,000",
          prices: ["89,000", "369,000", "679,000"],
        },
        {
          name: "명함 사이즈 (9 x 5 cm)",
          regular: "190,000",
          prices: ["119,000", "499,000", "919,000"],
        },
      ],
    },
  ],
};

// 메뉴 순서: 제모 → 리프팅 → 미백·기미·홍조·잡티 → 홍조·여드름·모공·흉터 → 스킨부스터 → 보톡스 → 문신제거
const care: SkinCategory = {
  slug: "care",
  title: "피부관리",
  eng: "Skin Care",
  lead: "시술 전후, 또는 단독으로 받는 메디컬 스킨케어.",
  procedures: [
    {
      slug: "basic",
      name: "희석 없는 정량 사용 5단계 피지케어 아쿠아필",
      cardImg: "/equipments/clean/aquapeel-card.webp",
      cardCover: true,
      eng: "Scaling · Aqua Peel",
      summary: "모공 속 노폐물 · 각질 정리",
      desc: ["모공 속 노폐물과 각질을 정리하는 기본 관리입니다."],
      equipment: { name: "아쿠아필", img: "/equipments/clean/aquapeel.webp" },
      eventHeaders: ["1회"],
      events: [
        { name: "스케일링 관리", prices: ["33,000"] },
        { name: "아쿠아필 관리", prices: ["30,000"] },
      ],
    },
    {
      slug: "lalapeel",
      name: "아하 · 바하 · 라라 4세대 필링 라라필",
      eng: "LaLa Peel",
      cardImg: "/equipments/clean/lalapeel-card.webp",
      cardCover: true,
      summary: "각질 · 피지 · 피부결 필링",
      desc: ["자극을 줄인 필링으로 묵은 각질과 피지를 정리합니다."],
      equipment: { name: "라라필", img: "/equipments/clean/care7.webp" },
      eventHeaders: ["1회", "3회", "5회"],
      events: [
        { name: "라라필 관리", prices: ["80,000", "150,000", "280,000"] },
      ],
    },
    {
      slug: "peel",
      name: "여드름 필링 · 관리",
      eng: "Acne Peel & Care",
      summary: "트라바필 · 제스너필링 · 재생스케일링",
      desc: ["염증 여드름과 각질 · 피지를 정리하는 필링과 관리입니다."],
      equipment: { name: "피부관리", img: "/equipments/clean/care-face.webp" },
      cardCover: true,
      eventHeaders: ["가격"],
      events: [
        { group: "1회", name: "트라바필", prices: ["120,000"] },
        { name: "제스너필링", prices: ["60,000"] },
        {
          name: "재생스케일링",
          sub: "제스너필링 + 인소닉 12분",
          prices: ["70,000"],
        },
        { group: "패키지", name: "트러블 기본관리 5회", prices: ["200,000"] },
        { name: "제스너필링 5회", prices: ["250,000"] },
        { name: "불끄기A 6회", prices: ["500,000"] },
        { name: "올인원A 8회", best: true, prices: ["900,000"] },
      ],
    },
    {
      slug: "insonic",
      name: "고밀도 초음파관리 12분 꽉 채운 인소닉 물방울관리",
      eng: "Insonic",
      summary: "재생관리 12분 · 물방울 리프팅 24분",
      desc: ["초음파 물방울 관리입니다."],
      equipment: { name: "인소닉", img: "/equipments/clean/insonic.webp" },
      linkTo: "/skin/lifting/insonic",
      eventHeaders: ["1회", "10회"],
      events: [
        { name: "물방울 재생관리 12분", prices: ["70,000", "600,000"] },
        { name: "물방울 리프팅 24분", prices: ["100,000", "-"] },
      ],
    },
    {
      slug: "package",
      name: "실속 스킨케어 패키지",
      eng: "Skin Care Package",
      summary: "10회 · 회차별 다른 관리",
      desc: [
        "인소닉 · 라라필 · PN 힐러와 관리를 회차별로 구성한 10회 패키지입니다.",
      ],
      equipment: { name: "피부관리", img: "/equipments/clean/care-face.webp" },
      cardCover: true,
      eventHeaders: ["10회"],
      events: [
        { name: "실속 스킨케어 패키지 10회", best: true, prices: ["600,000"] },
      ],
    },
    {
      slug: "whitening",
      name: "비타민 · 미백 · 크라이오 관리",
      eng: "Vitamin · Whitening · Cryo",
      summary: "미백 · 진정 · 수분",
      desc: ["토닝 후나 단독으로 받는 미백 · 진정 관리입니다."],
      equipment: { name: "크라이오", img: "/equipments/clean/care7-zoom.webp" },
      eventHeaders: ["1회", "5회", "10회"],
      events: [
        { name: "비타민 관리", prices: ["35,000", "150,000", "280,000"] },
        { name: "미백이온자임 관리", prices: ["35,000", "150,000", "280,000"] },
        { name: "크라이오 관리", prices: ["35,000", "150,000", "280,000"] },
      ],
    },
  ],
};
export const SKIN_CATEGORIES: SkinCategory[] = [
  hair,
  lifting,
  toning,
  acne,
  booster,
  botox,
  tattoo,
  care,
];

const num = (s: string) => Number(s.replace(/[^\d]/g, "")) || Infinity;

/** 카드에 보일 대표 가격: 첫시술 EVENT 최저가, 없으면 EVENT 1회 최저가 */
export const startPrice = (
  p: SkinProcedure,
): { label: string; price: string } | null => {
  if (p.cardPrice) return { label: "첫시술 EVENT", price: p.cardPrice };
  if (p.first?.length) {
    const min = [...p.first].sort((a, b) => num(a.price) - num(b.price))[0];
    return { label: "첫시술 EVENT", price: min.price };
  }
  const firstCol = (p.events ?? [])
    .map((e) => e.prices[0])
    .filter((v) => v && v !== "-");
  if (!firstCol.length) return null;
  const min = [...firstCol].sort((a, b) => num(a) - num(b))[0];
  return { label: "EVENT", price: min };
};
