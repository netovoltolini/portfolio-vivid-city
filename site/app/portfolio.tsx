"use client";
import { useState, useEffect, useRef } from "react";
import { Interior, rooms, roomIds, roomFor, type Room } from "./rooms";
import "./rooms.css";
import { Stock } from "./paper";
import { useCityMotion } from "./motion";
import { useDoorway } from "./doorway";
import { Square } from "./square";
import "./paper.css";
import {
  Map,
  Play,
  Pause,
  Rows3,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  FileText,
  X,
  Send,
  Printer,
  Mail,
  Layers,
  Truck,
  MapPin,
  Globe,
  ChevronRight,
} from "lucide-react";
import { facts, names, topics, type Topic } from "./content";
import { District, More, Team, type Destination as Screen } from "./district";
import { isStory, stories } from "./stories";
import { isTech, crew, Plaza, Robot } from "./crew";
import "./city.css";
type Reply = { text: string; source?: Topic; question?: boolean };
export default function Portfolio({ pt = false }) {
  const lang = pt ? "pt" : "en",
    t = (en: string, br: string) => (pt ? br : en),
    labels = names[lang];
  const { paused, toggle } = useCityMotion();
  const motionLabel = paused
    ? t("Enable animations", "Ativar animações")
    : t("Pause animations", "Pausar animações");
  const [night, dusk] = useState(false);
  const { approaching, enter, setEntry } = useDoorway();
  const [list, setList] = useState(false),
    [room, setRoom] = useState<Room | undefined>(),
    [page, setPage] = useState<Screen>(""),
    [messages, update] = useState<Reply[]>([]),
    [busy, setBusy] = useState(false);
  const parent = isStory(page)
    ? stories(pt)[page].hub
    : isTech(page)
      ? crew(pt)[page].hub
      : page === "rag" || page === "openclaw"
        ? "aprende"
        : null;
  const modal = useRef<HTMLDialogElement>(null),
    end = useRef<HTMLDivElement>(null);
  const inside = !list && room;
  const displayedRoom = inside || approaching?.room;
  const showDialog = !!page && (!inside || rooms[inside].hub !== page);
  const link = (s: Screen = "", v = list) => {
    const destination = s === page ? room : roomFor(s);
    const tail = s && inside && !v ? destination || room : undefined;
    return (
      "#" +
      (v ? "portfolio" : "city") +
      (s ? "/" + s : "") +
      (tail ? "/" + tail : "")
    );
  };
  const exit = inside ? "#city/" + rooms[inside].hub + "/" + inside : link();
  useEffect(() => {
    if (!inside || showDialog) return;
    function leave(e: KeyboardEvent) {
      if (e.key === "Escape") location.hash = "#city";
    }
    window.addEventListener("keydown", leave);
    return () => window.removeEventListener("keydown", leave);
  }, [inside, showDialog]);
  useEffect(() => {
    document.documentElement.lang = lang;
    function sync() {
      setEntry(undefined);
      const [view, topic, floor] = location.hash.slice(1).split("/");
      setList(view === "portfolio");
      const next = roomIds.find((k) => k === floor);
      const hub = topic === "smarapd" || topic === "aprende";
      setRoom(
        view === "portfolio"
          ? undefined
          : hub
            ? next && rooms[next].hub === topic
              ? next
              : roomFor(topic)
            : next,
      );
      if (hub || !topic) window.scrollTo(0, 0);
      setPage(
        isStory(topic) ||
          isTech(topic) ||
          topic === "guide" ||
          topics.includes(topic as Topic)
          ? (topic as Screen)
          : "",
      );
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [lang, setEntry]);
  useEffect(() => {
    const box = modal.current!;
    if (showDialog) {
      box.showModal();
      box.scrollTop = 0;
      box.querySelector("h2")?.focus({ preventScroll: true });
    } else box.close();
  }, [page, showDialog]);
  useEffect(() => {
    if (page === "guide") end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy, page]);
  async function ask(q: string) {
    if (!q.trim() || busy) return;
    setBusy(true);
    update((m) => [...m, { text: q, question: true }]);
    try {
      const res = await fetch("/api/guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q, lang }),
      });
      if (!res.ok) throw Error();
      const a = await res.json();
      update((m) => [...m, a]);
    } catch {
      update((m) => [
        ...m,
        {
          text: t(
            "Guide temporarily unavailable. You can still open both cases and the lab below.",
            "Guia temporariamente indisponível. Os casos e o laboratório continuam acessíveis abaixo.",
          ),
        },
      ]);
    } finally {
      setBusy(false);
    }
  }
  const guide = t("Ask the guide", "Fale com o guia");
  const tabs = (
    <div className="tabs">
      {[false, true].map((v) => (
        <a
          key={String(v)}
          aria-current={v === list ? "page" : undefined}
          href={link(page, v)}
        >
          {v ? <Rows3 /> : <Map />}
          {v ? t("Portfolio", "Portfólio") : t("City", "Cidade")}
        </a>
      ))}
    </div>
  );
  const langs = (
    <div className="langs">
      <Globe />
      <a aria-current={!pt} href={"/" + link(page)}>
        EN
      </a>
      <span>/</span>
      <a aria-current={pt} href={"/pt" + link(page)}>
        PT
      </a>
    </div>
  );
  const title = (
    <>
      <h1>
        Altair Voltolini Neto<span>.</span>
      </h1>
      <p>
        Software Engineer <b>·</b> Backend &amp; Applied AI
      </p>
    </>
  );
  const cards = (ids: Topic[]) => (
    <div className="cards">
      {ids.map((id) => (
        <a key={id} href={link(id)}>
          {id === "openclaw" ? (
            <Robot kind="claw" />
          ) : id === "rag" ? (
            <Robot kind="vector" />
          ) : id === "smarapd" ? (
            <Truck />
          ) : (
            <Layers />
          )}
          <div>
            <strong>{labels[id]}</strong>
            <small>
              {
                {
                  rag: t(
                    "From source material to summary",
                    "Do material ao resumo",
                  ),
                  openclaw: t(
                    "Agent orchestration & quality checks",
                    "Orquestração de agentes e qualidade",
                  ),
                  smarapd: t(
                    "Fleet ERP · 5 engineering stories",
                    "ERP de Frotas · 5 histórias de engenharia",
                  ),
                  aprende: t(
                    "AI study platform & lab",
                    "Plataforma de estudos e laboratório",
                  ),
                  resume: "",
                  contact: "",
                }[id]
              }
            </small>
          </div>
          <ChevronRight />
        </a>
      ))}
    </div>
  );
  const contact = (
    <div className="contacts">
      <a href="mailto:neto_voltolini@hotmail.com">
        <Mail />
        neto_voltolini@hotmail.com
      </a>
      <a href="https://www.linkedin.com/in/netovoltolini/">
        LinkedIn <ArrowUpRight />
      </a>
      <a href="https://github.com/netovoltolini">
        GitHub <ArrowUpRight />
      </a>
    </div>
  );
  const resume = (
    <>
      <h3>Smarapd · 2021 – {t("present", "hoje")}</h3>
      <p>
        {t(
          "Software developer working on ERP business rules, backend services and reporting. I optimize SQL Server queries and stored procedures, and integrate HTTP APIs and JSON in C++Builder and UniGUI.",
          "Desenvolvedor de software com atuação em regras de negócio, serviços de backend e relatórios de ERP. Otimizo consultas e stored procedures no SQL Server e integro APIs HTTP e JSON em C++Builder e UniGUI.",
        )}
      </p>
      <h3>Aprende.ai · {t("Personal project", "Projeto autoral")}</h3>
      <p>
        {t(
          "I designed the study tools and backend with Next.js, TypeScript, Prisma and PostgreSQL. I moved the summary and exam flows from Flowise to LangChain.js, integrated Qdrant for semantic retrieval and used OpenClaw to coordinate question extraction and review queues.",
          "Projetei as ferramentas de estudo e o backend com Next.js, TypeScript, Prisma e PostgreSQL. Migrei resumos e provas do Flowise para LangChain.js, integrei o Qdrant para busca semântica e usei OpenClaw na orquestração da extração de questões e no encaminhamento para revisão.",
        )}
      </p>
      <h3>{t("Education & languages", "Formação e idiomas")}</h3>
      <p>
        FIAP ·{" "}
        {t(
          "Systems Analysis and Development",
          "Análise e Desenvolvimento de Sistemas",
        )}{" "}
        (2021–2023)
        <br />
        ETEC · {t("Systems Development", "Desenvolvimento de Sistemas")}{" "}
        (2017–2019)
      </p>
      <p>
        {t(
          "Native Portuguese · English C1 (EF SET) · English immersion in Malta, 2025",
          "Português nativo · Inglês C1 (EF SET) · Imersão em inglês em Malta, 2025",
        )}
      </p>
      {contact}
    </>
  );
  return (
    <>
      <header>
        <a href={link("", false)} className="logo">
          Neto<span>.</span>
        </a>
        {tabs}
        <nav>
          <a href={link("resume")}>
            <FileText />
            {labels.resume}
          </a>
          <a href={link("contact")}>
            {labels.contact}
            <ArrowUpRight />
          </a>
          {langs}
        </nav>
      </header>
      <Stock />
      {!list && (
        <button
          type="button"
          className="motionToggle"
          aria-label={motionLabel}
          title={motionLabel}
          data-paused={paused}
          onClick={toggle}
        >
          {paused ? (
            <>
              <Play />
              <span>{motionLabel}</span>
            </>
          ) : (
            <Pause />
          )}
        </button>
      )}
      {displayedRoom && (
        <Interior pt={pt} room={displayedRoom} entering={!!approaching} />
      )}
      {inside ? null : !list ? (
        <main className="city">
          <div className="scene" data-moving={approaching?.hub}>
            <Square pt={pt} night={night} dusk={dusk} />
            <div className="intro">{title}</div>
            {(["smarapd", "aprende"] as const).map((id) => (
              <a
                key={id}
                href={link(id)}
                onClick={paused ? undefined : (e) => enter(e, id)}
                className={"place " + id}
              >
                <span>
                  {labels[id]}
                  <ArrowUpRight />
                </span>
              </a>
            ))}
            <Plaza pt={pt} />
          </div>
        </main>
      ) : (
        <main className="list">
          <div className="headline">{title}</div>
          <p>{facts.resume[lang]}</p>
          <h2>{t("Selected work", "Projetos em destaque")}</h2>
          {cards(["smarapd", "aprende"])}
          <h2>{t("Lab", "Laboratório")} · Aprende.ai</h2>
          {cards(["rag", "openclaw"])}
          <h2>{t("Meet the technologies", "Conheça as tecnologias")}</h2>
          <Team pt={pt} link={link} />
          <h2>{t("Experience", "Experiência")}</h2>
          {resume}
          <a className="floating" href={link("guide")}>
            <MessageCircle />
            {guide}
          </a>
        </main>
      )}
      <dialog
        ref={modal}
        aria-labelledby="heading"
        onCancel={(e) => {
          e.preventDefault();
          location.hash = exit;
        }}
        onClick={(e) => {
          if (e.target === modal.current) location.hash = exit;
        }}
      >
        {showDialog && (
          <article key={page} data-hub={parent || page}>
            <div className="bar">
              {inside ? (
                <a href={exit}>
                  <ArrowLeft />
                  {rooms[inside][lang]}
                </a>
              ) : parent ? (
                <a href={link(parent)}>
                  <ArrowLeft /> {labels[parent]}
                </a>
              ) : (
                <a href={link(page, !list)}>
                  {list ? <Map /> : <Rows3 />}
                  {list ? t("City", "Cidade") : t("Portfolio", "Portfólio")}
                </a>
              )}
              {langs}
              <a aria-label={t("Close", "Fechar")} href={exit}>
                <X />
              </a>
            </div>
            <h2 id="heading" tabIndex={-1}>
              {page === "guide"
                ? guide
                : page === "resume"
                  ? "Altair Voltolini Neto"
                  : isStory(page)
                    ? stories(pt)[page].name
                    : isTech(page)
                      ? crew(pt)[page].name
                      : page
                        ? labels[page]
                        : ""}
            </h2>
            {page === "resume" && (
              <>
                <b>Software Engineer · Backend &amp; Applied AI</b>
                <p>{facts.resume[lang]}</p>
                {resume}
                <button onClick={() => window.print()}>
                  <Printer />
                  {t("Print / Save PDF", "Imprimir / Salvar PDF")}
                </button>
              </>
            )}
            {page === "contact" && (
              <>
                <p>
                  <MapPin /> Ribeirão Preto, SP · {t("Brazil", "Brasil")}
                </p>
                {contact}
              </>
            )}
            {(page === "smarapd" ||
              page === "aprende" ||
              isStory(page) ||
              isTech(page)) && <District pt={pt} page={page} link={link} />}
            {page === "aprende" && (
              <>
                <h3>{t("Engineering lab", "Laboratório de engenharia")}</h3>
                {cards(["rag", "openclaw"])}
                <More pt={pt} link={link} />
              </>
            )}
            {page === "rag" && (
              <>
                <p>{facts.rag[lang]}</p>
                <Lab pt={pt} />
                <h3>
                  {t(
                    "What makes a summary useful?",
                    "O que torna um resumo útil?",
                  )}
                </h3>
                <p>
                  {t(
                    "A short answer could omit the explanation a student needed. I revised the prompt to match depth to the topic and prioritize scientific accuracy. The route can use supplied notes or a transcript alongside retrieved context, then returns Markdown for reading.",
                    "Uma resposta curta podia omitir a explicação de que o aluno precisava. Revisei o prompt para ajustar a profundidade ao assunto e priorizar rigor científico. A rota pode usar anotações ou uma transcrição junto ao contexto recuperado e entrega Markdown para leitura.",
                  )}
                </p>
                <div className="quick">
                  <a href={link("migration")}>Flowise → LangChain.js</a>
                  <a href={link("tutor")}>PubMed</a>
                </div>
                {cards(["openclaw"])}
              </>
            )}
            {page === "openclaw" && (
              <>
                <p>{facts.openclaw[lang]}</p>
                <Lab pt={pt} claw />
                <h3>
                  {t(
                    "When the agent took shortcuts",
                    "Quando o agente tomou atalhos",
                  )}
                </h3>
                <p>
                  {t(
                    "Some batches came back short. Others contained ellipses or paraphrases where the question needed to be copied literally. A plausible sentence could still be a bad extraction. That is why I separated the agent’s classification task from structural checks and kept an audit trail for exceptions.",
                    "Alguns lotes voltavam com menos questões. Outros tinham reticências ou paráfrases onde o enunciado precisava ser literal. Uma frase convincente ainda podia ser uma extração incorreta. Por isso, separei o trabalho de classificação dos agentes das verificações de estrutura e mantive uma trilha de auditoria para as exceções.",
                  )}
                </p>
                {cards(["rag"])}
              </>
            )}
            {page === "guide" && (
              <>
                <div className="guideIntro">
                  <Robot kind="guide" />
                  <p>
                    {t(
                      "Ask about my experience or projects. Answers link to the relevant section.",
                      "Pergunte sobre minha experiência ou projetos. Cada resposta indica a seção de origem.",
                    )}
                  </p>
                </div>
                <div className="quick">
                  {[
                    t(
                      "How did you integrate xlsxio?",
                      "Como integrou a xlsxio?",
                    ),
                    t(
                      "How does RAG work in Aprende.ai?",
                      "Como funciona o RAG no Aprende.ai?",
                    ),
                    t(
                      "Why checkpoints in OpenClaw?",
                      "Por que usar checkpoints no OpenClaw?",
                    ),
                  ].map((q) => (
                    <button key={q} disabled={busy} onClick={() => ask(q)}>
                      {q}
                    </button>
                  ))}
                </div>
                <div aria-live="polite">
                  {messages.map((m, i) => (
                    <div key={i} className={m.question ? "question" : "answer"}>
                      {m.text}
                      {m.source && (
                        <a href={link(m.source)}>
                          {labels[m.source]} <ArrowRight />
                        </a>
                      )}
                    </div>
                  ))}
                  {busy && "…"}
                  <div ref={end} />
                </div>
                <div className="quick">
                  {(["smarapd", "aprende", "contact"] as const).map((id) => (
                    <a key={id} href={link(id)}>
                      {labels[id]}
                    </a>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const f = e.currentTarget;
                    ask(String(new FormData(f).get("q")));
                    f.reset();
                  }}
                >
                  <input
                    maxLength={320}
                    name="q"
                    required
                    aria-label={t("Question", "Pergunta")}
                    placeholder={t("Ask a question…", "Faça uma pergunta…")}
                  />
                  <button disabled={busy} aria-label={t("Send", "Enviar")}>
                    <Send />
                  </button>
                </form>
              </>
            )}
            {page &&
              page !== "guide" &&
              page !== "contact" &&
              page !== "resume" && (
                <a className="ask" href={link("guide")}>
                  <MessageCircle />
                  {guide}
                </a>
              )}
          </article>
        )}
      </dialog>
    </>
  );
}
import { Lab } from "./lab";
