// Cheapest return prices in pounds, collected by the tracker from 31 October to 27 December 2026
const LONDON = [
  555, 555, 555, 555, 555, 555, 555, 555, 555, 555, 555, 555, 555, 556, 556, 556, 556, 556, 556, 556, 627, 627, 627, 688,
  649, 647, 645, 641, 596, 566,
];
const MANCHESTER = [
  693, 676, 659, 675, 675, 675, 655, 656, 656, 656, 656, 656, 656, 656, 656, 656, 656, 656, 656, 656, 656, 676, 676, 748,
  748, 748, 748, 754, 769, 741,
];

const x = (i: number) => 60 + (i / (LONDON.length - 1)) * 400;
const y = (price: number) => 350 - ((price - 520) / 260) * 200;
const line = (prices: number[]) => prices.map((price, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(price).toFixed(1)}`).join("");

const SERIES = [
  { name: "Manchester", prices: MANCHESTER, colour: "#ff9fb8" },
  { name: "London", prices: LONDON, colour: "#ffc53d" },
];

export default function FlightsArt() {
  return (
    <>
      <text x="60" y="78" fontSize="28" fontWeight="700" fill="#fff">
        Cheapest return to Manila
      </text>
      <text x="60" y="108" fontSize="19" fill="#e3cfe4">
        31 October to 27 December 2026
      </text>
      {[550, 650, 750].map((price) => (
        <g key={price}>
          <path d={`M60 ${y(price)}H460`} stroke="#fff" strokeOpacity=".18" />
          <text x="50" y={y(price) + 5} fontSize="15" textAnchor="end" fill="#e3cfe4">
            £{price}
          </text>
        </g>
      ))}
      {SERIES.map(({ name, prices, colour }) => {
        const last = prices[prices.length - 1];
        return (
          <g key={name}>
            <path d={line(prices)} fill="none" stroke={colour} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={x(prices.length - 1)} cy={y(last)} r="8" fill={colour} />
            <text x="482" y={y(last) - 2} fontSize="26" fontWeight="700" fill={colour}>
              £{last}
            </text>
            <text x="482" y={y(last) + 21} fontSize="18" fill="#fff">
              {name}
            </text>
          </g>
        );
      })}
    </>
  );
}
