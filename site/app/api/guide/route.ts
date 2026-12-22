import { facts, topics, type Topic } from "../../content";
const clients = new Map<string, number[]>();
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter((x) => x.length > 2);
const { CF_ACCOUNT_ID, CF_AI_TOKEN, CF_MODEL, GUIDE_APPROVED } = process.env;
const enabled = topics.filter(
  (id) =>
    GUIDE_APPROVED?.split(",").includes(id) ||
    (!process.env.VERCEL && !GUIDE_APPROVED),
);
async function run(model: string, body: object) {
  const res = await fetch(
    "https://api.cloudflare.com/client/v4/accounts/" +
      CF_ACCOUNT_ID +
      "/ai/run/" +
      model,
    {
      method: "POST",
      headers: {
        Authorization: "Bearer " + CF_AI_TOKEN,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(7500),
    },
  );
  if (!res.ok) throw Error();
  return (await res.json()).result;
}
async function embed(text: string[]): Promise<number[][]> {
  return (await run("@cf/baai/bge-m3", { text })).data;
}
import bundled from "./index.json";
const dot = (a: number[], b: number[]) =>
  a.reduce((s, v, i) => s + v * b[i], 0);
const similarity = (a: number[], b: number[]) =>
  dot(a, b) / Math.sqrt(dot(a, a) * dot(b, b));
export async function POST(req: Request) {
  const now = Date.now(),
    ip = req.headers.get("x-vercel-forwarded-for") || "local";
  if (clients.size > 2000)
    for (const [k, v] of clients)
      if (v.at(-1)! < now - 60000) clients.delete(k);
  const times = (clients.get(ip) || []).filter((v) => v > now - 60000);
  if (times.length >= 15 || clients.size > 5000)
    return new Response(null, { status: 429 });
  clients.set(ip, [...times, now]);
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    Number(req.headers.get("content-length")) > 2000
  )
    return new Response(null, { status: 400 });
  const data = await req.json().catch(() => null);
  if (typeof data?.q !== "string" || !data.q.trim() || data.q.length > 320)
    return new Response(null, { status: 400 });
  const q: string = data.q,
    lang = data.lang === "pt" ? "pt" : "en";
  const missing = () =>
    Response.json({
      text:
        lang === "pt"
          ? "Não encontrei evidência para essa pergunta. Consulte os casos ou entre em contato."
          : "I have no supporting evidence for that question. Explore the cases or get in touch.",
    });
  if (
    !enabled.length ||
    /salary|salário|telefone|phone|published|publicad|aprovad|precision|accuracy|precisão|quantos|how many/i.test(
      q,
    )
  )
    return missing();
  const words = new Set(normalize(q));
  let source: Topic | undefined,
    score = 0;
  for (const id of enabled) {
    const hits = normalize(facts[id].keys).filter((w) => words.has(w)).length;
    if (hits > score || (hits && ["openclaw", "rag"].includes(id))) {
      score = hits;
      source = id;
    }
  }
  if (CF_ACCOUNT_ID && CF_AI_TOKEN && CF_MODEL && GUIDE_APPROVED) {
    try {
      const index: number[][] = bundled[lang];
      if (
        index.length !== enabled.length ||
        bundled.ids.join() !== enabled.join()
      )
        throw Error();
      const [query] = await embed([q]);
      const scores = index.map((v) => similarity(v, query));
      const best = Math.max(...scores);
      if (!source && best < 0.53) return missing();
      const id = source ?? enabled[scores.indexOf(best)];
      const result = await run(CF_MODEL, {
        messages: [
          {
            role: "system",
            content:
              "Reply in " +
              lang +
              " only using this source. If unsupported return UNKNOWN. Never include links. Source: " +
              facts[id][lang],
          },
          { role: "user", content: q },
        ],
        max_tokens: 180,
      });
      const answer = result.response?.trim();
      if (!answer || answer.includes("UNKNOWN")) return missing();
      return Response.json({ text: answer, source: id });
    } catch {
      return new Response(null, { status: 503 });
    }
  }
  return source
    ? Response.json({ text: facts[source][lang], source })
    : missing();
}
