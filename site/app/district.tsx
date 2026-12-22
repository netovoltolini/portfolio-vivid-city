import { ArrowRight, ChevronRight } from "lucide-react";
import { stories, storyIds, isStory, type Story } from "./stories";
import { crew, team, isTech, Robot, type Tech } from "./crew";
import { names, type Topic } from "./content";
import { Mapping } from "./lab";
export type Destination = Story | Tech | Topic | "guide" | "";
type Props = { pt: boolean; link: (s: Destination) => string };
export function Team({ pt, link }: Props) {
  const data = crew(pt);
  return (
    <div className="directory">
      {team.map((id) => (
        <a key={id} href={link(id)}>
          <Robot kind={id} />
          {data[id].name}
        </a>
      ))}
    </div>
  );
}
export function District({ pt, link, page }: { page: Destination } & Props) {
  const t = (a: string, b: string) => (pt ? b : a);
  const data = stories(pt),
    bots = crew(pt),
    labels = names[pt ? "pt" : "en"];
  const hub = isStory(page)
    ? data[page].hub
    : isTech(page)
      ? bots[page].hub
      : page;
  const erp = hub === "smarapd";
  const branches = storyIds.filter((id) => data[id].hub === hub);
  function paths(ids: readonly (Story | "rag" | "openclaw")[]) {
    return (
      <div className="paths">
        {ids.map((id) => {
          if (!isStory(id))
            return (
              <a key={id} href={link(id)}>
                <ArrowRight />
                <strong>{labels[id]}</strong>
                <ChevronRight />
              </a>
            );
          const { name, stack, icon: Icon } = data[id];
          return (
            <a key={id} href={link(id)}>
              <Icon />
              <div>
                <strong>{name}</strong>
                <small>{stack}</small>
              </div>
              <ChevronRight />
            </a>
          );
        })}
      </div>
    );
  }
  if (isTech(page)) {
    const bot = bots[page];
    return (
      <>
        <div className="portrait">
          <Robot kind={page} />
          <div>
            <small>{labels[bot.hub]}</small>
            <h3>{bot.tag}</h3>
          </div>
        </div>
        <p>{bot.story}</p>
        <h3>{t("Where I used it", "Onde usei essa tecnologia")}</h3>
        {paths(bot.links)}
        <div className="quick">
          {team
            .filter((x) => x !== page)
            .map((k) => (
              <a key={k} href={link(k)}>
                {bots[k].name}
              </a>
            ))}
        </div>
      </>
    );
  }
  if (isStory(page)) {
    const item = data[page],
      next = branches[(branches.indexOf(page) + 1) % branches.length];
    return (
      <>
        <div className="kicker">{item.stack}</div>
        <p className="hook">{item.hook}</p>
        <div className="flow">
          {item.flow.map((s, i) => (
            <div key={s}>
              {i !== 0 && <ArrowRight />}
              <b>{s}</b>
            </div>
          ))}
        </div>
        <h3>{t("My contribution", "Minha contribuição")}</h3>
        <p>{item.decision}</p>
        <p>{item.detail}</p>
        {page === "toll" && <Mapping pt={pt} />}
        <div className="related">
          {team
            .filter((id) => bots[id].links.some((x) => x === page))
            .map((id) => (
              <a href={link(id)} key={id}>
                <Robot kind={id} />
                {bots[id].name}
              </a>
            ))}
        </div>
        <h3>{t("Continue exploring", "Continue explorando")}</h3>
        {paths(
          page === "practice"
            ? [next, "openclaw"]
            : page === "tutor"
              ? [next, "rag"]
              : [next],
        )}
      </>
    );
  }
  return (
    <>
      <div className="kicker">
        {erp
          ? t(
              "Software developer · 2021 – present",
              "Desenvolvedor de software · 2021 – hoje",
            )
          : t(
              "Personal project · Medical education",
              "Projeto autoral · Educação médica",
            )}
      </div>
      <p>
        {erp
          ? t(
              "I develop fleet and inventory modules at Smarapd. Five stories show how I work across the ERP, from the native library that reads toll records to the Excel file a user opens at the end of the day.",
              "Desenvolvo módulos de frota e estoque na Smarapd. Estas cinco histórias percorrem o ERP, da biblioteca nativa que lê as passagens de pedágio ao arquivo Excel que o usuário abre no fim do dia.",
            )
          : t(
              "I built Aprende.ai to help medical students turn notes, recordings and questions into study sessions. The lab explores two engineering problems behind that experience.",
              "Criei o Aprende.ai para ajudar estudantes de medicina a transformar anotações, gravações e questões em sessões de estudo. O laboratório explora dois problemas de engenharia por trás dessa experiência.",
            )}
      </p>
      {erp && (
        <>
          <h3>
            {t("Inside the fleet module", "Por dentro do módulo de Frotas")}
          </h3>
          {paths(branches)}
        </>
      )}
    </>
  );
}
export function More({ pt, link }: Props) {
  const data = stories(pt);
  return (
    <>
      <h3>
        {pt
          ? "Da interface à infraestrutura"
          : "From interface to infrastructure"}
      </h3>
      <div className="paths">
        {storyIds
          .filter((id) => data[id].hub === "aprende")
          .map((id) => {
            const item = data[id];
            return (
              <a key={id} href={link(id)}>
                <item.icon />
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.stack}</small>
                </div>
                <ChevronRight />
              </a>
            );
          })}
      </div>
    </>
  );
}
