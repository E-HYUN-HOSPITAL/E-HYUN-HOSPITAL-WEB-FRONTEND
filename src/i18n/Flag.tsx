import type { LangCode } from "./index";

// 언어 선택 옆에 보이는 작은 국기 (그림 글자는 윈도우에서 안 보여서 직접 그림)
const star = (cx: number, cy: number, r: number) => {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.4;
    p.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return <polygon points={p.join(" ")} fill="#ffde00" />;
};

const bars = (x: number, y: number, rot: number) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} fill="#111">
    <rect x="-3" y="-2.6" width="6" height="1.1" />
    <rect x="-3" y="-0.55" width="6" height="1.1" />
    <rect x="-3" y="1.5" width="6" height="1.1" />
  </g>
);

const ART: Record<LangCode, React.ReactNode> = {
  ko: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <path d="M10.84 7.23a5 5 0 0 1 8.32 5.54z" fill="#cd2e3a" />
      <path d="M19.16 12.77a5 5 0 0 1-8.32-5.54z" fill="#0047a0" />
      <circle cx="12.92" cy="8.61" r="2.5" fill="#cd2e3a" />
      <circle cx="17.08" cy="11.39" r="2.5" fill="#0047a0" />
      {bars(5.5, 4.5, -56)}
      {bars(24.5, 15.5, -56)}
      {bars(24.5, 4.5, 56)}
      {bars(5.5, 15.5, 56)}
    </>
  ),
  en: (
    <>
      <rect width="30" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#b22234" />
      ))}
      <rect width="13" height={(20 / 13) * 7} fill="#3c3b6e" />
    </>
  ),
  zh: (
    <>
      <rect width="30" height="20" fill="#de2910" />
      {star(6, 6, 3.6)}
      {star(11.5, 2.5, 1.1)}
      {star(13.5, 5, 1.1)}
      {star(13.5, 8, 1.1)}
      {star(11.5, 10.5, 1.1)}
    </>
  ),
  vi: (
    <>
      <rect width="30" height="20" fill="#da251d" />
      {star(15, 10, 5.2)}
    </>
  ),
};

export const Flag = ({ code }: { code: LangCode }) => (
  <svg viewBox="0 0 30 20" width="18" height="12" aria-hidden="true" style={{ borderRadius: 2, boxShadow: "0 0 0 1px rgba(0,0,0,.12)", flex: "none" }}>
    {ART[code]}
  </svg>
);
