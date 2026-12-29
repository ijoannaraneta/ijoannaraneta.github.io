const EVENTS = [
  { time: "09:30", name: "Stand-up", y: 66, height: 52, active: false },
  { time: "10:00", name: "Focus time", y: 128, height: 142, active: true },
  { time: "12:30", name: "Lunch", y: 280, height: 74, active: false },
];

export default function StatusArt() {
  return (
    <>
      <rect x="44" y="40" width="296" height="340" rx="16" fill="#fff" />
      {EVENTS.map(({ time, name, y, height, active }) => (
        <g key={name}>
          <text x="62" y={y + 24} fontSize="17" fill="#2b0d2e">
            {time}
          </text>
          <rect x="120" y={y} width="200" height={height} rx="8" fill={active ? "#2447d8" : "#f1e6f1"} />
          <text x="136" y={y + 32} fontSize="21" fontWeight="700" fill={active ? "#fff" : "#2b0d2e"}>
            {name}
          </text>
        </g>
      ))}
      <path d="M326 199H384" stroke="#2b0d2e" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />
      <rect x="392" y="112" width="212" height="180" rx="16" fill="#2b0d2e" />
      <circle cx="438" cy="160" r="24" fill="#ffc6d5" />
      <circle cx="456" cy="178" r="9" fill="#d9331a" stroke="#2b0d2e" strokeWidth="4" />
      <text x="478" y="168" fontSize="22" fontWeight="700" fill="#fff">
        Idunah
      </text>
      <text x="414" y="226" fontSize="22" fontWeight="700" fill="#ffc53d">
        Focus time
      </text>
      <text x="414" y="256" fontSize="18" fill="#fff">
        Do Not Disturb is on
      </text>
    </>
  );
}
