import { Robot } from "./crew";
export function Operator({ claw, step }: { claw: boolean; step: number }) {
  const color = claw ? "#cb4324" : "#235196";
  return (
    <svg className="operator" viewBox="0 0 330 106" aria-hidden="true">
      <g transform="translate(4,0)">
        <Robot kind={claw ? "claw" : step === 1 ? "vector" : "chain"} />
      </g>
      <path
        d="M107 82H310"
        stroke="#cbb99d"
        strokeWidth="3"
        strokeDasharray="5 4"
      />
      {[0, 1, 2, 3].map((i) => (
        <g
          key={i}
          style={{
            transform: i === step ? "translateY(-10px)" : "none",
            opacity: i <= step ? 1 : 0.52,
          }}
        >
          <rect
            x={132 + i * 48}
            y="38"
            width="34"
            height="42"
            rx="3"
            fill="#cfb796"
          />
          <rect
            x={129 + i * 48}
            y="35"
            width="34"
            height="42"
            rx="3"
            fill={i === step ? color : "#fffcf4"}
          />
          <path
            d={"M" + (136 + i * 48) + " 46h20m-20 8h15m-15 8h18"}
            stroke={i === step ? "white" : color}
            strokeWidth="3"
          />
        </g>
      ))}
    </svg>
  );
}
