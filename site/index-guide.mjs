import { writeFile } from "node:fs/promises";
import env from "@next/env";
import { facts, topics } from "./app/content.ts";
env.loadEnvConfig(process.cwd());
const { CF_ACCOUNT_ID, CF_AI_TOKEN, CF_MODEL, GUIDE_APPROVED } = process.env;
const ids = topics.filter((id) => GUIDE_APPROVED?.split(",").includes(id));
const index = { ids, en: [], pt: [] };
if (CF_ACCOUNT_ID && CF_AI_TOKEN && CF_MODEL && ids.length) {
  for (const lang of ["en", "pt"]) {
    const res = await fetch(
      "https://api.cloudflare.com/client/v4/accounts/" +
        CF_ACCOUNT_ID +
        "/ai/run/@cf/baai/bge-m3",
      {
        method: "POST",
        headers: {
          Authorization: "Bearer " + CF_AI_TOKEN,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: ids.map((id) => facts[id][lang]) }),
        signal: AbortSignal.timeout(20000),
      },
    );
    if (!res.ok) throw Error("Guide indexing failed: " + res.status);
    const vectors = (await res.json()).result.data;
    if (vectors.length !== ids.length) throw Error("Incomplete guide index");
    index[lang] = vectors;
  }
}
await writeFile("app/api/guide/index.json", JSON.stringify(index));
