import { memo } from "react";
// Deterministic, inline paper cutouts. No external textures or sprites.
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const rand = (i: number) =>
  ((Math.imul(i + 1729, 2654435761) ^ ((i * 3571) ** 2)) >>> 0) / 4294967296;
export const Stock = memo(function Stock() {
  return (
    <svg className="stock" aria-hidden width="0" height="0">
      <defs>
        {Object.entries({
          cream: ["#fff9e7", "#ffe5bb", "#ce8657"],
          blue: ["#2551ac", "#153b89", "#102252"],
          red: ["#ff7041", "#db371b", "#951f14"],
          amber: ["#ffce56", "#fd9124", "#cf5412"],
          jade: ["#44866b", "#0a604f", "#073934"],
          timber: ["#e99c49", "#b05220", "#753016"],
          iron: ["#306178", "#193a52", "#10233a"],
          pink: ["#ffbabb", "#f7798d", "#ce3554"],
        }).map(([id, c]) => (
          <linearGradient key={id} id={id} x1="0" y1="0" x2=".43" y2="1">
            <stop stopColor={c[0]} />
            <stop offset=".72" stopColor={c[1]} />
            <stop offset="1" stopColor={c[2]} />
          </linearGradient>
        ))}
        <filter
          id="fiber"
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".41"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="2.2" intercept="-.6" />
            <feFuncG type="linear" slope="2.2" intercept="-.6" />
            <feFuncB type="linear" slope="2.2" intercept="-.6" />
            <feFuncA type="linear" slope="0" intercept="1" />
          </feComponentTransfer>
        </filter>
        <pattern
          id="pulp"
          width="171"
          height="171"
          patternUnits="userSpaceOnUse"
        >
          <rect width="171" height="171" filter="url(#fiber)" />
          {range(65).map((i) => (
            <path
              key={i}
              d={
                "M" +
                rand(i) * 171 +
                " " +
                rand(82 + i) * 171 +
                "l" +
                ((i % 7) - 3) +
                " " +
                ((i % 5) - 2)
              }
              stroke={i % 2 ? "#fff" : "#583622"}
              strokeOpacity=".38"
              strokeWidth=".85"
            />
          ))}
        </pattern>
        <pattern
          id="panes"
          width="52"
          height="39"
          patternUnits="userSpaceOnUse"
        >
          <rect width="52" height="39" fill="url(#iron)" />
          <path
            d="M0 0H52V39H0Z"
            stroke="#ffe6bb"
            strokeWidth="5"
            fill="none"
          />
          <path d="M0 34L21 3H36L16 34" fill="#fff9e5" opacity=".1" />
        </pattern>
        <pattern
          id="stacks"
          width="135"
          height="136"
          patternUnits="userSpaceOnUse"
        >
          <rect width="135" height="136" fill="#652f21" />
          {[0, 1, 2].map((row) => (
            <g key={row} transform={"translate(0 " + row * 45 + ")"}>
              {range(15).map((i) => {
                const h = 20 + rand(i + row * 16) * 17;
                return (
                  <g
                    key={i}
                    transform={"translate(" + i * 9 + " " + (39 - h) + ")"}
                  >
                    <rect
                      width="8"
                      height={h}
                      rx="1"
                      fill={
                        [
                          "#cb5d29",
                          "#ffd579",
                          "#609394",
                          "#fff2cf",
                          "#bc4520",
                          "#d97d44",
                          "#2c4758",
                        ][Math.floor(rand(i + 40 + row * 13) * 7)]
                      }
                    />
                    <path d="M1 4h6m-6 3h6" stroke="#ffe3a6" opacity=".74" />
                  </g>
                );
              })}
              <path d="M0 41H135" stroke="#d08136" strokeWidth="6" />
              <path d="M0 39H135" stroke="#ffda84" strokeWidth="2" />
            </g>
          ))}
          <path d="M3 0V136" stroke="#dc8d4f" strokeWidth="6" />
        </pattern>
        <pattern
          id="tiles"
          width="32"
          height="15"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0H32V15H0ZM12 0V15M25 0L27 15"
            stroke="#8d5d40"
            strokeWidth="1.25"
            fill="none"
          />
        </pattern>
        <radialGradient id="halo">
          <stop stopColor="#fff99b" />
          <stop offset="1" stopColor="#ff9820" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
});
export function Grain() {
  return (
    <svg aria-hidden className="grain">
      <rect width="100%" height="100%" fill="url(#pulp)" />
    </svg>
  );
}
export function Palm({ flip = false }: { flip?: boolean }) {
  return (
    <g transform={flip ? "scale(-1 1)" : undefined}>
      <path
        d="M-94 560Q-71 182 0 0"
        stroke="#8d4a20"
        strokeWidth="30"
        fill="none"
      />
      <path
        d="M-101 559Q-81 177 -4 0"
        stroke="#e8984d"
        strokeWidth="13"
        strokeDasharray="18 3"
        fill="none"
      />
      {[-144, -106, -72, -38, -8, 19, 47, 81].map((a, i) => (
        <g
          key={a}
          transform={"rotate(" + a + ") scale(" + ((i % 3) * 0.12 + 0.78) + ")"}
        >
          <path
            d="M0 0Q116 -134 239 28L193 3L190 -11L183 1L159 -7L147 -28L151 -6L118 -7L100 -31L110 -5L83 -3L69 -18L72 -2Z"
            fill={i % 2 ? "#39714d" : "#25664e"}
          />
          <path
            d="M0 0Q103 -66 239 28L190 18L168 1L173 16L145 12L120 -7L124 12L91 9L71 -4L79 10L33 5Z"
            fill={i % 2 ? "#76a245" : "#164835"}
          />
          <path
            d="M0 0Q103 -66 231 22"
            stroke="#aac967"
            strokeWidth="2"
            fill="none"
          />
        </g>
      ))}
    </g>
  );
}
export function Bush({ flowers = false }: { flowers?: boolean }) {
  return (
    <g>
      {range(12).map((i) => (
        <g
          key={i}
          transform={
            "rotate(" +
            (((i * 67) % 160) - 80) +
            ") scale(" +
            (0.58 + rand(i) * 0.63) +
            ")"
          }
        >
          <path
            d="M0 0Q-64 -34 -31 -110L-15 -92L-26 -123L1 -154Q35 -116 34 -76L15 -65L36 -67Q40 -21 0 0"
            fill={["#135943", "#2c7552", "#49915a", "#72983a"][i % 4]}
          />
          <path
            d="M0 0L1 -154Q35 -116 34 -76L15 -65L36 -67Q40 -21 0 0"
            fill="#092d26"
            opacity=".26"
          />
          <path
            d="M0 0L1 -142M1 -75L-26 -104M1 -50L24 -80"
            stroke="#e5e988"
            opacity=".5"
            strokeWidth="1.8"
            fill="none"
          />
        </g>
      ))}
      {flowers && (
        <g>
          <path
            d="M0 0Q-12 -80 13 -165"
            stroke="#609c52"
            strokeWidth="6"
            fill="none"
          />
          {range(5).map((i) => (
            <path
              key={i}
              transform={
                "translate(" +
                (i * 3 - 5) +
                " " +
                (-80 - i * 20) +
                ") scale(" +
                (i % 2 ? 1 : -1) +
                " 1)"
              }
              d="M0 0Q0 -40 43 -54Q29 -6 0 0"
              fill={i % 2 ? "url(#red)" : "url(#amber)"}
            />
          ))}
        </g>
      )}
    </g>
  );
}
export function Truck() {
  return (
    <g className="truckArt">
      <ellipse
        cx="110"
        cy="143"
        rx="129"
        ry="15"
        fill="#210f18"
        opacity=".45"
      />
      {[23, 88, 186].map((i) => (
        <g key={i} transform={"translate(" + i + " 125)"}>
          <rect x="-9" y="-23" width="30" height="46" rx="11" fill="#0e1724" />
          <ellipse rx="17" ry="23" fill="#253040" />
          <ellipse rx="10" ry="15" fill="url(#cream)" />
          <ellipse rx="5" ry="9" fill="#9a765f" />
        </g>
      ))}
      <path d="M0 13L83 0H155V108L83 119L0 104Z" fill="url(#cream)" />
      <path d="M0 13L79 23V116L0 104Z" fill="#c79670" />
      <path
        d="M7 19L73 26V105L7 96Z"
        stroke="#f5c79a"
        strokeWidth="3"
        fill="none"
      />
      <path d="M0 86L81 95V106L0 96Z" fill="#e6531d" />
      <path
        d="M68 104V51Q68 29 94 29L181 34Q193 34 198 50L214 90V122H111Q102 87 68 104"
        fill="url(#cream)"
      />
      <path
        d="M80 47H103L114 82L80 78ZM114 46L181 49Q188 49 192 63L199 84L126 82Z"
        fill="url(#iron)"
      />
      <path
        d="M124 49L150 50L134 80H128ZM158 50H169L154 80H143Z"
        fill="#e4f6fc"
        opacity=".3"
      />
      <path d="M112 88H214V122H111Z" fill="url(#red)" />
      <rect x="110" y="116" width="109" height="12" rx="4" fill="#fff3d7" />
      <rect x="141" y="98" width="43" height="12" rx="4" fill="#202937" />
      <path d="M145 104h35" stroke="#bf9880" strokeWidth="2" />
      {[125, 200].map((x) => (
        <g key={x}>
          <circle cx={x} cy="104" r="9" fill="#fff4bc" />
          <circle className="beam" cx={x} cy="104" r="46" fill="url(#halo)" />
        </g>
      ))}
    </g>
  );
}
export function Lamp() {
  return (
    <g>
      <path d="M-14 0L-5 -200H5L14 0" fill="url(#iron)" />
      <rect x="-19" y="-9" width="38" height="11" rx="4" fill="#17373a" />
      <ellipse cy="-193" rx="23" ry="7" fill="#193947" />
      <circle cy="-220" r="28" fill="url(#cream)" />
      <circle cy="-220" r="87" fill="url(#halo)" className="glow" />
    </g>
  );
}
