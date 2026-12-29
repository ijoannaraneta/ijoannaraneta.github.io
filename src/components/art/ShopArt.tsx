export default function ShopArt() {
  return (
    <>
      {[44, 236, 428].map((x) => (
        <g key={x}>
          <rect x={x} y="60" width="168" height="300" rx="14" fill="#fff" />
          <path d={`M${x} 236V74a14 14 0 0 1 14-14h140a14 14 0 0 1 14 14v162Z`} fill="#ffe1e9" />
          <rect x={x + 16} y="254" width="96" height="12" rx="6" fill="#2b0d2e" />
          <rect x={x + 16} y="276" width="54" height="12" rx="6" fill="#b79bb9" />
          <rect x={x + 16} y="304" width="136" height="38" rx="19" fill="#2447d8" />
          <text x={x + 84} y="329" fontSize="17" fontWeight="700" textAnchor="middle" fill="#fff">
            Add to basket
          </text>
        </g>
      ))}
      {/* Mug */}
      <path d="M156 128h14a22 22 0 0 1 0 50h-14" fill="none" stroke="#d9331a" strokeWidth="11" />
      <path d="M88 108h72v78a18 18 0 0 1-18 18h-36a18 18 0 0 1-18-18Z" fill="#d9331a" />
      <path d="M142 108h18v78a18 18 0 0 1-18 18Z" fill="#a8240f" />
      {/* Lamp */}
      <path d="M320 140v66" stroke="#2b0d2e" strokeWidth="7" />
      <path d="M296 88h48l24 58h-96Z" fill="#ffc53d" />
      <path d="M328 88h16l24 58h-30Z" fill="#e09f10" />
      <rect x="290" y="202" width="60" height="10" rx="5" fill="#2b0d2e" />
      {/* Plant */}
      <path d="M512 164C478 158 474 120 480 104c26 6 36 30 32 60ZM512 164c-2-40 14-62 40-70 6 30-8 62-40 70Z" fill="#1f7a52" />
      <path d="M482 162h60l-8 48h-44Z" fill="#8f2f6b" />
      <path d="M522 162h20l-8 48h-16Z" fill="#6a1f4f" />
    </>
  );
}
