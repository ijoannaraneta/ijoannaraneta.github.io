import { useState, type KeyboardEvent } from "react";

/** A hanging mobile made of interface parts. Its switch sets it swinging. */
export default function HangingMobile() {
  const [swinging, setSwinging] = useState(false);
  const toggle = () => setSwinging((current) => !current);

  const onKeyDown = (e: KeyboardEvent<SVGRectElement>) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggle();
    }
  };

  return (
  <svg
      className={swinging ? "mobile swinging" : "mobile"}
      viewBox="0 0 620 520"
      role="group"
      aria-label="A hanging mobile made of interface parts: a browser window, a button, a switch, a cursor and a card"
    >
      <use className="cast" href="#mobile-parts" x="24" y="20" aria-hidden="true"/>
      <g id="mobile-parts" aria-hidden="true">
        <g className="swing-all">
          <path className="wire" d="M300 0V98M120 150Q290 70 470 110"/>
          <g className="swing-left">
            <path className="wire" d="M120 150V190M130 360V402"/>
            <rect x="10" y="190" width="240" height="172" rx="14" fill="#2447d8"/>
            <path d="M22 226H238V340a10 10 0 0 1-10 10H32a10 10 0 0 1-10-10Z" fill="#ffd9e3"/>
            <circle cx="182" cy="268" r="24" fill="#e5391f"/>
            <path d="M22 312Q80 262 138 306T238 300V340a10 10 0 0 1-10 10H32a10 10 0 0 1-10-10Z" fill="#8f2f6b"/>
            <path d="M22 334Q110 296 238 336V340a10 10 0 0 1-10 10H32a10 10 0 0 1-10-10Z" fill="#54184f"/>
            <g fill="#fff6f8"><circle cx="30" cy="208" r="5"/><circle cx="47" cy="208" r="5"/><circle cx="64" cy="208" r="5"/></g>
            <rect x="40" y="402" width="180" height="64" rx="32" fill="#e5391f"/>
            <text x="130" y="443" textAnchor="middle" fontSize="26" fontWeight="700" fill="#fff">Hello</text>
          </g>
          <g className="swing-right">
            <path className="wire" d="M470 110V166M350 200Q460 140 560 196M350 200V240M560 196V246M350 312V362"/>
            <rect x="280" y="240" width="140" height="74" rx="37" fill="#ff9fb8"/>
            <circle className="knob" cx="317" cy="277" r="28" fill="#fff6f8"/>
            <circle cx="560" cy="296" r="50" fill="#fff6f8"/>
            <path d="M543 270L585 300L564 304L574 325L563 330L553 309L540 322Z" fill="#2447d8"/>
            <rect x="265" y="362" width="200" height="132" rx="14" fill="#fff6f8"/>
            <circle cx="303" cy="400" r="20" fill="#e5391f"/>
            <path d="M340 392H440M340 410H405M284 444H444M284 466H396" stroke="#54184f" strokeWidth="8" strokeLinecap="round"/>
          </g>
        </g>
      </g>
    <rect
        className="switch"
        x="272"
        y="232"
        width="156"
        height="90"
        rx="45"
        role="switch"
        tabIndex={0}
        aria-checked={swinging}
        aria-label="Set the mobile swinging"
        onClick={toggle}
        onKeyDown={onKeyDown}
      />
  </svg>
  );
}
