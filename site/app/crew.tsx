import { memo, useId, useRef, type ReactNode } from "react";
import { MessageCircle } from "lucide-react";

export function crew(pt: boolean) {
  const t = (en: string, br: string) => (pt ? br : en);
  return {
    cpp: {
      name: "C++Builder",
      hub: "smarapd",
      tag: t("The mechanic", "O mecânico"),
      story: t(
        "At Smarapd I work on production ERP modules built with C++Builder and UniGUI. I use C++ to connect business rules to native libraries and external services. An Excel reader, for instance, has to fit the same application that already manages fleet vehicles.",
        "Na Smarapd trabalho nos módulos de produção do ERP em C++Builder e UniGUI. Uso C++ para ligar as regras de negócio a bibliotecas nativas e serviços externos. Um leitor de Excel, por exemplo, precisa funcionar dentro da mesma aplicação que já controla os veículos da frota.",
      ),
      links: ["toll", "maps", "services"],
    },
    sql: {
      name: "SQL Server",
      hub: "smarapd",
      tag: t("The data keeper", "O guardião dos dados"),
      story: t(
        "I write and optimize queries and stored procedures for fleet and inventory operations. I also follow the data downstream into interfaces and reports. One investigation took me from the SQL query all the way to the total rows in an Excel template.",
        "Escrevo e otimizo consultas e stored procedures para as operações de frota e estoque. Também acompanho o caminho dos dados até as telas e os relatórios. Em uma investigação, segui o caminho da consulta SQL até as linhas de totalização de um modelo Excel.",
      ),
      links: ["totals", "tires", "toll"],
    },
    chain: {
      name: "LangChain.js",
      hub: "aprende",
      tag: t("The connector", "O conector"),
      story: t(
        "I use LangChain.js to bring together the student’s input, retrieved text and instructions in TypeScript. The chain has to produce an answer the interface can use, from Markdown for a summary to structured JSON for an exam.",
        "Uso LangChain.js para combinar a entrada do estudante, os trechos recuperados e as instruções em TypeScript. A saída precisa funcionar na interface, do Markdown de um resumo ao JSON estruturado de uma prova.",
      ),
      links: ["migration", "rag", "practice"],
    },
    vector: {
      name: "Qdrant",
      hub: "aprende",
      tag: t("The archivist", "O arquivista"),
      story: t(
        "I use Qdrant to find study passages by meaning. The application embeds a question with OpenAI’s text-embedding-3-small and uses the resulting vector to search the collection. The tutor and the summary generator draw on that context in different ways.",
        "Uso o Qdrant para localizar trechos de estudo pelo significado. A aplicação transforma a pergunta em um vetor com o text-embedding-3-small da OpenAI e consulta a coleção. O tutor e o gerador de resumos usam esse contexto de maneiras diferentes.",
      ),
      links: ["rag", "tutor", "infra"],
    },
    claw: {
      name: "OpenClaw",
      hub: "aprende",
      tag: t("The agent coordinator", "O coordenador de agentes"),
      story: t(
        "I used OpenClaw to coordinate agents working on exam PDFs. I wanted interpretation for classification and fidelity for extraction. I paired the agents with rule-based checks, checkpoints every 100 questions and a queue for records that needed review.",
        "Usei o OpenClaw para coordenar agentes no processamento de PDFs de provas. A classificação pedia interpretação e a extração exigia fidelidade. Combinei os agentes com verificações por regras, checkpoints a cada 100 questões e uma fila de revisão.",
      ),
      links: ["openclaw", "practice"],
    },
    ts: {
      name: "TypeScript",
      hub: "aprende",
      tag: t("The builder", "O construtor"),
      story: t(
        "In Aprende.ai I work across React components, Next.js routes and the services behind them. I use TypeScript to express what moves between these layers, from a student’s session and a saved attempt to the structure of a generated flashcard.",
        "No Aprende.ai trabalho nos componentes React, nas rotas Next.js e nos serviços que elas acionam. Uso TypeScript para representar os dados que circulam entre essas camadas, da sessão do aluno e de uma tentativa salva à estrutura de um flashcard gerado.",
      ),
      links: ["infra", "audio", "practice", "migration"],
    },
  } as const;
}
export type Tech = keyof ReturnType<typeof crew>;
export const team = Object.keys(crew(false)) as Tech[];
export function isTech(id: string): id is Tech {
  return team.includes(id as Tech);
}
const palette = {
  guide: ["#ff9a26", "#ec5209", "#892b06"],
  cpp: ["#77cef7", "#116cd4", "#103675"],
  sql: ["#ffdc65", "#e99609", "#a74a02"],
  vector: ["#ea97eb", "#9a40ad", "#551e7c"],
  chain: ["#61e9bc", "#058770", "#054435"],
  claw: ["#ff8b61", "#ee3618", "#9d1208"],
  ts: ["#7bdfff", "#187ee0", "#133a90"],
};
type Kind = Tech | "guide";
export function Robot({ kind, tool }: { kind: Kind; tool?: ReactNode }) {
  const working = tool !== undefined;
  const Canvas = working ? "g" : "svg";
  const uid = useId(),
    paint = (id: string) => "url(#" + uid + id + ")";
  const [light, mid, dark] = palette[kind];
  const guide = kind === "guide",
    claw = kind === "claw",
    chain = kind === "chain",
    sql = kind === "sql",
    vector = kind === "vector",
    cpp = kind === "cpp";
  const metal = paint("metal"),
    paper = paint("paper"),
    ink = paint("ink");
  return (
    <Canvas
      className={"robot robot-" + kind}
      viewBox={working ? undefined : "0 0 152 165"}
      aria-hidden="true"
    >
      <defs>
        {Object.entries({
          metal: [light, mid, dark],
          paper: ["#fffef1", "#ffe9c8", "#c28758"],
          ink: ["#294467", "#102139", "#051122"],
        }).map(([key, c]) => (
          <linearGradient key={key} id={uid + key} x1="12%" x2="75%" y2="110%">
            <stop stopColor={c[0]} />
            <stop offset=".65" stopColor={c[1]} />
            <stop offset="1" stopColor={c[2]} />
          </linearGradient>
        ))}
        <filter id={uid + "grain"}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".62"
            numOctaves="3"
            result="noise"
          />
          <feComposite
            in="noise"
            in2="SourceGraphic"
            operator="in"
            result="mask"
          />
          <feComponentTransfer in="mask" result="faint">
            <feFuncA type="linear" slope=".11" />
          </feComponentTransfer>
          <feBlend in="faint" in2="SourceGraphic" mode="normal" />
        </filter>
      </defs>
      {!chain && kind !== "ts" && (
        <ellipse
          className="ground"
          cx="83"
          cy="154"
          rx="54"
          ry="8"
          fill="#391f19"
          opacity=".45"
        />
      )}
      <g className="motion">
        <g filter={working ? undefined : paint("grain")}>
          {[-1, 1].map((side) => (
            <g key={side} transform={"translate(" + (75 + side * 19) + " 0)"}>
              <path d="M-9 120h18v24h-18z" fill={dark} />
              <rect x="-10" y="129" width="20" height="9" rx="3" fill={mid} />
              <path d="M-14 150q0-17 14-17t15 17v4h-29" fill={paper} />
              <path d="M-14 147q16 3 29 0v6q-15 6-29 0z" fill={metal} />
            </g>
          ))}
          {[-1, 1].map((side) => (
            <g
              key={side}
              transform={
                "translate(" + (75 + side * 27) + " 98) scale(" + side + " 1)"
              }
            >
              <g
                className={side === 1 ? "arm" : "leftArm"}
                transform={
                  working
                    ? side === -1
                      ? "rotate(-58)"
                      : "rotate(-12)"
                    : claw
                      ? "rotate(-76)"
                      : chain
                        ? "rotate(-120)"
                        : guide && side === 1
                          ? "rotate(-86)"
                          : "rotate(-7)"
                }
              >
                <circle r="11" fill={dark} />
                <path
                  d="M0 0Q14 7 19 24"
                  stroke={metal}
                  fill="none"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path d="M12 12L20 25" stroke={paper} strokeWidth="15" />
                <circle cx="19" cy="27" r="9" fill={claw ? metal : paper} />
                {claw ? (
                  <g fill={metal} stroke={dark} strokeWidth="1.5">
                    <path d="M19 24Q-6 20 2 50Q20 46 19 24" />
                    <path d="M18 24Q43 15 37 45Q20 45 18 24" />
                  </g>
                ) : (
                  <path
                    d="M14 27q9 12 13-1"
                    stroke={guide ? "#a57954" : dark}
                    strokeWidth="3"
                    fill="none"
                  />
                )}
                {working && side === -1 && (
                  <g transform="translate(19 27) rotate(58) scale(-1 1)">
                    {tool}
                  </g>
                )}
                {cpp && side === 1 && !working && (
                  <path
                    d="M19 29l18-21m-5-7a8 8 0 1 0 11 10"
                    stroke="#d8ecf6"
                    fill="none"
                    strokeLinecap="round"
                    strokeWidth="7"
                  />
                )}
              </g>
            </g>
          ))}
          <path
            d="M44 95Q45 81 74 81T106 95L111 122Q110 134 76 134T39 122Z"
            fill={guide ? paper : metal}
            stroke={guide ? "#bb7643" : dark}
            strokeWidth="1.2"
          />
          {guide ? (
            <>
              <path d="M94 85L54 126" stroke="#7c3917" strokeWidth="7" />
              <circle cx="96" cy="104" r="6" fill={metal} />
              <g transform="rotate(7 50 120)">
                <rect
                  x="29"
                  y="111"
                  width="43"
                  height="28"
                  rx="5"
                  fill="#7e340e"
                />
                <rect
                  x="29"
                  y="111"
                  width="39"
                  height="26"
                  rx="4"
                  fill="#bb540d"
                />
                <path d="M29 110h40v11q-20 10-40 0Z" fill={metal} />
                <circle cx="50" cy="123" r="3.5" fill="#ffc255" />
              </g>
            </>
          ) : sql ? (
            <g className="drawers">
              {[96, 107, 118].map((y) => (
                <g key={y}>
                  <rect x="52" y={y} width="47" height="13" rx="4" fill={ink} />
                  <ellipse cx="75" cy={y} rx="23" ry="5" fill={paper} />
                  <circle cx="89" cy={y + 7} r="2" fill="#87fbbc" />
                </g>
              ))}
            </g>
          ) : vector ? (
            <g className="drawers">
              {[95, 112].map((y) => (
                <g key={y}>
                  <rect
                    x="52"
                    y={y}
                    width="46"
                    height="15"
                    rx="2"
                    fill={paper}
                  />
                  <rect
                    x="68"
                    y={y + 4}
                    width="14"
                    height="5"
                    rx="2"
                    fill={dark}
                  />
                </g>
              ))}
            </g>
          ) : chain ? (
            <g
              stroke="#fffbe9"
              fill="none"
              strokeWidth="4"
              transform="rotate(40 75 110)"
            >
              <rect x="56" y="103" width="23" height="14" rx="7" />
              <rect x="73" y="103" width="23" height="14" rx="7" />
            </g>
          ) : claw ? (
            <path d="M75 128L54 107L63 98L75 104L87 98L96 107Z" fill={paper} />
          ) : (
            <text
              x="75"
              y="121"
              textAnchor="middle"
              fill="#fffdf0"
              fontWeight="1000"
              fontSize="24"
            >
              {cpp ? "C++" : "TS"}
            </text>
          )}
          {kind === "ts" && (
            <g className="propeller">
              <path
                fill="#ff9c18"
                stroke="#933708"
                strokeWidth="1"
                d="M70 10Q13 -8 12 10T70 10Q132 -9 132 10T70 10"
              />
            </g>
          )}
          <g className="head">
            <g
              transform={
                guide ? "rotate(-7 74 55)" : vector ? "rotate(6 74 55)" : ""
              }
            >
              <path d="M74 37L70 11" stroke="#122643" strokeWidth="5" />
              <circle
                cx="70"
                cy="10"
                r="7"
                fill={claw || guide ? "#ed391c" : metal}
              />
              <circle cx="68" cy="8" r="2" fill="white" opacity=".7" />
              <rect x="22" y="48" width="106" height="31" rx="14" fill={dark} />
              <rect
                x="28"
                y="29"
                width="94"
                height="62"
                rx={guide ? 29 : sql ? 13 : 22}
                fill={dark}
              />
              <rect
                x="29"
                y="26"
                width="92"
                height="62"
                rx={guide ? 29 : sql ? 13 : 22}
                fill={guide || chain || vector ? paper : metal}
                stroke="#fff8da"
                strokeWidth="1.5"
              />
              <rect
                x={guide ? 48 : 38}
                y="36"
                width={guide ? 68 : 74}
                height="44"
                rx="19"
                fill={ink}
                stroke={guide ? "#fffbda" : dark}
                strokeWidth="2"
              />
              <path
                d="M55 42h35"
                stroke="#fff"
                strokeOpacity=".15"
                strokeLinecap="round"
                strokeWidth="3"
              />
              <ellipse cx="29" cy="62" rx="9" ry="14" fill={metal} />
              <g className="eyes" fill="#fffad2">
                {[60, 89].map((x) =>
                  guide ? (
                    <path
                      key={x}
                      d={"M" + (x - 1) + " 62q6-14 13 0"}
                      stroke="#fff3cd"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                    />
                  ) : (
                    <rect
                      key={x}
                      x={x - 5}
                      y="49"
                      width="10"
                      height="17"
                      rx="5"
                    />
                  ),
                )}
              </g>
              {vector && (
                <g stroke="#ffc150" strokeWidth="3" fill="none">
                  <circle cx="60" cy="58" r="14" />
                  <circle cx="89" cy="58" r="14" />
                </g>
              )}
              {cpp && (
                <path
                  d="M27 38Q29 13 75 14T119 35L132 39V44H25Z"
                  fill="#ffc045"
                  stroke="#934c0b"
                  strokeWidth="2"
                />
              )}
              {chain && (
                <path d="M24 39Q33 10 78 19T120 36Q62 30 24 39" fill={metal} />
              )}
              {claw && (
                <path
                  d="M52 32L39 13M92 32L108 13"
                  stroke={mid}
                  strokeLinecap="round"
                  strokeWidth="6"
                />
              )}
            </g>
          </g>
        </g>
      </g>
    </Canvas>
  );
}
export const Plaza = memo(function Plaza({ pt }: { pt: boolean }) {
  const bots = crew(pt);
  // Keep the hit area still and finish the landing even if the pointer leaves.
  function jump(event: React.SyntheticEvent<HTMLAnchorElement>) {
    if (document.documentElement.dataset.motion !== "on") return;
    event.currentTarget.dataset.bounce = "true";
  }
  function land(event: React.AnimationEvent<HTMLAnchorElement>) {
    if (event.animationName === "hop")
      delete event.currentTarget.dataset.bounce;
  }
  const reaction = {
    onPointerEnter: jump,
    onFocus: jump,
    onAnimationEnd: land,
  };
  const tree = useRef<HTMLButtonElement>(null);
  function bloom() {
    if (document.documentElement.dataset.motion !== "on") return;
    tree.current?.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    tree.current?.querySelectorAll("i").forEach((p, i) =>
      p.animate(
        [
          { opacity: 0, transform: "translate(0,0)" },
          { opacity: 1, offset: 0.18 },
          {
            opacity: 0.95,
            transform: "translate(2vw,8vh) rotate(120deg)",
            offset: 0.55,
          },
          {
            opacity: 0,
            transform:
              "translate(" + ((i % 4) * 3 - 5) + "vw,23vh) rotate(300deg)",
          },
        ],
        { duration: 1150 + i * 85, delay: (i * 107) % 550 },
      ),
    );
  }
  return (
    <>
      <button
        ref={tree}
        className="bloom"
        aria-label={pt ? "Soltar pétalas do ipê" : "Scatter blossom petals"}
        onPointerEnter={bloom}
        onClick={bloom}
      >
        {Array.from({ length: 14 }, (_, i) => (
          <i
            key={i}
            style={{ left: ((i * 47) % 100) + "%", top: ((i * 29) % 75) + "%" }}
          />
        ))}
      </button>
      {team.map((id) => (
        <a
          key={id}
          className={"resident " + id}
          {...reaction}
          href={"#city/" + id}
          aria-label={bots[id].name + " · " + bots[id].tag}
        >
          <div className="rig">
            {id === "chain" && <div className="rope" />}
            <div className="acrobat">
              <Robot kind={id} />
            </div>
          </div>
          <span>{bots[id].name}</span>
          <em>{bots[id].tag}</em>
        </a>
      ))}
      <a className="bot" href="#city/guide" {...reaction}>
        <div className="rig">
          <div className="acrobat">
            <Robot kind="guide" />
          </div>
        </div>
        <span>
          <MessageCircle />
          {pt ? "Fale com o guia" : "Ask the guide"}
        </span>
      </a>
    </>
  );
});
