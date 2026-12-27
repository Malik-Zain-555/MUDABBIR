// The hero pictures, one for each kind of work: a website, a mobile app,
// an AI assistant and a database. Drawn in the page's blues.

const NAVY = "#14213d";
const BLUE = "#1677e8";
const SKY = "#9cc9f5";
const PALE = "#e3f0fd";

const bar = (x, y, width, fill = SKY, height = 10) => (
  <rect x={x} y={y} width={width} height={height} rx={height / 2} fill={fill} />
);

function Website() {
  return (
    <>
      <rect x="20" y="40" width="520" height="340" rx="18" fill="#fff" stroke={SKY} strokeWidth="2" />
      <path d="M20 58a18 18 0 0 1 18-18h484a18 18 0 0 1 18 18v28H20Z" fill={NAVY} />
      {[46, 68, 90].map((x) => (
        <circle key={x} cx={x} cy="63" r="6" fill={SKY} />
      ))}
      <rect x="130" y="53" width="300" height="20" rx="10" fill="#fff" opacity=".15" />
      {bar(50, 112, 70, NAVY, 14)}
      {bar(360, 115, 44)}
      {bar(416, 115, 44)}
      {bar(472, 115, 40, BLUE)}
      {bar(50, 162, 190, NAVY, 18)}
      {bar(50, 190, 150, NAVY, 18)}
      {bar(50, 224, 200)}
      {bar(50, 242, 170)}
      <rect x="50" y="268" width="96" height="32" rx="16" fill={BLUE} />
      <rect x="290" y="146" width="222" height="154" rx="14" fill={PALE} />
      <circle cx="456" cy="186" r="20" fill={SKY} />
      <path d="M290 286l64-78 46 52 36-32 76 66v-8 0a14 14 0 0 1-14 14H304a14 14 0 0 1-14-14Z" fill={BLUE} />
      {[50, 208, 366].map((x) => (
        <g key={x}>
          <rect x={x} y="320" width="146" height="44" rx="10" fill={PALE} />
          <circle cx={x + 24} cy="342" r="10" fill={BLUE} />
          {bar(x + 44, 332, 80, NAVY, 8)}
          {bar(x + 44, 346, 60, SKY, 8)}
        </g>
      ))}
    </>
  );
}

function MobileApp() {
  return (
    <>
      <rect x="182" y="10" width="196" height="400" rx="34" fill={NAVY} />
      <rect x="192" y="20" width="176" height="380" rx="26" fill="#fff" />
      <rect x="250" y="28" width="60" height="14" rx="7" fill={NAVY} />
      {bar(210, 64, 90, NAVY, 14)}
      <circle cx="342" cy="71" r="13" fill={SKY} />
      <rect x="208" y="96" width="144" height="96" rx="16" fill={BLUE} />
      {bar(224, 116, 70, "#fff")}
      {bar(224, 134, 100, SKY)}
      <rect x="224" y="158" width="62" height="20" rx="10" fill="#fff" />
      {[208, 260, 312].map((y) => (
        <g key={y}>
          <rect x="208" y={y} width="144" height="42" rx="12" fill={PALE} />
          <rect x="216" y={y + 8} width="26" height="26" rx="8" fill={SKY} />
          {bar(252, y + 11, 72, NAVY, 8)}
          {bar(252, y + 25, 52, SKY, 8)}
        </g>
      ))}
      {[226, 262, 298, 334].map((x, i) => (
        <circle key={x} cx={x} cy="377" r="7" fill={i === 0 ? BLUE : SKY} />
      ))}
      <g>
        <rect x="36" y="110" width="150" height="62" rx="14" fill="#fff" stroke={SKY} strokeWidth="2" />
        <circle cx="66" cy="141" r="15" fill={BLUE} />
        <path d="M59 141l5 5 10-11" fill="none" stroke="#fff" strokeWidth="3" />
        {bar(90, 128, 76, NAVY, 9)}
        {bar(90, 146, 58, SKY, 9)}
        <rect x="374" y="244" width="152" height="92" rx="14" fill="#fff" stroke={SKY} strokeWidth="2" />
        {[20, 38, 30, 54, 62].map((height, i) => (
          <rect key={i} x={394 + i * 24} y={320 - height} width="14" height={height} rx="4" fill={i === 4 ? BLUE : SKY} />
        ))}
      </g>
    </>
  );
}

function Assistant() {
  return (
    <>
      <rect x="40" y="40" width="480" height="340" rx="22" fill="#fff" stroke={SKY} strokeWidth="2" />
      <circle cx="86" cy="88" r="24" fill={NAVY} />
      <rect x="73" y="80" width="26" height="20" rx="6" fill="none" stroke="#fff" strokeWidth="3" />
      <path d="M86 80v-8M81 90h1M91 90h1" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      {bar(122, 74, 120, NAVY, 12)}
      {bar(122, 94, 70, SKY, 9)}
      <path d="M40 130h480" stroke={PALE} strokeWidth="2" />
      <rect x="300" y="152" width="188" height="50" rx="18" fill={BLUE} />
      {bar(322, 166, 140, "#fff", 8)}
      {bar(322, 182, 94, "#fff", 8)}
      <rect x="72" y="220" width="270" height="88" rx="18" fill={PALE} />
      {bar(96, 240, 210, NAVY, 8)}
      {bar(96, 258, 224, SKY, 8)}
      {bar(96, 276, 160, SKY, 8)}
      <rect x="72" y="326" width="416" height="36" rx="18" fill="none" stroke={SKY} strokeWidth="2" />
      {bar(94, 340, 130, SKY, 8)}
      <circle cx="468" cy="344" r="13" fill={BLUE} />
      <path d="M430 222l9 26 26 9-26 9-9 26-9-26-26-9 26-9Z" fill={BLUE} />
      <path d="M478 270l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill={SKY} />
    </>
  );
}

function Database() {
  const disk = (y) => (
    <g key={y}>
      <path d={`M60 ${y}v56c0 17 45 30 100 30s100-13 100-30v-56Z`} fill={BLUE} />
      <ellipse cx="160" cy={y} rx="100" ry="30" fill={SKY} />
    </g>
  );
  return (
    <>
      {[252, 180, 108].map(disk)}
      <path d="M260 210h60" stroke={SKY} strokeWidth="4" strokeDasharray="8 8" />
      <rect x="320" y="80" width="210" height="260" rx="18" fill="#fff" stroke={SKY} strokeWidth="2" />
      <path d="M320 98a18 18 0 0 1 18-18h174a18 18 0 0 1 18 18v34H320Z" fill={NAVY} />
      {bar(342, 101, 90, "#fff")}
      {[156, 194, 232, 270, 308].map((y) => (
        <g key={y}>
          <circle cx="350" cy={y} r="9" fill={BLUE} />
          {bar(372, y - 5, 64, NAVY)}
          {bar(450, y - 5, 56)}
        </g>
      ))}
    </>
  );
}

export const PICTURES = { web: Website, mobile: MobileApp, ai: Assistant, db: Database };
