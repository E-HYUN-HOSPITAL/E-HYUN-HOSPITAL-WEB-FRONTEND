// 메인 하단 비급여 안내 (원장님 제공 표, 2026-11-30)
export type FeeItem = { name: string; note?: string; price: string };
export type FeeGroup = { title: string; items: FeeItem[] };

const vitC = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((g) => ({
  name: `고농도비타민C ${g}g`,
  price: `${(g * 1000).toLocaleString()}원`,
}));

export const NON_COVERED: FeeGroup[] = [
  {
    title: "한의과 치료",
    items: [
      { name: "봉침", price: "10,000원" },
      { name: "태반약침 1회", price: "29,000원" },
      { name: "태반약침 (5+1) PKG", price: "145,000원" },
      { name: "치료한약", note: "15일", price: "250,000원" },
      { name: "치료한약", note: "30일", price: "480,000원" },
      { name: "단순추나", price: "26,330원" },
      { name: "복잡추나", price: "44,450원" },
      { name: "수정콩고", note: "30P", price: "175,000원" },
      { name: "녹용경옥고", note: "30P", price: "195,000원" },
      { name: "사향공진단", note: "10환", price: "450,000원" },
      { name: "원방공진단", note: "10환", price: "680,000원" },
      { name: "쾌통환", price: "10,000원" },
      { name: "소화환", price: "10,000원" },
      { name: "자운고", price: "10,000원" },
    ],
  },
  {
    title: "의과 치료",
    items: [
      { name: "도수치료", note: "30분", price: "43,850원" },
      { name: "체외충격파 1", price: "100,000원" },
      { name: "체외충격파 2", price: "180,000원" },
      { name: "크라이오테라피", note: "신장분사치료", price: "70,000원" },
      { name: "페인스크램블러 1", note: "60분", price: "140,000원" },
      { name: "페인스크램블러 2", note: "90분", price: "210,000원" },
      { name: "이온합파", price: "70,000원" },
      { name: "싸이합파", price: "150,000원" },
      { name: "압노바(미슬토) M, A", price: "69,000원" },
      { name: "압노바(미슬토) Q, F", price: "99,000원" },
      { name: "메시마F", note: "1P", price: "16,000원" },
      { name: "셀레나제100 퍼오랄", note: "1P", price: "5,000원" },
      { name: "감초주사", price: "30,000원" },
      { name: "마늘주사", price: "30,000원" },
      { name: "백옥주사", price: "30,000원" },
      { name: "백옥주사 2배", price: "30,000원" },
      { name: "태반주사", note: "라이넥 1@", price: "30,000원" },
      { name: "갱년기 태반주사", note: "플라몬 1@", price: "30,000원" },
      { name: "리포토신", note: "신데렐라 2배", price: "60,000원" },
      { name: "오마프원페리주", price: "150,000원" },
      ...vitC,
      { name: "뇌기능수액 1,2,3", price: "80,000~200,000원" },
      { name: "면역수액 1,2,3", price: "80,000~200,000원" },
      { name: "통증수액 1,2,3", price: "80,000~160,000원" },
      { name: "만성통증수액 1,2,3", price: "80,000~160,000원" },
      { name: "항염수액 1,2,3", price: "80,000~160,000원" },
      { name: "독감예방접종", price: "30,000원" },
    ],
  },
  {
    title: "비급여 서류",
    items: [
      { name: "일반진단서", price: "20,000원" },
      { name: "서류 재발급", price: "1,000원" },
      { name: "소견서", note: "상병 포함", price: "20,000원" },
      { name: "소견서", note: "상병 미포함", price: "10,000원" },
      { name: "진료확인서", price: "1,000원" },
      { name: "통원확인서", price: "1,000원" },
      { name: "진료의뢰서", price: "1,000원" },
      { name: "진료기록부", note: "1~5매", price: "1,000원" },
      { name: "진료기록부", note: "6매 이상", price: "100원" },
      { name: "상해진단서", note: "3주 미만", price: "100,000원" },
      { name: "상해진단서", note: "3주 이상", price: "150,000원" },
      { name: "CD 복사 비용", price: "10,000원" },
    ],
  },
];
