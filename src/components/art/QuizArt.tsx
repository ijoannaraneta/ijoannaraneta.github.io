const OPTIONS = ["<div>", "<nav>", "<span>"];

export default function QuizArt() {
  return (
    <>
      <rect x="112" y="66" width="440" height="330" rx="18" fill="#2b0d2e" opacity=".14" />
      <rect x="96" y="48" width="440" height="330" rx="18" fill="#fff" />
      <rect x="128" y="80" width="376" height="10" rx="5" fill="#ffe1e9" />
      <rect x="128" y="80" width="250" height="10" rx="5" fill="#d9331a" />
      <text x="128" y="134" fontSize="25" fontWeight="700" fill="#2b0d2e">
        Which element is a landmark?
      </text>
      {OPTIONS.map((option, i) => {
        const chosen = i === 1;
        const y = 160 + i * 66;
        return (
          <g key={option}>
            <rect
              x="128"
              y={y}
              width="376"
              height="52"
              rx="10"
              fill={chosen ? "#2447d8" : "#fff"}
              stroke={chosen ? "#2447d8" : "#d9c6da"}
              strokeWidth="2"
            />
            <circle cx="158" cy={y + 26} r="10" fill="#fff" stroke={chosen ? "#fff" : "#a58ca8"} strokeWidth="2" />
            {chosen && <circle cx="158" cy={y + 26} r="6" fill="#2447d8" />}
            <text x="184" y={y + 33} fontSize="21" fontWeight="500" fill={chosen ? "#fff" : "#2b0d2e"}>
              {option}
            </text>
          </g>
        );
      })}
      <circle cx="536" cy="246" r="34" fill="#d9331a" />
      <path d="M520 247l11 11 21-23" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}
