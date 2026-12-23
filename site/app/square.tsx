import { memo, useSyncExternalStore } from "react";
import { Grain, Bush, Palm, Truck, Lamp, range, rand } from "./paper";

function Garage() {
  return (
    <g className="garageArt">
      <path d="M-50 290H213L540 442V669L-50 706Z" fill="url(#blue)" />
      <path d="M-10 367L540 450V520L-10 452Z" fill="url(#panes)" />
      <path
        d="M-15 329Q188 135 278 340Q391 257 445 421Q510 328 550 447L543 464L-15 393Z"
        fill="#122658"
      />
      {range(3).map((i) => (
        <g
          key={i}
          transform={
            [
              "translate(-40 221)",
              "translate(254 295) scale(.67 .78)",
              "translate(429 360) scale(.43 .56)",
            ][i]
          }
        >
          <path
            d="M0 133Q99 -47 249 21Q315 50 333 169L295 179Q242 38 170 96L82 151Z"
            fill="#98562f"
          />
          <path
            d="M0 133Q99 -47 249 21Q151 6 86 151L0 157Z"
            fill="url(#cream)"
          />
          <path
            d="M65 150Q206 -104 301 157L328 148L332 171L295 180Q210 -60 82 167L0 171V150Z"
            fill="#ffe7c4"
            stroke="#fffae1"
            strokeWidth="3"
          />
        </g>
      ))}
      <path d="M73 414L409 459V694L73 712Z" fill="#751f11" />
      <path d="M73 414L392 460V694L73 712Z" fill="url(#red)" />
      <path d="M91 449L376 480V691L91 705Z" fill="#171e30" />
      <path d="M94 452L375 481L376 532H93Z" fill="#301d24" />
      <path
        d="M93 520H375M95 459L176 520L225 476L290 520L367 484"
        stroke="#b44728"
        strokeWidth="8"
        fill="none"
      />
      <rect
        data-door="smarapd"
        x="94"
        y="529"
        width="279"
        height="160"
        fill="#16253b"
      />
      <g className="loadingBay">
        {[154, 277].map((i) => (
          <g key={i} transform={"translate(" + i + " 520)"}>
            <path d="M0 0V32" stroke="#dab280" strokeWidth="3" />
            <path d="M-25 36Q0 4 25 36" fill="#fec364" />
            <ellipse cy="37" rx="24" ry="4" fill="#fffbde" />
            <path d="M-24 37L-58 146H60L24 37" fill="#ffb755" opacity=".12" />
          </g>
        ))}
        {[0, 1, 2].map((i) => (
          <g
            key={i}
            transform={
              "translate(" + [297, 319, 313][i] + " " + (641 - i * 43) + ")"
            }
          >
            <rect width="48" height="45" fill="url(#timber)" />
            <rect x="16" width="10" height="45" fill="#f5bc68" />
          </g>
        ))}
      </g>
      <path
        d="M423 544L500 550V616L423 615Z"
        fill="url(#panes)"
        stroke="#ffe4b9"
        strokeWidth="5"
      />
      <g transform="translate(107 569) scale(1.04)">
        <Truck />
      </g>
      <path
        className="awning"
        d="M48 397L414 451V471L48 424Z"
        fill="url(#red)"
      />
    </g>
  );
}
function Library() {
  return (
    <g className="libraryArt" transform="translate(972 0)">
      <path d="M0 355Q180 234 590 290V692H0Z" fill="url(#red)" />
      <path d="M15 378Q114 327 259 319V670H16Z" fill="url(#stacks)" />
      <path d="M415 319H560V686H415Z" fill="url(#stacks)" />
      <path
        d="M15 363L254 315V677H15ZM417 320H569V684H417Z"
        fill="#ffaf4b"
        opacity=".12"
        className="glass"
      />
      {[22, 55, 91, 132, 180, 235, 429, 490, 540].map((x) => (
        <path
          key={x}
          d={"M" + x + " 321V677"}
          stroke="#ffdc9d"
          strokeWidth="8"
        />
      ))}
      <path
        d="M13 531L249 508M420 508L549 518"
        stroke="#ffeac6"
        strokeWidth="10"
      />
      <path
        d="M32 492L81 370M105 491L154 347M120 491L169 346M450 491L500 347"
        stroke="#fff2c6"
        strokeWidth="11"
        opacity=".26"
      />
      <path
        d="M-26 382Q138 272 601 302V354Q175 309 -8 409Z"
        fill="#672419"
        opacity=".46"
      />
      <path
        d="M-37 361Q-15 210 590 242V304Q183 252 -25 389Z"
        fill="url(#cream)"
        stroke="#fff4db"
        strokeWidth="3"
      />
      <path d="M-33 370Q100 256 590 282V304Q183 252 -25 389Z" fill="#ac6936" />
      <g className="bookSign" transform="translate(334 418)">
        <path
          d="M0 12Q-20 -4 -58 1V61Q-21 56 0 73Q28 57 58 61V1Q21 -4 0 12Z"
          fill="url(#cream)"
          stroke="#832610"
          strokeWidth="3"
        />
        <path d="M0 12V68" stroke="#af6c34" strokeWidth="3" />
        <path
          d="M-68 11V70Q-26 66 0 81Q25 66 68 70V11"
          fill="none"
          stroke="#fff2cb"
          strokeWidth="6"
        />
      </g>
      <path
        d="M112 678V563H222V678"
        fill="#553228"
        stroke="#ffdfac"
        strokeWidth="7"
      />
      <rect
        data-door="aprende"
        x="114"
        y="565"
        width="104"
        height="89"
        fill="#141e33"
      />
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(166 565) scale(${side} 1)`}>
          <g className="door">
            <rect width="52" height="89" fill="url(#iron)" />
            <path d="M1 0V89" stroke="#ffe2b7" strokeWidth="4" />
            <path d="M13 48V68" stroke="#ffbd42" strokeWidth="5" />
            <path
              d="M9 36L24 8M15 36L30 8"
              stroke="#fff5d3"
              strokeWidth="3"
              opacity=".2"
            />
          </g>
        </g>
      ))}
      {range(5).map((i) => (
        <path
          key={i}
          d={
            "M" +
            (28 - i * 16) +
            " " +
            (654 + i * 12) +
            "h" +
            (271 + 29 * i) +
            "l18 13v6H" +
            (10 - i * 16) +
            "v-6Z"
          }
          fill="url(#cream)"
          stroke="#fff5d8"
          strokeWidth="2"
        />
      ))}
    </g>
  );
}
function Ipe() {
  return (
    <g>
      <ellipse rx="187" ry="25" cy="7" fill="#51211d" opacity=".35" />
      <path d="M-119 -28H119V-3Q0 27 -119 -3" fill="url(#timber)" />
      <ellipse cy="-26" rx="121" ry="22" fill="#487536" />
      <g className="crown">
        <path
          d="M-31 -17Q-8 -110 -56 -174L-165 -240Q-83 -211 -34 -181L-66 -304L-10 -192L21 -301L14 -189L151 -270Q70 -194 39 -173L196 -205Q25 -146 16 -107L27 -19Z"
          fill="url(#timber)"
        />
        {range(16).map((i) => (
          <path
            key={i}
            d={
              "M0 -98Q" +
              (i % 2 ? 45 : -45) +
              " -188 " +
              (rand(i) * 408 - 215) +
              " " +
              (-200 - rand(i + 36) * 132)
            }
            stroke="#743722"
            strokeWidth={5 + (i % 6)}
            fill="none"
          />
        ))}
        {[
          [0, -313],
          [-116, -282],
          [127, -276],
          [-187, -218],
          [193, -206],
          [-55, -249],
          [73, -212],
          [-119, -185],
          [0, -196],
        ].map(([x, y], i) => (
          <g
            key={x + "," + y}
            transform={
              "translate(" + x + " " + y + ") rotate(" + (i * 14 - 40) + ")"
            }
          >
            <path
              d="M-82 4Q-100 -39 -57 -46Q-35 -80 1 -58Q44 -87 68 -45Q116 -25 86 19Q84 57 36 49Q2 89 -31 58Q-82 67 -82 4Z"
              fill={i % 2 ? "#d64062" : "#ec6780"}
            />
            {range(26).map((j) => (
              <use
                key={j}
                href="#floret"
                transform={
                  "translate(" +
                  Math.round(Math.cos(j * 2.4) * Math.sqrt(j) * 17) +
                  " " +
                  Math.round(Math.sin(j * 2.4) * Math.sqrt(j) * 12) +
                  ") scale(" +
                  (0.66 + rand(i * 21 + j) * 0.69) +
                  ")"
                }
                color={
                  ["#ff879c", "#ffafac", "#f66d88", "#ff98a3", "#ffd0bc"][
                    (j + i) % 5
                  ]
                }
              />
            ))}
          </g>
        ))}
      </g>
      <path
        d="M-154 -20V9M151 -20V9M0 -2V22"
        stroke="#433128"
        strokeWidth="13"
      />
      <path
        d="M-163 -34Q0 8 163 -34V-14Q0 28 -163 -14Z"
        fill="url(#timber)"
        stroke="#ffba51"
        strokeWidth="2"
      />
      {range(18).map((i) => (
        <path
          key={i}
          d={
            "M" + (i * 18 - 154) + " " + (-15 - (i - 8.5) ** 2 * 0.248) + "v19"
          }
          stroke="#71361d"
          strokeWidth="2"
        />
      ))}
    </g>
  );
}
function Scenery({ mobile: m }: { mobile: boolean }) {
  const w = m ? 840 : 1500,
    h = m ? 1440 : 960,
    y = m ? 1050 : 681;
  return (
    <svg
      aria-hidden
      className="scenery"
      viewBox={"0 0 " + w + " " + h}
      preserveAspectRatio="none"
    >
      <defs>
        <g id="floret">
          <path
            d="M-16 -6Q-20 -23 -1 -17Q14 -27 17 -9Q33 2 16 11Q10 31 -4 17Q-23 27 -19 9Q-34 -1 -16 -6"
            fill="currentColor"
            stroke="#ce4865"
            strokeOpacity=".45"
          />
          <path
            d="M-16 -6L1 1L17 -9M-4 17L1 1"
            stroke="#ffe1c6"
            opacity=".55"
            fill="none"
            strokeWidth="2"
          />
          <circle r="4" fill="#ffdb70" />
        </g>
      </defs>
      <g className="distance" transform={m ? "translate(-330 376)" : ""}>
        <path
          d="M0 571Q192 404 380 459Q470 271 675 404Q765 410 851 342Q927 286 985 415L1500 370V697H0Z"
          fill="#6b9e90"
        />
        <path
          d="M0 501Q432 490 587 396T876 446Q1155 309 1500 450V700H0Z"
          fill="#397875"
        />
        {range(30).map((i) => {
          const size = 57 + rand(i) * 133;
          return (
            <g
              key={i}
              transform={
                "translate(" + (298 + 32 * i) + " " + (531 - size) + ")"
              }
            >
              <path
                d="M0 4L32 0L45 6V204H0"
                fill={["#e99472", "#a7c5bd", "#fcd498", "#f5e8d4"][i % 4]}
              />
              <path d="M32 0L45 6V204H32Z" fill="#2d5776" opacity=".55" />
              {range(9).map((n) => (
                <path
                  key={n}
                  d={"M5 " + (13 + 15 * n) + "h22"}
                  stroke="#305c7e"
                  strokeWidth="6"
                  strokeDasharray="5 3"
                />
              ))}
            </g>
          );
        })}
        {range(38).map((i) => (
          <g
            key={i}
            transform={
              "translate(" +
              (295 + i * 25) +
              " " +
              (505 + rand(i + 7) * 106) +
              ")"
            }
          >
            <path d="M0 5V184" stroke="#604332" strokeWidth="9" />
            <circle
              r={44 + (i % 26)}
              fill={["#336c44", "#6f983c", "#286046", "#589341"][i % 4]}
            />
          </g>
        ))}
      </g>
      <rect y={y - 18} width={w} height={h - y + 18} fill="#ffe6c2" />
      <g
        transform={
          "translate(" +
          w / 2 +
          " " +
          y +
          ") scale(" +
          (m ? ".79 1.38" : "1 1") +
          ")"
        }
      >
        {range(11).map((i) => (
          <path
            key={i}
            d={
              "M" +
              (i - 5) * 109 +
              " -20q-120 44 1 73t-14 64q-144 37 9 80t-9 124h93q154 -88 11 -128t-16 -71q131 -37 2 -67t-6 -75Z"
            }
            transform={"skewX(" + (i - 5) * 16 + ")"}
            fill="#233e68"
            opacity=".94"
          />
        ))}
      </g>
      <rect
        y={y - 18}
        width={w}
        height={h - y + 18}
        fill="url(#tiles)"
        opacity=".45"
      />
      <g className="buildings">
        <g transform={m ? "translate(-91 585) scale(.76 .69)" : undefined}>
          <Garage />
        </g>
        <g transform={m ? "translate(-208 601) scale(.76 .66)" : undefined}>
          <Library />
        </g>
      </g>
      <g
        transform={
          "translate(" +
          w / 2 +
          " " +
          (y + 32) +
          ") scale(" +
          (m ? ".61 .48" : ".79") +
          ")"
        }
      >
        <Ipe />
      </g>
      {[false, true].map((right) => (
        <g
          key={String(right)}
          transform={right ? "translate(" + w + " 0) scale(-1 1)" : undefined}
        >
          <g
            transform={
              m
                ? "translate(20 471) scale(.61 .51)"
                : "translate(26 21) scale(.84 .94)"
            }
          >
            <g className="fronds">
              <Palm />
            </g>
          </g>
          <g transform={"translate(45 " + (y + 42) + ") scale(.68)"}>
            <g className="fronds">
              <Bush flowers />
            </g>
          </g>
          <g transform={"translate(" + (m ? 44 : 78) + " " + (y + 69) + ")"}>
            <Lamp />
          </g>
          <g
            transform={
              "translate(" + (m ? 268 : 596) + " " + (y + 4) + ") scale(.5)"
            }
          >
            <Lamp />
          </g>
          <g
            transform={
              "translate(" +
              (m ? 31 : 70) +
              " " +
              h +
              ") scale(" +
              (m ? 1.09 : 1.25) +
              ")"
            }
          >
            <Bush flowers />
          </g>
          <g transform={"translate(" + (m ? 120 : 176) + " " + (h + 30) + ")"}>
            <Bush flowers />
          </g>
        </g>
      ))}
    </svg>
  );
}
const Street = memo(Scenery);
function watch(fn: () => void) {
  const m = matchMedia("(max-width:740px)");
  m.addEventListener("change", fn);
  return () => m.removeEventListener("change", fn);
}
export function Square({
  pt,
  night,
  dusk,
}: {
  pt: boolean;
  night: boolean;
  dusk: (next: boolean) => void;
}) {
  const mobile = useSyncExternalStore(
    watch,
    () => matchMedia("(max-width:740px)").matches,
    () => false,
  );
  return (
    <>
      <div className={"skyline" + (night ? " night" : "")}>
        {night && (
          <div className="stars" aria-hidden>
            {range(45).map((i) => (
              <i
                key={i}
                style={{
                  left: rand(i) * 100 + "%",
                  top: rand(i + 80) * 35 + "%",
                  opacity: 0.2 + rand(i + 53) * 0.65,
                }}
              />
            ))}
          </div>
        )}
        <button
          title={pt ? "Alternar dia e noite" : "Switch day and night"}
          type="button"
          className="sun"
          aria-label={pt ? "Alternar dia e noite" : "Switch day and night"}
          aria-pressed={night}
          onClick={() => dusk(!night)}
        >
          <i />
        </button>
        {[0, 1].map((i) => (
          <div className={"cloud cloud" + i} key={i} aria-hidden>
            <svg viewBox="0 0 175 58">
              <path
                d="M1 54Q10 20 39 29C53 -4 103 -9 117 27Q135 15 147 35Q163 32 174 54Z"
                fill="url(#cream)"
                stroke="#fff9e7"
                strokeWidth="2"
              />
              <path d="M8 54Q29 38 49 45Q78 18 113 54Z" fill="#fff8e4" />
            </svg>
          </div>
        ))}
        <div className="birds">
          {range(3).map((i) => (
            <i key={i} />
          ))}
        </div>
        <div className="paperSet">
          <Street mobile={mobile} />
          <Grain />
        </div>
        <div className="petals" aria-hidden>
          {range(30).map((i) => {
            const cycle = 7.3 + rand(83 + i) * 4.2;
            return (
              <i
                key={i}
                style={{
                  left: rand(i + 42) * 91 + 4 + "%",
                  height: 82 + rand(i + 35) * 18 + "%",
                  bottom: rand(i + 90) * 13 + "%",
                  animationDelay: -((i * 0.618) % 1) * cycle + "s",
                  animationDuration: cycle + "s",
                }}
              >
                <b />
              </i>
            );
          })}
        </div>
      </div>
    </>
  );
}
