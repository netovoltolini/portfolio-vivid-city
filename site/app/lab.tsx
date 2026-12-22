import { Operator } from "./operator";
import { useState } from "react";
export function Mapping({ pt }: { pt: boolean }) {
  const [b, change] = useState(false),
    [show, reveal] = useState(false);
  const fields = pt ? ["Placa", "Data", "Valor"] : ["Plate", "Date", "Amount"];
  const cols = b
    ? ["Valor", "Veículo", "Data"]
    : ["Placa", "Data da passagem", "Tarifa"];
  const row = ["ABC1D23", "2025-04-10", "R$ 12,50"];
  return (
    <section>
      <small>
        {pt
          ? "Simulação com dados fictícios"
          : "Simulation with synthetic data"}
      </small>
      <div className="quick">
        {[false, true].map((v) => (
          <button
            key={String(v)}
            aria-pressed={b === v}
            onClick={() => {
              change(v);
              reveal(false);
            }}
          >
            {pt ? "Operadora" : "Operator"} {v ? "B" : "A"}
          </button>
        ))}
      </div>
      {(b ? [2, 0, 1] : [0, 1, 2]).map((id, i) => (
        <div className="row" key={id}>
          <span>{cols[i]}</span>→ <strong>{fields[id]}</strong>
        </div>
      ))}
      <button onClick={() => reveal(!show)} aria-expanded={show}>
        {pt ? "Ver registro" : "Preview record"}
      </button>
      {show && <p>{row.join(" · ")}</p>}
    </section>
  );
}
export function Lab({ pt, claw = false }: { pt: boolean; claw?: boolean }) {
  const t = (a: string, b: string) => (pt ? b : a);
  const [step, set] = useState(0),
    [exception, pick] = useState(false);
  const stages = claw
    ? [
        [
          t("PDF", "PDF"),
          t(
            "Example batch · A question has a stem, alternatives and a separate answer key. The source wording must be preserved.",
            "Lote de exemplo · Uma questão tem enunciado, alternativas e gabarito separado. O texto original precisa ser preservado.",
          ),
        ],
        [
          t("Agents", "Agentes"),
          t(
            "OpenClaw coordinates extraction, normalization and classification. An agent can suggest a topic. Rewriting an exam question during extraction would change the source.",
            "O OpenClaw coordena extração, normalização e classificação. Um agente pode sugerir o assunto. Reescrever uma questão durante a extração alteraria a fonte.",
          ),
        ],
        [
          t("Checks", "Controles"),
          t(
            "Rules check the structure and answer key and flag duplicates. Select a synthetic record.",
            "Regras verificam estrutura e gabarito e sinalizam duplicatas. Selecione um registro sintético.",
          ),
        ],
        [
          t("Audit", "Auditoria"),
          t(
            "A checkpoint every 100 questions marks progress. Audit reports and the review queue help locate exceptions. Reported incidents included truncated text and batches with fewer items than requested.",
            "Um checkpoint a cada 100 questões marca o progresso. Relatórios e a fila de revisão ajudam a localizar exceções. Entre os incidentes relatados estão textos truncados e lotes com menos itens que o solicitado.",
          ),
        ],
      ]
    : [
        [
          t("Material", "Material"),
          t(
            "Example study request · Explain how spaced repetition helps organize a study schedule.",
            "Pedido de estudo fictício · Explique como a repetição espaçada ajuda a organizar os estudos.",
          ),
        ],
        [
          t("Retrieval", "Recuperação"),
          t(
            "Illustrative passage A · Distribute review sessions over time.\nIllustrative passage B · Revisit difficult items sooner.",
            "Trecho ilustrativo A · Distribua as revisões ao longo do tempo.\nTrecho ilustrativo B · Revise antes os itens difíceis.",
          ),
        ],
        [
          t("Summary", "Resumo"),
          t(
            "Illustrative summary · Spread practice across several sessions. Bring difficult items forward in the schedule.",
            "Resumo ilustrativo · Divida a prática em várias sessões. Antecipe a revisão dos itens difíceis.",
          ),
        ],
        [
          "Prompt",
          t(
            "Engineering note · I asked for depth proportional to the topic, with support from retrieved material. A quality comparison would require paired runs.",
            "Nota de engenharia · Pedi profundidade proporcional ao assunto, com apoio do material recuperado. Uma comparação de qualidade exigiria execuções pareadas.",
          ),
        ],
      ];
  return (
    <>
      <section>
        <small>
          {claw
            ? t(
                "Illustrative workflow · synthetic records",
                "Fluxo ilustrativo · registros sintéticos",
              )
            : t(
                "Illustration only · no recorded run",
                "Exemplo ilustrativo · sem execução registrada",
              )}
        </small>
        <div className="quick">
          {stages.map(([name], i) => (
            <button key={name} aria-pressed={step === i} onClick={() => set(i)}>
              {i + 1}. {name}
            </button>
          ))}
        </div>
        <Operator claw={claw} step={step} />
        <p key={step} aria-live="polite">
          {stages[step][1]}
        </p>
        {claw && step === 2 && (
          <>
            <div className="quick">
              {[false, true].map((v) => (
                <button
                  key={String(v)}
                  onClick={() => pick(v)}
                  aria-pressed={exception === v}
                >
                  {v ? "Q-02" : "Q-01"}
                </button>
              ))}
            </div>
            <strong>
              {exception
                ? t(
                    "Missing answer key → Review queue",
                    "Sem gabarito → Fila de revisão",
                  )
                : t(
                    "Unique, complete, key B → Candidate",
                    "Única, completa, gabarito B → Candidata",
                  )}
            </strong>
          </>
        )}
        {claw && step === 3 && <Checkpoint pt={pt} />}
      </section>
      {claw && (
        <>
          <h3>
            {t(
              "Reported processing totals",
              "Totais de processamento relatados",
            )}
          </h3>
          {[10479, 5998, 5343, 655].map((n, i) => (
            <div key={n} className="row">
              <strong>{n.toLocaleString(pt ? "pt-BR" : "en-US")}</strong>
              {
                (pt
                  ? [
                      "Ocorrências processadas",
                      "Questões únicas",
                      "Candidatas com extração e gabarito válidos",
                      "Encaminhadas para revisão",
                    ]
                  : [
                      "Processed occurrences",
                      "Unique questions",
                      "Candidates with valid extraction and key",
                      "Sent for review",
                    ])[i]
              }
            </div>
          ))}
          <p>
            {t(
              "These figures do not establish human approval or publication.",
              "Esses números não comprovam aprovação humana nem publicação.",
            )}
          </p>
        </>
      )}
    </>
  );
}
function Checkpoint({ pt }: { pt: boolean }) {
  const [count, move] = useState(135);
  const saved = Math.floor(count / 100) * 100;
  return (
    <div className="checkpoint">
      <label htmlFor="checkpoint">
        {pt
          ? "Simule uma interrupção no lote"
          : "Simulate a batch interruption"}
      </label>
      <input
        id="checkpoint"
        type="range"
        min="0"
        max="300"
        value={count}
        onChange={(e) => move(Number(e.target.value))}
      />
      <div className="marks">
        {[0, 100, 200, 300].map((n) => (
          <span key={n} data-saved={n <= saved}>
            {n}
          </span>
        ))}
      </div>
      <output aria-live="polite">
        {pt ? "Questões processadas" : "Questions processed"} · <b>{count}</b>
        <br />
        {pt ? "Último marco completo" : "Last complete checkpoint"} ·{" "}
        <b>{saved}</b>
        <br />
        {pt ? "Questões depois do marco" : "Questions since checkpoint"} ·{" "}
        <b>{count - saved}</b>
      </output>
    </div>
  );
}
