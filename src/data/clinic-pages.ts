// 진료/시술 페이지 내용 — 문구·가격 수정은 이 파일에서 합니다.
// 의료광고 원칙: 효과 보장·과장·비교 표현 금지, 부작용·주의사항은 반드시 함께 표시.

import type { TreatmentCategory } from "./treatment-data";
import type { SkinProcedure } from "./skin-procedures";

export type Equipment = {
  name: string;
  engName?: string;
  img?: string;
  desc: string;
};

export type Block =
  | { type: "text"; id?: string; title: string; body: string[] }
  | {
      type: "cards";
      id?: string;
      title: string;
      lead?: string;
      items: { title: string; desc: string }[];
    }
  | {
      type: "steps";
      id?: string;
      title: string;
      items: { title: string; desc: string }[];
    }
  | { type: "equipment"; id?: string; title?: string; items: Equipment[] }
  | {
      type: "feature";
      id?: string;
      eyebrow?: string;
      title: string;
      body: string[];
      img?: string;
      imgAlt?: string;
      points?: string[];
    }
  | {
      type: "gallery";
      id?: string;
      title: string;
      lead?: string;
      contain?: boolean;
      square?: boolean;
      images: { src: string; alt: string }[];
    }
  | { type: "procedures"; id?: string; title?: string; category: string }
  | { type: "image"; id?: string; title?: string; src: string; alt: string }
  | { type: "priceList"; id?: string; title?: string; procedure: SkinProcedure }
  | {
      type: "profile";
      id?: string;
      eyebrow?: string;
      title: string;
      body: string[];
      badges: string[];
    }
  | {
      type: "prices";
      id?: string;
      title?: string;
      tables: TreatmentCategory[];
      notice?: string[];
    }
  | {
      type: "info";
      id?: string;
      title: string;
      items: { label: string; value: string }[];
    }
  | { type: "list"; id?: string; title: string; items: string[] }
  | {
      type: "faq";
      id?: string;
      title?: string;
      items: { q: string; a: string }[];
    }
  | {
      type: "links";
      id?: string;
      title: string;
      items: { label: string; desc: string; to: string }[];
    };

export type ClinicPage = {
  path: string;
  title: string;
  eng: string;
  lead: string;
  mdNote?: string;
  /** 상담·예약 영역에 기본 진료시간 대신 보여 줄 안내 (의사 진료 시간에만 가능한 시술) */
  hoursNote?: string;
  heroImage?: string;
  blocks: Block[];
};

/** 의사(MD) 진료 시간 — 마운자로·C-arm·보톡스는 이 시간에만 가능 */
const MD_HOURS = "평일 09:30~18:30";

const MD_NOTE = `[MD 원장님 시술합니다 · ${MD_HOURS}]`;
const mdHoursNote = (what: string) =>
  `${what} 의사 진료 시간인 ${MD_HOURS}에만 가능합니다 · 주말·공휴일 불가`;

/* ---------------- 공통 ---------------- */

export const SKIN_CAUTIONS_BASE = [
  "시술 후 일시적인 붉어짐, 열감, 따가움, 부기가 생길 수 있으며 대부분 수 시간~수일 내 가라앉습니다.",
  "드물게 색소침착, 물집, 딱지, 멍 등이 생길 수 있어 이상 증상이 있으면 바로 연락 주세요.",
  "시술 후 1~2주는 자외선 차단제를 꼼꼼히 바르고, 사우나·찜질·음주는 피해 주세요.",
  "임신·수유 중이거나 켈로이드 체질, 피부 질환, 복용 중인 약(특히 혈액응고 관련)이 있으면 상담 시 꼭 알려 주세요.",
  "시술 효과와 유지 기간은 개인의 피부 상태에 따라 다를 수 있습니다.",
];

/* ---------------- 장비 ---------------- */

const EQ = {
  picoPlus: {
    name: "피코플러스",
    engName: "PicoPlus",
    img: "/equipments/clean/picoplus.webp",
    desc: "피코초(1조분의 1초) 단위로 레이저를 조사하는 장비입니다. 색소 토닝, 문신 제거, 피코프락셀(MLA) 시술에 사용합니다.",
  },
  hollywood: {
    name: "헐리우드 스펙트라",
    engName: "Hollywood Spectra",
    img: "/equipments/clean/hollywood.webp",
    desc: "Nd:YAG 레이저 장비로, 할리우드 토닝·제네시스 토닝 등 피부톤 관리에 사용합니다.",
  },
  clarity2: {
    name: "클라리티 2",
    engName: "Clarity II",
    img: "/equipments/clean/clarity2.webp",
    desc: "755nm·1064nm 두 가지 파장을 갖춘 레이저 장비로, 제모와 홍조·여드름 관리에 사용합니다. 냉각 기능이 함께 작동합니다.",
  },
  shurink: {
    name: "슈링크 유니버스",
    engName: "Shurink Universe",
    img: "/equipments/dermatology/shrink_universe.webp",
    desc: "집속 초음파(HIFU) 에너지를 피부 아래 층에 전달하는 리프팅 장비입니다.",
  },
  oligio: {
    name: "올리지오",
    engName: "Oligio",
    img: "/equipments/dermatology/올리지오.webp",
    desc: "고주파(RF) 에너지를 이용하는 리프팅 장비입니다.",
  },
  inmode: {
    name: "인모드",
    engName: "InMode",
    img: "/equipments/clean/inmode.webp",
    desc: "포마(Forma, 고주파 열 에너지)와 FX(고주파 + 고전압 펄스) 두 가지 핸드피스로 구성된 장비입니다. 부위와 목적에 따라 단독 또는 함께 사용합니다.",
  },
  potenza: {
    name: "포텐자",
    engName: "Potenza",
    img: "/equipments/clean/potenza.webp",
    desc: "미세한 바늘(마이크로니들)로 피부 속에 고주파 에너지를 전달하는 장비입니다. 모공·피부결·흉터 관리에 사용합니다.",
  },
  dermaShine: {
    name: "더마샤인프로",
    engName: "Derma Shine Pro",
    img: "/equipments/dermatology/dermashinepro.png",
    desc: "스킨부스터 약물을 정해진 양과 깊이로 일정하게 주입하는 자동 주입 장비입니다.",
  },
  ldm: {
    name: "인소닉 물방울리프팅",
    engName: "Insonic",
    img: "/equipments/clean/insonic.webp",
    desc: "고밀도 초음파를 이용한 피부 관리 장비로, 시술 후 진정·재생 관리에 함께 사용합니다.",
  },
  v7: {
    name: "삼성 초음파 V7",
    engName: "Samsung Medison V7",
    img: "/equipments/clean/v7.webp",
    desc: "근골격 초음파 진단 장비입니다. 힘줄·인대·관절 주변을 영상으로 확인하며 진료합니다.",
  },
  carm: {
    name: "C-arm",
    engName: "C-arm Fluoroscopy",
    img: "/equipments/clean/c-arm.webp",
    desc: "실시간 X-ray 투시 영상 장비입니다. 시술 중 바늘의 위치를 영상으로 확인합니다.",
  },
  kneeCpm: {
    name: "무릎 CPM",
    engName: "Knee CPM",
    img: "/equipments/western_medicine/KneeCPM_1.webp",
    desc: "무릎 관절을 정해진 각도와 속도로 천천히 움직여 주는 재활 장비입니다.",
  },
  shoulderCpm: {
    name: "어깨 CPM",
    engName: "CARETECH Shoulder CPM",
    img: "/equipments/clean/shoulder-cpm.webp",
    desc: "어깨 관절을 정해진 범위와 속도로 반복해서 움직여 주는 재활 장비입니다.",
  },
  xray: {
    name: "X-ray",
    engName: "Digital Radiography",
    img: "/equipments/western_medicine/xr.webp",
    desc: "뼈와 관절의 구조를 확인하는 영상 장비입니다.",
  },
  shockwave: {
    name: "체외충격파",
    engName: "ESWT",
    img: "/equipments/western_medicine/체외충격파치료기.webp",
    desc: "충격파 에너지를 통증 부위에 전달하는 치료 장비입니다.",
  },
  cryo: {
    name: "크라이오테라피",
    engName: "Cryotherapy",
    img: "/equipments/clean/cryomaster.webp",
    desc: "영하의 냉기를 통증 부위에 분사하는 냉각 치료 장비입니다. 실손보험(실비) 청구가 가능합니다.",
  },
  scrambler: {
    name: "페인스크램블러",
    engName: "Pain Scrambler",
    img: "/equipments/clean/pain-scrambler.webp",
    desc: "기존 치료로 관리되지 않는 만성·난치성 통증에 사용하는 무통증 전기 신호 치료 장비입니다. 실손보험(실비) 청구가 가능합니다.",
  },
  turbo: {
    name: "터보싸소",
    engName: "Turbo SSASO",
    img: "/equipments/western_medicine/터보싸소_다이얼.webp",
    desc: "통증 부위 물리치료에 사용하는 장비입니다.",
  },
} satisfies Record<string, Equipment>;

/* ---------------- 피부·미용 ---------------- */

const toning: ClinicPage = {
  path: "/skin/toning",
  title: "레이저토닝",
  eng: "Laser Toning",
  lead: "기미·잡티·칙칙한 톤이 고민일 때, 피부 상태를 보고 토닝 종류를 정합니다.",
  heroImage: "/clinic/skin-center.webp",
  blocks: [
    {
      type: "procedures",
      id: "price",
      title: "시술 · 가격",
      category: "toning",
    },
    {
      type: "feature",
      id: "powder",
      eyebrow: "POWDER ROOM",
      title: "시술 후, 파우더룸에서 정돈하고 가세요",
      body: [
        "피부·미용 시술을 받으신 분들이 메이크업과 머리를 정돈하고 나가실 수 있도록 파우더룸을 따로 마련했습니다.",
      ],
      img: "/clinic/powder-room.webp",
      imgAlt: "파우더룸",
    },
    {
      type: "cards",
      title: "이런 분께",
      items: [
        {
          title: "기미·잡티",
          desc: "얼굴 전체에 옅게 퍼진 색소가 신경 쓰이는 분",
        },
        { title: "칙칙한 톤", desc: "피부톤이 고르지 않고 어두워 보이는 분" },
        { title: "여드름 자국", desc: "붉거나 거뭇하게 남은 자국이 있는 분" },
      ],
    },
    { type: "equipment", items: [EQ.picoPlus, EQ.hollywood] },
    {
      type: "info",
      title: "시술 정보",
      items: [
        { label: "소요 시간", value: "10~20분 (진정관리 포함 30분 내외)" },
        { label: "마취", value: "대부분 필요 없음" },
        { label: "일상생활", value: "당일 세안·화장 가능" },
        { label: "권장 간격", value: "1~2주 간격, 피부 상태에 따라 조정" },
      ],
    },
    { type: "list", title: "주의사항 · 부작용", items: SKIN_CAUTIONS_BASE },
    {
      type: "faq",
      items: [
        {
          q: "토닝은 몇 번 받아야 하나요?",
          a: "색소의 종류와 깊이에 따라 다릅니다. 진료 후 피부 상태에 맞춰 횟수와 간격을 안내해 드립니다.",
        },
        {
          q: "피코토닝과 할리우드토닝은 뭐가 다른가요?",
          a: "레이저를 조사하는 시간 단위(피코초 / 나노초)가 다른 장비입니다. 색소 상태와 피부 예민도를 보고 선택합니다.",
        },
      ],
    },
  ],
};

const lifting: ClinicPage = {
  path: "/skin/lifting",
  title: "리프팅",
  eng: "Lifting",
  lead: "슈링크 유니버스 · 올리지오 · 인모드. 처짐의 위치와 피부 두께에 맞춰 장비를 고릅니다.",
  heroImage: "/clinic/skin-center.webp",
  blocks: [
    {
      type: "procedures",
      id: "price",
      title: "시술 · 가격",
      category: "lifting",
    },
    {
      type: "feature",
      id: "powder",
      eyebrow: "POWDER ROOM",
      title: "시술 후, 파우더룸에서 정돈하고 가세요",
      body: [
        "피부·미용 시술을 받으신 분들이 메이크업과 머리를 정돈하고 나가실 수 있도록 파우더룸을 따로 마련했습니다.",
      ],
      img: "/clinic/powder-room.webp",
      imgAlt: "파우더룸",
    },
    {
      type: "cards",
      title: "이런 분께",
      items: [
        { title: "턱선·이중턱", desc: "얼굴 윤곽이 흐려졌다고 느끼는 분" },
        { title: "탄력 저하", desc: "피부가 얇아지고 탄력이 떨어진 분" },
        { title: "볼살·심부볼", desc: "부분적으로 볼륨이 신경 쓰이는 분" },
      ],
    },
    {
      type: "equipment",
      items: [EQ.shurink, EQ.oligio, EQ.inmode],
    },
    {
      type: "info",
      title: "시술 정보",
      items: [
        { label: "소요 시간", value: "부위·샷 수에 따라 20~40분" },
        { label: "마취", value: "필요 시 마취 크림 도포" },
        { label: "일상생활", value: "당일 세안·화장 가능" },
        { label: "권장 간격", value: "장비·샷 수에 따라 상담 시 안내" },
      ],
    },
    {
      type: "list",
      title: "주의사항 · 부작용",
      items: [
        "시술 중 뜨겁거나 찌릿한 느낌이 있을 수 있습니다.",
        "시술 후 일시적인 붉어짐, 부기, 뻐근함, 저린 느낌이 생길 수 있으며 대부분 수일 내 가라앉습니다.",
        "드물게 화상, 물집, 멍, 일시적 감각 저하가 생길 수 있어 이상 증상이 있으면 바로 연락 주세요.",
        "얼굴에 보형물·금속 이식물, 필러 시술 이력이 있다면 상담 시 꼭 알려 주세요.",
        "시술 효과와 유지 기간은 개인에 따라 다를 수 있습니다.",
      ],
    },
    {
      type: "faq",
      items: [
        {
          q: "슈링크, 올리지오, 인모드 중 뭘 받아야 하나요?",
          a: "세 장비는 에너지 종류(초음파 / 고주파)와 작용하는 깊이가 다릅니다. 진료 후 피부 두께와 고민 부위에 맞춰 안내해 드립니다.",
        },
      ],
    },
  ],
};

const acne: ClinicPage = {
  path: "/skin/acne",
  title: "홍조·여드름·모공·흉터",
  eng: "Redness · Acne · Pore · Scar",
  lead: "붉은기, 반복되는 여드름, 넓어진 모공과 흉터·거친 피부결을 관리합니다.",
  heroImage: "/clinic/skin-center.webp",
  blocks: [
    { type: "procedures", id: "price", title: "시술 · 가격", category: "acne" },
    {
      type: "feature",
      id: "powder",
      eyebrow: "POWDER ROOM",
      title: "시술 후, 파우더룸에서 정돈하고 가세요",
      body: [
        "피부·미용 시술을 받으신 분들이 메이크업과 머리를 정돈하고 나가실 수 있도록 파우더룸을 따로 마련했습니다.",
      ],
      img: "/clinic/powder-room.webp",
      imgAlt: "파우더룸",
    },
    {
      type: "cards",
      title: "이런 분께",
      items: [
        { title: "홍조", desc: "얼굴이 쉽게 붉어지고 붉은기가 남는 분" },
        { title: "여드름", desc: "같은 자리에 여드름이 반복되는 분" },
        { title: "모공·피부결", desc: "모공이 넓어 보이고 피부결이 거친 분" },
        { title: "흉터", desc: "여드름 흉터·패인 자국이 신경 쓰이는 분" },
      ],
    },
    { type: "equipment", items: [EQ.clarity2, EQ.picoPlus, EQ.potenza] },
    {
      type: "info",
      title: "시술 정보",
      items: [
        { label: "소요 시간", value: "시술 종류에 따라 20~60분" },
        { label: "마취", value: "피코프락셀·포텐자는 마취 크림 도포" },
        { label: "일상생활", value: "프락셀·포텐자 후 1~3일 붉어짐 가능" },
        { label: "권장 간격", value: "2~4주 간격, 피부 상태에 따라 조정" },
      ],
    },
    { type: "list", title: "주의사항 · 부작용", items: SKIN_CAUTIONS_BASE },
  ],
};

const booster: ClinicPage = {
  path: "/skin/booster",
  title: "스킨부스터",
  eng: "Skin Booster",
  lead: "쥬베룩 · PN · PDRN. 피부 상태에 맞는 약물을 골라 자동 주입기로 고르게 주입합니다.",
  heroImage: "/clinic/skin-center.webp",
  blocks: [
    {
      type: "procedures",
      id: "price",
      title: "시술 · 가격",
      category: "booster",
    },
    {
      type: "feature",
      id: "powder",
      eyebrow: "POWDER ROOM",
      title: "시술 후, 파우더룸에서 정돈하고 가세요",
      body: [
        "피부·미용 시술을 받으신 분들이 메이크업과 머리를 정돈하고 나가실 수 있도록 파우더룸을 따로 마련했습니다.",
      ],
      img: "/clinic/powder-room.webp",
      imgAlt: "파우더룸",
    },
    {
      type: "cards",
      title: "이런 분께",
      items: [
        { title: "건조·속당김", desc: "보습제를 발라도 속건조가 있는 분" },
        { title: "얇아진 피부", desc: "피부가 얇고 예민해진 분" },
        { title: "피부결", desc: "잔주름·거친 결이 신경 쓰이는 분" },
      ],
    },
    { type: "equipment", items: [EQ.dermaShine, EQ.ldm] },
    {
      type: "info",
      title: "시술 정보",
      items: [
        { label: "소요 시간", value: "마취 포함 40분~1시간" },
        { label: "마취", value: "마취 크림 도포" },
        { label: "일상생활", value: "주입 자국이 1~3일 남을 수 있음" },
        { label: "권장 간격", value: "2~4주 간격 3회 권장, 상담 시 조정" },
      ],
    },
    {
      type: "list",
      title: "주의사항 · 부작용",
      items: [
        "주입 부위에 작은 엠보싱, 붉은 자국, 멍이 생길 수 있으며 대부분 수일 내 가라앉습니다.",
        "드물게 염증, 결절, 알레르기 반응이 생길 수 있어 이상 증상이 있으면 바로 연락 주세요.",
        "시술 당일은 음주·사우나·격한 운동을 피해 주세요.",
        "임신·수유 중이거나 약물 알레르기가 있으면 상담 시 꼭 알려 주세요.",
      ],
    },
  ],
};

const botox: ClinicPage = {
  path: "/skin/botox",
  title: "보톡스",
  eng: "Botulinum Toxin",
  lead: "이마·미간·눈가 주름, 사각턱, 침샘, 측두근. MD 원장님이 직접 진료하고 시술합니다.",
  mdNote: MD_NOTE,
  hoursNote: mdHoursNote("보톡스 시술은"),
  heroImage: "/clinic/skin-center.webp",
  blocks: [
    { type: "procedures", id: "price", title: "가격", category: "botox" },
    {
      type: "feature",
      id: "powder",
      eyebrow: "POWDER ROOM",
      title: "시술 후, 파우더룸에서 정돈하고 가세요",
      body: [
        "피부·미용 시술을 받으신 분들이 메이크업과 머리를 정돈하고 나가실 수 있도록 파우더룸을 따로 마련했습니다.",
      ],
      img: "/clinic/powder-room.webp",
      imgAlt: "파우더룸",
    },
    {
      type: "info",
      title: "시술 정보",
      items: [
        { label: "소요 시간", value: "10~15분" },
        { label: "마취", value: "필요 시 마취 크림 또는 냉각" },
        { label: "일상생활", value: "당일 세안·화장 가능" },
        { label: "효과 시작", value: "보통 3~7일 후부터, 개인차 있음" },
      ],
    },
    {
      type: "list",
      title: "주의사항 · 부작용",
      items: [
        "주사 부위에 일시적인 붉어짐, 부기, 멍이 생길 수 있습니다.",
        "드물게 두통, 표정 비대칭, 눈꺼풀 처짐, 씹을 때 힘 빠짐 등이 생길 수 있으며 대부분 시간이 지나며 회복됩니다.",
        "시술 후 4~6시간은 눕지 말고, 당일은 시술 부위를 문지르거나 마사지하지 마세요.",
        "임신·수유 중이거나 신경근육 질환, 복용 중인 약이 있으면 상담 시 꼭 알려 주세요.",
      ],
    },
  ],
};

const hairRemoval: ClinicPage = {
  path: "/skin/hair-removal",
  title: "제모",
  eng: "Laser Hair Removal",
  lead: "여성·남성 부위별 레이저 제모. 클라리티2 냉각 기능과 함께 진행합니다.",
  heroImage: "/clinic/skin-center.webp",
  blocks: [
    {
      type: "procedures",
      id: "price",
      title: "시술 · 가격",
      category: "hair-removal",
    },
    {
      type: "feature",
      id: "powder",
      eyebrow: "POWDER ROOM",
      title: "시술 후, 파우더룸에서 정돈하고 가세요",
      body: [
        "피부·미용 시술을 받으신 분들이 메이크업과 머리를 정돈하고 나가실 수 있도록 파우더룸을 따로 마련했습니다.",
      ],
      img: "/clinic/powder-room.webp",
      imgAlt: "파우더룸",
    },
    { type: "equipment", items: [EQ.clarity2] },
    {
      type: "info",
      title: "시술 정보",
      items: [
        { label: "소요 시간", value: "부위에 따라 5~40분" },
        { label: "준비", value: "시술 전날 면도 (뽑거나 왁싱은 피해 주세요)" },
        { label: "일상생활", value: "당일 샤워 가능, 사우나·때밀이는 피하기" },
        { label: "권장 간격", value: "4~8주 간격, 부위에 따라 조정" },
      ],
    },
    { type: "list", title: "주의사항 · 부작용", items: SKIN_CAUTIONS_BASE },
  ],
};

const tattoo: ClinicPage = {
  path: "/skin/tattoo",
  title: "문신제거",
  eng: "Tattoo Removal",
  lead: "피코 레이저로 문신 색소를 나눠서 제거합니다. 크기별 가격을 공개합니다.",
  heroImage: "/clinic/skin-center.webp",
  blocks: [
    { type: "procedures", id: "price", title: "가격", category: "tattoo" },
    {
      type: "feature",
      id: "powder",
      eyebrow: "POWDER ROOM",
      title: "시술 후, 파우더룸에서 정돈하고 가세요",
      body: [
        "피부·미용 시술을 받으신 분들이 메이크업과 머리를 정돈하고 나가실 수 있도록 파우더룸을 따로 마련했습니다.",
      ],
      img: "/clinic/powder-room.webp",
      imgAlt: "파우더룸",
    },
    { type: "equipment", items: [EQ.picoPlus] },
    {
      type: "info",
      title: "시술 정보",
      items: [
        { label: "소요 시간", value: "크기에 따라 10~30분" },
        { label: "마취", value: "마취 크림 도포" },
        { label: "일상생활", value: "딱지·물집이 생길 수 있어 재생 관리 필요" },
        { label: "권장 간격", value: "6~8주 간격" },
      ],
    },
    {
      type: "list",
      title: "주의사항 · 부작용",
      items: [
        "시술 직후 하얗게 부풀어 오르거나 붉어지고, 이후 딱지·물집이 생길 수 있습니다.",
        "드물게 색소침착, 색소 탈실, 흉터가 생길 수 있습니다.",
        "색상(특히 초록·파랑·노랑 계열)과 깊이에 따라 완전히 지워지지 않을 수 있습니다.",
        "딱지는 억지로 떼지 말고, 시술 부위는 자외선을 피해 주세요.",
      ],
    },
  ],
};

/* ---------------- 통증 ---------------- */

const pain: ClinicPage = {
  path: "/pain",
  title: "초음파 통증 진료",
  eng: "Ultrasound Pain Clinic",
  lead: "X-ray와 초음파로 아픈 곳을 직접 확인하고, 부위에 맞춰 치료합니다. 어디가 어떻게 문제인지 화면으로 함께 봅니다.",
  heroImage: "/clinic/lobby.webp",
  blocks: [
    {
      type: "profile",
      eyebrow: "ULTRASOUND",
      title: "삼성메디슨 키닥터가 직접 봅니다",
      body: [
        "삼성메디슨 초음파 키닥터가 통증 부위를 초음파로 직접 보며 진료합니다.",
        "어디가, 어떻게 문제인지 화면으로 함께 확인하고, 확인한 위치에 맞춰 치료합니다.",
      ],
      badges: ["삼성메디슨 키닥터", "초음파 · X-ray 확인 진료"],
    },
    {
      type: "cards",
      title: "부위별 진료",
      items: [
        {
          title: "목 · 어깨",
          desc: "목 디스크, 어깨 통증, 오십견, 회전근개 손상",
        },
        { title: "허리", desc: "허리 디스크, 척추관 협착, 급성 요통·염좌" },
        { title: "무릎", desc: "퇴행성 무릎 통증, 인대·연골 주변 통증" },
        {
          title: "손목 · 팔꿈치 · 발목",
          desc: "손목터널, 테니스·골프 엘보, 발목 염좌",
        },
      ],
    },
    {
      type: "steps",
      title: "진료는 이렇게 진행됩니다",
      items: [
        {
          title: "문진 · X-ray · 초음파 확인",
          desc: "언제부터, 어떤 동작에서 아픈지 듣고 X-ray로 뼈·관절 구조를, 초음파로 힘줄·인대·근육을 확인합니다.",
        },
        {
          title: "부위에 맞춘 치료",
          desc: "확인한 위치와 상태에 맞춰 아래 치료 중 필요한 것을 정합니다.",
        },
        {
          title: "경과 확인",
          desc: "재방문 때 증상 변화를 듣고, 필요하면 다시 초음파로 확인합니다.",
        },
      ],
    },
    {
      type: "cards",
      title: "치료 방법",
      lead: "모든 치료는 진찰 후 상태에 맞춰 선택합니다.",
      items: [
        {
          title: "포도당 어혈약침",
          desc: "통증 부위에 약침액을 주입하는 약침 치료",
        },
        { title: "봉침", desc: "정제한 봉독을 이용하는 약침 치료" },
        { title: "태반약침", desc: "태반 추출물을 이용하는 약침 치료" },
        { title: "도침", desc: "끝이 납작한 침으로 굳은 조직을 푸는 치료" },
        { title: "매선 · 실리프팅", desc: "녹는 실을 피부·근육층에 넣는 치료" },
        {
          title: "체외충격파",
          desc: "충격파 에너지를 통증 부위에 전달하는 치료",
        },
        { title: "터보싸소", desc: "통증 부위 물리치료 장비를 이용한 치료" },
        { title: "추나치료", desc: "손으로 척추·관절의 정렬을 바로잡는 치료" },
        {
          title: "크라이오테라피",
          desc: "영하의 냉기를 통증 부위에 분사하는 냉각 치료 · 실비 가능",
        },
        {
          title: "페인스크램블러",
          desc: "만성·난치성 통증에 사용하는 무통증 전기 신호 치료 · 실비 가능",
        },
      ],
    },
    {
      type: "equipment",
      title: "장비",
      items: [
        EQ.v7,
        EQ.xray,
        EQ.carm,
        EQ.shockwave,
        EQ.turbo,
        EQ.cryo,
        EQ.scrambler,
      ],
    },
    {
      type: "list",
      title: "주의사항",
      items: [
        "약침·봉침 시술 부위에 일시적인 통증, 붓기, 멍, 가려움이 생길 수 있습니다.",
        "봉침은 드물게 알레르기 반응이 생길 수 있어, 벌 알레르기가 있으면 반드시 미리 알려 주세요.",
        "혈액을 묽게 하는 약 복용, 임신 가능성, 당뇨가 있으면 진료 시 알려 주세요.",
        "치료 반응과 경과는 개인에 따라 다를 수 있습니다.",
      ],
    },
    {
      type: "links",
      title: "함께 보면 좋은 진료",
      items: [
        {
          label: "C-arm 신경차단술",
          desc: "디스크·협착으로 팔다리가 저리고 당길 때",
          to: "/pain/c-arm",
        },
        {
          label: "입원재활",
          desc: "교통사고·수술 후 집중 치료가 필요할 때",
          to: "/rehab",
        },
      ],
    },
  ],
};

const carm: ClinicPage = {
  path: "/pain/c-arm",
  title: "C-arm 신경차단술",
  eng: "C-arm Guided Nerve Block",
  lead: "C-arm 투시 영상으로 바늘 위치를 실시간 확인하며, 통증과 관련된 신경 주변에 약물을 주입하는 시술입니다.",
  mdNote: MD_NOTE,
  hoursNote: mdHoursNote("C-arm 신경차단술은"),
  heroImage: "/clinic/lobby.webp",
  blocks: [
    {
      type: "cards",
      title: "이런 분께",
      items: [
        {
          title: "디스크",
          desc: "목·허리 디스크로 팔이나 다리가 저리고 당기는 분",
        },
        {
          title: "척추관 협착",
          desc: "걸으면 다리가 저려 자주 쉬어야 하는 분",
        },
        { title: "만성 통증", desc: "약·물리치료를 해도 통증이 계속되는 분" },
      ],
    },
    { type: "equipment", items: [EQ.carm] },
    {
      type: "steps",
      title: "시술 과정",
      items: [
        {
          title: "진찰 · 영상 확인",
          desc: "증상과 기존 검사 결과를 확인하고 시술 여부를 정합니다.",
        },
        {
          title: "시술",
          desc: "C-arm 영상으로 위치를 확인하며 약물을 주입합니다. 보통 10~20분 걸립니다.",
        },
        {
          title: "안정 후 귀가",
          desc: "시술 후 30분 내외 안정을 취한 뒤 귀가합니다.",
        },
      ],
    },
    {
      type: "list",
      title: "주의사항 · 부작용",
      items: [
        "시술 부위의 일시적인 통증, 멍, 뻐근함이 있을 수 있습니다.",
        "일시적으로 다리·팔에 힘이 빠지거나 감각이 둔해질 수 있어 당일 운전은 피해 주세요.",
        "드물게 감염, 출혈, 두통, 약물 반응(혈당 상승, 얼굴 붉어짐 등)이 생길 수 있습니다.",
        "당뇨, 혈액을 묽게 하는 약 복용, 임신 가능성, 약물 알레르기가 있으면 반드시 미리 알려 주세요.",
        "효과와 유지 기간은 개인에 따라 다를 수 있습니다.",
      ],
    },
  ],
};

/* ---------------- 마운자로 ---------------- */

const mounjaro: ClinicPage = {
  path: "/mounjaro",
  title: "마운자로",
  eng: "Mounjaro (Tirzepatide)",
  lead: "의사 진료 후 처방하는 GLP-1 / GIP 이중 작용 주사제입니다. 용량별 가격을 공개합니다.",
  mdNote: `[MD 원장님이 진료 후 처방합니다 · ${MD_HOURS}]`,
  hoursNote: mdHoursNote("마운자로 진료·처방은"),
  heroImage: "/clinic/lobby.webp",
  blocks: [
    {
      type: "image",
      title: "용량별 가격",
      src: "/clinic/mounjaro.webp",
      alt: "마운자로 용량별 가격",
    },
    {
      type: "info",
      title: "마운자로 가격",
      items: [
        { label: "2.5mg", value: "319,000원" },
        { label: "5mg", value: "409,000원" },
        { label: "7.5mg", value: "559,000원" },
        { label: "10mg", value: "559,000원" },
      ],
    },
    {
      type: "feature",
      eyebrow: "IV PACKAGE",
      title: "대사활동을 높여주는 수액 패키지",
      body: [
        "L-아르기닌 · L-카르니틴 · 비타민B군 · 비타민C · 전해질로 구성한 수액입니다.",
        "1회 8만원 · 1회 x 4주 30만원",
        "개인의 상태에 따라 구성 및 용량은 조정될 수 있습니다.",
      ],
      img: "/clinic/mounjaro-iv.webp",
      imgAlt: "수액 패키지",
    },
    {
      type: "steps",
      title: "진료 과정",
      items: [
        {
          title: "진료 · 상담",
          desc: "키 · 체중 · 복용 중인 약 · 병력을 확인하고 처방 가능 여부를 판단합니다.",
        },
        {
          title: "처방 · 사용법 안내",
          desc: "용량과 주사 방법, 주의사항을 자세히 안내합니다.",
        },
        {
          title: "경과 확인",
          desc: "증량 시점과 부작용 여부를 진료로 확인합니다.",
        },
      ],
    },
    {
      type: "list",
      title: "주의사항 · 부작용",
      items: [
        "전문의약품으로, 의사 진료 후 처방이 가능한 경우에만 사용할 수 있습니다.",
        "메스꺼움 · 구토 · 설사 · 변비 · 복부 불편감 등이 생길 수 있으며 대부분 용량을 올리는 초기에 나타납니다.",
        "갑상선 수질암 · 다발성 내분비 종양 병력(본인 · 가족), 췌장염 병력, 임신 · 수유 중에는 사용할 수 없습니다.",
        "복용 중인 약(특히 당뇨약 · 경구 피임약)이 있으면 진료 시 꼭 알려 주세요.",
        "효과와 반응은 개인에 따라 다를 수 있습니다.",
      ],
    },
  ],
};

/* ---------------- 입원재활 ---------------- */

const rehab: ClinicPage = {
  path: "/rehab",
  title: "입원재활",
  eng: "Inpatient Rehabilitation",
  lead: "교통사고, 수술 후, 산재, 골절 후. 회복에만 집중할 수 있도록 식사와 재활 환경을 갖췄습니다.",
  heroImage: "/clinic/rehab-7f.webp",
  blocks: [
    {
      type: "feature",
      id: "meal",
      eyebrow: "MEAL",
      title: "입원 생활의 절반은 식사입니다",
      body: [
        "회복기에는 잘 먹는 것이 치료의 일부라고 생각합니다.",
        "식재료 비용을 아끼지 않고, 매일 나가는 일반식부터 맛있게 준비합니다.",
        "암 환자분께는 암환자식이 따로 나갑니다.",
      ],
      points: ["일반식부터 맛있게", "좋은 식재료", "암환자식 별도 제공"],
    },
    {
      type: "gallery",
      title: "실제 입원 식단",
      images: [
        { src: "/clinic/meal-1.webp", alt: "입원 식단" },
        { src: "/clinic/meal-2.webp", alt: "입원 식단" },
        { src: "/clinic/meal-3.webp", alt: "입원 식단" },
        { src: "/clinic/meal-4.webp", alt: "입원 식단" },
      ],
    },
    {
      type: "gallery",
      id: "room",
      title: "병실 · 족욕실",
      lead: "회복에만 집중할 수 있도록 병실과 족욕실을 갖췄습니다.",
      square: true,
      images: [
        { src: "/clinic/ward.webp", alt: "병실" },
        { src: "/clinic/footbath.webp", alt: "족욕실" },
      ],
    },
    {
      type: "feature",
      id: "cpm",
      eyebrow: "CPM",
      title: "무릎 CPM · 어깨 CPM 모두 보유",
      body: [
        "CPM은 수술 후 굳기 쉬운 관절을 기계가 정해진 각도와 속도로 천천히 움직여 주는 재활 장비입니다.",
        "무릎용과 어깨용을 모두 갖추고 있어 인공관절·회전근개 수술 후 재활에 사용합니다.",
      ],
    },
    {
      type: "gallery",
      contain: true,
      title: "CPM 장비",
      images: [
        { src: "/equipments/western_medicine/KneeCPM_1.webp", alt: "무릎 CPM" },
        {
          src: "/equipments/clean/shoulder-cpm.webp",
          alt: "어깨 CPM (CARETECH)",
        },
      ],
    },
    {
      type: "gallery",
      id: "facility",
      title: "병실 · 재활 공간",
      images: [
        { src: "/hospital-interior/Two-Person-Room-2-3-2.webp", alt: "병실" },
        {
          src: "/hospital-interior/Physical-Therapy-Room.webp",
          alt: "물리치료실",
        },
        {
          src: "/hospital-interior/Exercise-Therapy-Room.webp",
          alt: "운동치료실",
        },
        { src: "/clinic/rehab-7f.webp", alt: "입원 병동" },
      ],
    },
    {
      type: "cards",
      title: "입원 대상",
      items: [
        {
          title: "교통사고",
          desc: "사고 후 목·허리 통증, 두통, 어지럼 등 후유증",
        },
        {
          title: "수술 후 재활",
          desc: "인공관절, 척추 유합술, 회전근개 봉합술 후",
        },
        {
          title: "골절 후",
          desc: "깁스·고정 후 관절이 굳고 근력이 떨어진 경우",
        },
        { title: "산재", desc: "업무 중 사고·부상 후 산재보험 입원 치료" },
        {
          title: "비수술 척추질환",
          desc: "목·허리 디스크, 척추관 협착 집중 치료",
        },
      ],
    },
    {
      type: "text",
      id: "insurance",
      title: "교통사고 자동차보험",
      body: [
        "교통사고 환자는 자동차보험으로 진료와 입원이 가능합니다.",
        "보험사 접수번호를 알려 주시면 원무과에서 접수를 도와드립니다.",
      ],
    },
    {
      type: "faq",
      items: [
        {
          q: "입원 상담은 어떻게 하나요?",
          a: "전화(054-471-2000)나 카카오톡으로 문의해 주세요. 현재 상태와 수술·사고 일자를 알려 주시면 입원 가능 여부를 안내해 드립니다.",
        },
        {
          q: "주말에도 입원·진료가 되나요?",
          a: "외래·입원 병동·미용시술 모두 365일 운영합니다. 주말·공휴일은 오전 9시~오후 3시 진료합니다.",
        },
      ],
    },
    {
      type: "links",
      title: "함께 보면 좋은 진료",
      items: [
        {
          label: "암 면역 클리닉",
          desc: "암 치료 중·후 입원 관리",
          to: "/cancer",
        },
        {
          label: "초음파 통증 진료",
          desc: "외래로 통증 부위 확인",
          to: "/pain",
        },
      ],
    },
  ],
};

/* ---------------- 암 면역 ---------------- */

const cancer: ClinicPage = {
  path: "/cancer",
  title: "암 면역 클리닉",
  eng: "Cancer Immune Care",
  lead: "수술·항암·방사선 치료 중이거나 마친 분께, 현재 치료 일정을 확인한 뒤 면역 관련 요법과 입원 관리를 안내합니다.",
  heroImage: "/clinic/rehab-7f.webp",
  blocks: [
    {
      type: "cards",
      title: "이현의 암 면역 클리닉",
      items: [
        {
          title: "한의학 · 의학 협진",
          desc: "한의사와 의사가 함께 상태를 보고 계획을 세웁니다.",
        },
        {
          title: "기존 치료와 함께",
          desc: "대학병원 수술·항암·방사선 일정에 맞춰 진행합니다.",
        },
        {
          title: "환자별 맞춤",
          desc: "진단명과 치료 단계, 컨디션에 따라 구성을 달리합니다.",
        },
      ],
    },
    {
      type: "image",
      title: "암 수술 후 면역치료",
      src: "/clinic/cancer-immune-infographic.webp",
      alt: "암 수술 후 면역치료 인포그래픽 — 싸이모신알파1, 상황균사체, 미슬토요법, 고용량 비타민C 주사와 면역세포의 관계",
    },
    {
      type: "cards",
      title: "주사 요법",
      lead: "모든 요법은 담당 의료진이 현재 상태와 치료 일정을 확인한 뒤 적용 여부를 정합니다.",
      items: [
        {
          title: "싸이모신 알파1",
          desc: "면역 조절 작용이 알려진 펩타이드 성분 주사제입니다.",
        },
        {
          title: "미슬토 요법",
          desc: "유럽에서 암 환자 보조 요법으로 써 온 겨우살이 추출 주사제입니다.",
        },
        {
          title: "고농도 비타민C",
          desc: "정맥 주사로 고용량의 비타민C를 투여합니다.",
        },
        { title: "메시마F", desc: "상황버섯 균사체 추출물 제제입니다." },
        {
          title: "셀레늄 요법",
          desc: "미량 원소인 셀레늄을 보충하는 주사 요법입니다.",
        },
        {
          title: "영양수액",
          desc: "수술·항암 전후 식사가 어려울 때 영양을 보충합니다.",
        },
      ],
    },
    {
      type: "cards",
      title: "도수치료 · 한방 치료",
      items: [
        {
          title: "림프 부종 도수치료",
          desc: "1:1로 림프 순환과 부종을 관리하는 도수치료",
        },
        {
          title: "근력 재활 도수",
          desc: "치료 중 떨어진 근력·관절 움직임을 회복하는 운동",
        },
        { title: "면역 한약", desc: "체력과 컨디션에 맞춰 처방하는 한약" },
        {
          title: "왕뜸 · 부항 · 침",
          desc: "전신 순환과 통증 관리를 위한 한방 치료",
        },
      ],
    },
    {
      type: "steps",
      title: "진행 과정",
      items: [
        {
          title: "상담 · 자료 확인",
          desc: "진단명, 수술·항암·방사선 치료 일정과 최근 검사 결과를 확인합니다.",
        },
        {
          title: "요법 계획",
          desc: "현재 치료와 겹치지 않도록 요법과 일정을 정합니다.",
        },
        {
          title: "외래 또는 입원",
          desc: "통원이 어렵거나 관리가 필요하면 입원하여 진행하며, 입원 시 암환자식이 따로 나갑니다.",
        },
      ],
    },
    {
      type: "list",
      title: "꼭 알아 두세요",
      items: [
        "면역 관련 요법은 수술·항암·방사선 등 기존 암 치료를 대신하지 않습니다.",
        "주사 부위 통증·붉어짐, 발열, 피로감 등이 생길 수 있으며, 드물게 알레르기 반응이 있을 수 있습니다.",
        "반응과 경과는 개인에 따라 다를 수 있습니다.",
        "처음 방문하실 때 진단서·최근 검사 결과지, 복용 중인 약 목록을 가져와 주세요.",
      ],
    },
    {
      type: "links",
      title: "함께 보면 좋은 진료",
      items: [
        { label: "입원재활", desc: "식사 · 병실 · 재활 환경", to: "/rehab" },
      ],
    },
  ],
};

export const CLINIC_PAGES: ClinicPage[] = [
  pain,
  carm,
  rehab,
  cancer,
  mounjaro,
  hairRemoval,
  lifting,
  toning,
  acne,
  booster,
  botox,
  tattoo,
];

// 예전 주소 → 새 주소 (네이버 광고·블로그 링크 유지용)
export const LEGACY_REDIRECTS: { from: string; to: string }[] = [
  { from: "/pain/mounjaro", to: "/mounjaro" },
  { from: "/care/botox", to: "/skin/botox" },
  { from: "/care/skinbooster", to: "/skin/booster" },
  { from: "/care/scaling", to: "/skin/booster" },
  { from: "/care", to: "/skin/booster" },
  { from: "/acne/pico", to: "/skin/toning/pico" },
  { from: "/acne/hollywood", to: "/skin/toning/hollywood" },
  { from: "/acne/genesis", to: "/skin/toning/genesis" },
  { from: "/acne/clarity2", to: "/skin/acne/clarity2" },
  { from: "/acne/goldPTT", to: "/skin/acne/gold-ptt" },
  { from: "/acne", to: "/skin/acne" },
  { from: "/pigment", to: "/skin/toning" },
  { from: "/hair-removal/women", to: "/skin/hair-removal/women" },
  { from: "/hair-removal/men", to: "/skin/hair-removal/men" },
  { from: "/hair-removal", to: "/skin/hair-removal" },
  { from: "/lifting/inmode", to: "/skin/lifting/inmode" },
  { from: "/lifting/shurink", to: "/skin/lifting/shurink" },
  { from: "/lifting/oligio", to: "/skin/lifting/oligio" },
  { from: "/lifting", to: "/skin/lifting" },
  { from: "/tattoo/500coin", to: "/skin/tattoo" },
  { from: "/tattoo/1x5", to: "/skin/tattoo" },
  { from: "/tattoo/1x10", to: "/skin/tattoo" },
  { from: "/tattoo/9x5", to: "/skin/tattoo" },
  { from: "/tattoo", to: "/skin/tattoo" },
  { from: "/aftereffects", to: "/rehab" },
];
