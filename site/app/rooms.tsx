import { memo } from "react";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { Grain, Bush, Truck, range } from "./paper";
import { Robot, type Tech } from "./crew";
import { stories, type Story } from "./stories";
import { names } from "./content";

export const rooms = {
  garage: {
    hub: "smarapd",
    en: "Fleet garage",
    pt: "Garagem de frotas",
    stops: ["toll", "maps", "tires"],
  },
  office: {
    hub: "smarapd",
    en: "Operations",
    pt: "Operações",
    stops: ["totals", "services"],
  },
  lab: {
    hub: "aprende",
    en: "AI lab",
    pt: "Laboratório",
    stops: ["rag", "openclaw"],
  },
  study: {
    hub: "aprende",
    en: "Study hall",
    pt: "Sala de estudos",
    stops: ["tutor", "audio", "practice"],
  },
  systems: {
    hub: "aprende",
    en: "Server room",
    pt: "Servidores",
    stops: ["migration", "infra"],
  },
} as const;
export type Room = keyof typeof rooms;
export const roomIds = Object.keys(rooms) as Room[];
type Stop = Story | "rag" | "openclaw";
const hosts: Record<Stop, Tech> = {
  toll: "cpp",
  maps: "cpp",
  tires: "sql",
  totals: "sql",
  services: "cpp",
  rag: "vector",
  openclaw: "claw",
  tutor: "chain",
  audio: "ts",
  practice: "vector",
  migration: "chain",
  infra: "ts",
};
export function roomFor(id: string) {
  if (id === "smarapd") return "garage";
  if (id === "aprende") return "lab";
  return roomIds.find((k) => rooms[k].stops.some((s) => s === id));
}
function Monitor({ screen }: { screen: Stop }) {
  return (
    <g transform="translate(104 171)">
      <path d="M97 132h53v31h24v9H67v-9h30" fill="url(#iron)" />
      <rect width="242" height="148" rx="13" fill="#613e2a" />
      <rect y="-4" width="242" height="145" rx="13" fill="url(#cream)" />
      <rect x="9" y="5" width="224" height="123" rx="8" fill="url(#iron)" />
      {screen === "audio" ? (
        <g>
          {range(31).map((i) => (
            <rect
              key={i}
              className="pulse"
              style={{ animationDelay: i * 0.018 + "s" }}
              x={23 + i * 6.5}
              y={64 - ((i * 17) % 42)}
              width="4"
              height={6 + 2 * ((i * 17) % 42)}
              rx="2"
              fill={i % 2 ? "#7be5cb" : "#feb455"}
            />
          ))}
        </g>
      ) : screen === "totals" ? (
        <g>
          <path d="M26 19H210V112H26Z" fill="#fdf1d8" />
          <path d="M26 31h184" stroke="#24946f" strokeWidth="24" />
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={"M29 " + (50 + i * 16) + "h180M" + (68 + i * 40) + " 20v90"}
              stroke="#80b7ad"
              strokeWidth="2"
            />
          ))}
          <rect
            className="cellScan"
            x="27"
            y="43"
            width="182"
            height="15"
            fill="#00ada4"
            opacity=".65"
          />
          <path d="M28 106H207" stroke="#ff8145" strokeWidth="11" />
        </g>
      ) : screen === "migration" ? (
        <g>
          <path
            className="flowLine"
            d="M36 62h177M111 62V31h55M111 62V94h55"
            fill="none"
            strokeDasharray="5 4"
            stroke="#7be8bf"
            strokeWidth="4"
          />
          {[
            [35, 62],
            [108, 62],
            [169, 30],
            [169, 95],
            [211, 62],
          ].map(([x, y]) => (
            <circle
              key={x + "-" + y}
              r="13"
              cx={x}
              cy={y}
              fill={x === 108 ? "#ff5d2c" : "#ffc458"}
            />
          ))}
        </g>
      ) : (
        <g>
          {[0, 1, 2].map((i) => (
            <g
              key={i}
              transform={
                "translate(" + (i % 2 ? 79 : 23) + " " + (17 + i * 34) + ")"
              }
            >
              <g
                className="messageLine"
                style={{ animationDelay: i * 0.87 + "s" }}
              >
                <rect
                  width="139"
                  height="27"
                  rx="9"
                  fill={i % 2 ? "#f59946" : "#42ab97"}
                />
                <path
                  d="M12 10h109M12 18h70"
                  stroke="#fff7dc"
                  strokeWidth="4"
                />
              </g>
            </g>
          ))}
        </g>
      )}
    </g>
  );
}
function Desk() {
  return (
    <g>
      <path d="M72 354h299v86H72Z" fill="url(#timber)" />
      <path d="M107 391h220v50H107" fill="#5a3124" />
      <path d="M56 362l29-23h262l32 23v13H56" fill="#954626" />
      <path d="M56 362l29-23h262l32 23Z" fill="#ffbf66" />
      <path d="M56 362H379" stroke="#ffdd90" strokeWidth="5" />
      <rect x="136" y="377" width="164" height="9" rx="4" fill="#723819" />
    </g>
  );
}
function Books({ x = 68, y = 333 }: { x?: number; y?: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      {range(5).map((i) => (
        <g
          key={i}
          transform={
            "translate(" +
            (i % 2 ? 6 : 0) +
            " " +
            -i * 16 +
            ") rotate(" +
            (i % 2 ? 1 : -1) +
            ")"
          }
        >
          <rect
            width="84"
            height="16"
            rx="4"
            fill={["#1e7067", "#ff9241", "#cf3d25", "#1d5291", "#e5b434"][i]}
          />
          <rect x="14" y="3" width="67" height="9" fill="#ffedcd" />
        </g>
      ))}
    </g>
  );
}
const Station = memo(function Station({ id }: { id: Stop }) {
  const machine = ["toll", "tires", "infra", "openclaw"].includes(id);
  return (
    <svg viewBox="0 0 440 480" className="equipment" aria-hidden>
      <ellipse cx="213" cy="441" rx="194" ry="20" fill="#582e203b" />
      <g className="prop">
        {!machine && <Desk />}
        {id === "toll" ? (
          <g>
            <g transform="translate(18 208) scale(1.52)">
              <Truck />
            </g>
            <path d="M45 410V220H72V410" fill="url(#red)" />
            <g className="gate">
              <path d="M56 235V217H343V235Z" fill="#fff7cc" />
              <path
                d="M73 226H340"
                strokeDasharray="25 24"
                stroke="#dd301a"
                strokeWidth="17"
              />
            </g>
            <circle cx="58" cy="226" r="12" fill="#233758" />
            <circle className="signal" cx="58" cy="226" r="8" fill="#ff6131" />
          </g>
        ) : id === "maps" ? (
          <g>
            <rect
              x="55"
              y="120"
              width="320"
              height="197"
              rx="9"
              fill="url(#timber)"
            />
            <rect x="65" y="130" width="300" height="177" fill="#c4d8ac" />
            <path
              d="M65 217L174 202L260 130M86 130L151 273L205 307M252 307L333 130M65 277L365 255M240 174L365 234"
              stroke="#fff6dc"
              strokeWidth="15"
              fill="none"
            />
            <path
              className="route"
              d="M93 260L192 236L243 163L324 188"
              stroke="#174cad"
              strokeWidth="8"
              strokeDasharray="10 5"
              fill="none"
            />
            <circle
              className="tracker"
              cx="93"
              cy="260"
              r="10"
              fill="#ff8c28"
              stroke="#fff"
              strokeWidth="4"
            />
            {[0, 1].map((i) => (
              <g key={i} className="pin">
                <path
                  transform={i ? "translate(319 179)" : "translate(92 263)"}
                  d="M0 0Q-22 -22 -22 -36A22 22 0 0 1 22 -36Q22 -20 0 0"
                  fill="url(#red)"
                />
                <circle
                  cx={i ? 319 : 92}
                  cy={i ? 143 : 227}
                  r="9"
                  fill="#fff4d5"
                />
              </g>
            ))}
            <path d="M148 347l21-25h94l16 25Z" fill="url(#cream)" />
          </g>
        ) : id === "tires" ? (
          <g>
            <path
              d="M73 417V126H350V417M70 262H356M70 404H356"
              stroke="#cd401d"
              strokeWidth="18"
              fill="none"
            />
            {range(4).map((i) => (
              <g
                key={i}
                transform={
                  "translate(" +
                  (146 + (i % 2) * 132) +
                  " " +
                  (192 + Math.floor(i / 2) * 141) +
                  ")"
                }
              >
                <g className={i === 3 ? "hubcap" : undefined}>
                  <circle
                    r="64"
                    fill="url(#iron)"
                    stroke="#1a1c2b"
                    strokeWidth="7"
                  />
                  <circle
                    r="52"
                    fill="none"
                    stroke="#51627b"
                    strokeWidth="5"
                    strokeDasharray="7 6"
                  />
                  <circle r="34" fill="url(#cream)" />
                  <circle
                    r="23"
                    fill="none"
                    stroke="#594336"
                    strokeWidth="7"
                    strokeDasharray="7 11"
                  />
                  <circle r="11" fill="#233458" />
                </g>
              </g>
            ))}
          </g>
        ) : id === "infra" ? (
          <g>
            {[0, 1].map((i) => (
              <g key={i} transform={"translate(" + (73 + i * 149) + " 103)"}>
                <rect width="142" height="329" rx="9" fill="url(#iron)" />
                {range(7).map((n) => (
                  <g key={n} transform={"translate(8 " + (14 + 43 * n) + ")"}>
                    <rect width="125" height="38" rx="4" fill="#0d1f31" />
                    <path
                      d="M12 9h64M12 16h64M12 23h64M12 30h64"
                      stroke="#3f5468"
                      strokeWidth="3"
                    />
                    <circle cx="94" cy="18" r="4" fill="#8de6a7" />
                    <circle
                      cx="108"
                      cy="18"
                      r="4"
                      fill="#ffab36"
                      className="led"
                      style={{ animationDelay: -(n * 0.47 + i * 0.25) + "s" }}
                    />
                  </g>
                ))}
              </g>
            ))}
          </g>
        ) : id === "rag" ? (
          <g>
            <rect
              x="94"
              y="109"
              width="237"
              height="228"
              rx="9"
              fill="url(#timber)"
            />
            {range(12).map((i) => (
              <g
                key={i}
                transform={
                  "translate(" +
                  (102 + (i % 3) * 76) +
                  " " +
                  (116 + Math.floor(i / 3) * 55) +
                  ")"
                }
              >
                <rect
                  width="70"
                  height="49"
                  rx="3"
                  fill="url(#amber)"
                  stroke="#74381b"
                  strokeWidth="2"
                />
                <rect x="15" y="10" width="40" height="14" fill="#fff6ca" />
                <rect
                  x="23"
                  y="30"
                  width="25"
                  height="7"
                  rx="3"
                  fill="#734022"
                />
              </g>
            ))}
            <g className="file">
              <g className="excerpt">
                <path d="M169 271v-59h84v59" fill="#fff7dc" />
                <path
                  d="M181 221h55m-55 8h41m-41 8h35"
                  stroke="#236871"
                  strokeWidth="4"
                />
              </g>
              <rect
                x="164"
                y="252"
                width="93"
                height="53"
                rx="4"
                fill="url(#red)"
              />
              <rect
                x="190"
                y="266"
                width="42"
                height="15"
                rx="4"
                fill="#fff3c9"
              />
            </g>
            <Books x={42} />
          </g>
        ) : id === "openclaw" ? (
          <g>
            <path
              d="M69 358V433M344 358V433"
              stroke="#164763"
              strokeWidth="26"
            />
            <rect
              x="32"
              y="314"
              width="367"
              height="59"
              rx="28"
              fill="url(#iron)"
              stroke="#ee7523"
              strokeWidth="8"
            />
            {range(8).map((i) => (
              <g key={i} transform={"translate(" + (61 + i * 44) + " 343)"}>
                <circle r="14" fill="#ffe6c6" />
                <path
                  className="roller"
                  d="M-8 0H8"
                  stroke="#a4683d"
                  strokeWidth="4"
                />
              </g>
            ))}
            <g className="belt">
              {range(3).map((i) => (
                <g key={i} transform={"translate(" + (54 + i * 118) + " 252)"}>
                  <g className={i === 1 ? "liftBox" : undefined}>
                    <rect y="10" width="70" height="48" fill="url(#timber)" />
                    <rect x="6" width="57" height="44" fill="#fffade" />
                    <rect
                      y="17"
                      width="70"
                      height="45"
                      rx="4"
                      fill="url(#amber)"
                    />
                    <rect x="23" y="30" width="27" height="18" fill="#fffcdd" />
                    <path
                      d="M29 35h16m-16 6h10"
                      stroke="#157883"
                      strokeWidth="3"
                    />
                  </g>
                </g>
              ))}
            </g>
            <g className="picker">
              <path d="M218 65V180" stroke="#354458" strokeWidth="20" />
              <path
                d="M218 167l-54 46 19 44M218 167l54 46-19 44"
                stroke="#ed4921"
                strokeWidth="17"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="218" cy="167" r="22" fill="url(#amber)" />
            </g>
          </g>
        ) : id === "practice" || id === "services" ? (
          <g>
            <Books />
            <g transform="rotate(-8 225 228)">
              <rect
                x="146"
                y="118"
                width="158"
                height="222"
                rx="10"
                fill="url(#red)"
              />
              <rect
                x="155"
                y="131"
                width="139"
                height="193"
                rx="6"
                fill="url(#cream)"
              />
              <rect
                x="193"
                y="106"
                width="59"
                height="37"
                rx="7"
                fill="url(#iron)"
              />
              {range(4).map((i) => (
                <g key={i} transform={"translate(171 " + (164 + i * 28) + ")"}>
                  <circle r="7" fill="#3a927f" />
                  {id === "practice" && (
                    <path
                      className="checkmark"
                      style={{ animationDelay: i * 0.48 + "s" }}
                      d="M105 0l6 6 12-14"
                      fill="none"
                      stroke="#19916e"
                      strokeWidth="6"
                    />
                  )}
                  <path d="M15 0h82" stroke="#8e8771" strokeWidth="6" />
                </g>
              ))}
              {id === "services" && (
                <path
                  className="signature"
                  d="M167 298q50-78 19-7t39-14q-8 40 22 12t24-5"
                  fill="none"
                  stroke="#2044a1"
                  strokeWidth="5"
                />
              )}
            </g>
          </g>
        ) : (
          <g>
            <Monitor screen={id} />
            {id === "audio" ? (
              <g transform="translate(98 267)">
                <path
                  d="M-23 0v24q25 34 48 0V0M1 40v38m-21 0h44"
                  stroke="#253c56"
                  fill="none"
                  strokeWidth="9"
                />
                <rect
                  x="-15"
                  y="-25"
                  width="32"
                  height="54"
                  rx="14"
                  fill="url(#red)"
                />
              </g>
            ) : (
              <Books />
            )}
          </g>
        )}
        <Workplace id={id} />
      </g>
    </svg>
  );
});
function Backdrop({ room }: { room: Room }) {
  const garage = rooms[room].hub === "smarapd";
  return (
    <svg
      aria-hidden
      className="roomArt"
      viewBox="0 0 1400 680"
      preserveAspectRatio="none"
    >
      <rect
        width="1400"
        height="680"
        fill={garage ? "#acc6c4" : room === "systems" ? "#4e7c83" : "#fcdfad"}
      />
      {range(7).map((i) => (
        <g key={i} transform={"translate(" + i * 213 + " 0)"}>
          <rect
            x="-26"
            y="52"
            width="190"
            height="398"
            rx={garage ? 3 : 90}
            fill={garage ? "url(#panes)" : "url(#stacks)"}
            stroke={garage ? "#285487" : "#8e4524"}
            strokeWidth="15"
          />
          <path
            d="M-31 99h200v353H-31Z"
            fill={garage ? "#174286" : "#bb6820"}
            opacity=".18"
          />
        </g>
      ))}
      <path
        d="M0 317h1400v199H0Z"
        fill={garage ? "url(#blue)" : "url(#timber)"}
      />
      <path d="M0 321h1400M0 504h1400" stroke="#ffc374" strokeWidth="14" />
      <path d="M0 253H1400V510H0Z" fill="#331415" opacity=".22" />
      <rect
        y="509"
        width="1400"
        height="181"
        fill={garage ? "#a9b7b3" : "#d99656"}
      />
      {range(23).map((i) => (
        <path
          key={i}
          d={"M" + i * 68 + " 509L" + (i * 129 - 635) + " 690"}
          stroke="#813d21"
          strokeOpacity=".25"
          strokeWidth="3"
        />
      ))}
      <path
        d="M0 539h1400M0 596h1400M0 669h1400"
        stroke="#67361d"
        strokeWidth="3"
        opacity=".2"
      />
      <path
        d="M0 13H1400"
        stroke={garage ? "#1c4383" : "#773722"}
        strokeWidth="75"
      />
      <path
        d="M0 34H1400"
        stroke={garage ? "#ea5123" : "#eb9d4a"}
        strokeWidth="14"
      />
      {range(5).map((i) => (
        <g key={i} transform={"translate(" + (114 + i * 293) + " 0)"}>
          <path d="M0 43V107" stroke="#282633" strokeWidth="6" />
          <path
            d="M-53 124Q0 53 53 124"
            fill={garage ? "url(#red)" : "url(#amber)"}
          />
          <ellipse cy="124" rx="50" ry="7" fill="#fff9af" />
          <path d="M-48 126L-161 511H166L48 126" fill="#fff6bc" opacity=".14" />
        </g>
      ))}
      {[50, 1350].map((x) => (
        <g key={x} transform={"translate(" + x + " 534)"}>
          <path d="M-55 -21H55L34 54H-35Z" fill="url(#red)" />
          <Bush />
        </g>
      ))}
    </svg>
  );
}
export function Interior({
  room,
  pt,
  entering,
}: {
  room: Room;
  pt: boolean;
  entering: boolean;
}) {
  const lang = pt ? "pt" : "en",
    current = rooms[room],
    hub = current.hub,
    labels = names[lang],
    data = stories(pt);
  return (
    <main
      className={"interior " + hub + "Room"}
      inert={entering}
      data-entering={entering || undefined}
    >
      <div className="floorNav">
        <a className="outside" href="#city">
          <ArrowLeft />
          {pt ? "Praça" : "Plaza"}
        </a>
        <h1>{labels[hub]}</h1>
        <div className="floors">
          {roomIds
            .filter((k) => rooms[k].hub === hub)
            .map((k) => (
              <a
                key={k}
                aria-current={k === room ? "page" : undefined}
                href={"#city/" + hub + "/" + k}
              >
                {rooms[k][lang]}
              </a>
            ))}
        </div>
      </div>
      <div key={room} className="hall">
        <Backdrop room={room} />
        <div className="stations">
          {current.stops.map((id) => (
            <a
              key={id}
              className={"station " + id + "Stop"}
              href={"#city/" + id + "/" + room}
            >
              <div className="model">
                <Station id={id} />
              </div>
              <span>
                {id === "rag" || id === "openclaw" ? labels[id] : data[id].name}
                <ArrowUpRight />
              </span>
            </a>
          ))}
        </div>
        <Grain />
      </div>
      <footer>
        <a href={"#portfolio/" + hub}>
          {pt ? "Ver todos os projetos" : "All projects"} <ArrowUpRight />
        </a>
        <a href={"#city/guide/" + room}>
          <MessageCircle />
          {pt ? "Fale com o guia" : "Ask the guide"}
        </a>
      </footer>
    </main>
  );
}

// Robot and equipment share one coordinate system. The grip rests at (302,383)
// in the station, so tools stay in the hand at every viewport size.
function HandTool({ id }: { id: Stop }) {
  switch (id) {
    case "services":
    case "practice":
      return (
        <g
          transform={
            id === "practice" ? "rotate(18) scale(1.22)" : "rotate(-5)"
          }
        >
          <path
            d="M-63 -89L9 12"
            stroke="#623621"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M-63 -89L9 12"
            stroke="#ffbf28"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path d="M-69 -87l-5-17 16 11Z" fill="#2a3755" />
          <path d="M-3 -4l12 16" stroke="#f2695a" strokeWidth="11" />
        </g>
      );
    case "maps":
      return (
        <g>
          <path
            d="M0 0L-69 -168"
            stroke="#723221"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path d="M0 0L-69 -168" stroke="#ffcf85" strokeWidth="3" />
          <circle
            cx="-69"
            cy="-168"
            r="10"
            fill="#fa6147"
            stroke="#fff1c7"
            strokeWidth="3"
          />
        </g>
      );
    case "tires":
      return (
        <g transform="rotate(-26)">
          <path
            d="M0 5V-49"
            stroke="#3b5068"
            strokeWidth="17"
            strokeLinecap="round"
          />
          <path
            d="M0 5V-49"
            stroke="#a3c4db"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M-16 -58A17 17 0 1 0 16 -58"
            fill="none"
            stroke="#f8f5d6"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </g>
      );
    case "infra":
    case "rag":
      return (
        <g transform="rotate(-17)">
          <rect
            x="-13"
            y="-23"
            width="24"
            height="36"
            rx="5"
            fill="#1a2d47"
            stroke="#ffc555"
            strokeWidth="4"
          />
          <path
            d="M-12 -29L-116 -65V-2L-12 -12Z"
            fill="#71ffe3"
            className="scannerLight"
            opacity=".44"
          />
          <rect
            x="-22"
            y="-34"
            width="39"
            height="24"
            rx="6"
            fill="#264558"
            stroke="#fff5c9"
            strokeWidth="4"
          />
          <path d="M-19 -28v12" stroke="#56ffcf" strokeWidth="6" />
        </g>
      );
    case "audio":
      return (
        <g transform="rotate(-32)">
          <rect
            x="-9"
            y="-43"
            width="18"
            height="55"
            rx="6"
            fill="#244262"
            stroke="#ffdf9c"
            strokeWidth="4"
          />
          <circle
            cy="-49"
            r="19"
            fill="url(#red)"
            stroke="#fdf1d8"
            strokeWidth="4"
          />
          <path d="M-17 -44H17M-17 -53H17" stroke="#743522" strokeWidth="4" />
          <path
            className="soundRings"
            d="M-23 -70q23 -23 46 0M-35 -80q35 -36 70 0"
            fill="none"
            stroke="#ffe769"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
      );
    default:
      return null;
  }
}
function Workplace({ id }: { id: Stop }) {
  const consolePanel = [
    "toll",
    "totals",
    "openclaw",
    "tutor",
    "migration",
  ].includes(id);
  return (
    <>
      {consolePanel && (
        <g transform="translate(225 386)">
          <path d="M17 12v37h53V12" fill="#143655" />
          <rect
            width="98"
            height="31"
            rx="6"
            fill="url(#iron)"
            stroke="#f7d28e"
            strokeWidth="4"
          />
          <rect
            className="keycap"
            x="61"
            y="-9"
            width="29"
            height="14"
            rx="6"
            fill="url(#red)"
          />
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              className="led"
              style={{ animationDelay: -i * 0.47 + "s" }}
              cx={13 + 16 * i}
              cy="15"
              r="5"
              fill="#58eacc"
            />
          ))}
        </g>
      )}
      <g transform="translate(287 287)">
        <g className="worker">
          <Robot kind={hosts[id]} tool={<HandTool id={id} />} />
        </g>
      </g>
    </>
  );
}
