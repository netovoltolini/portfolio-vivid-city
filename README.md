# Altair Voltolini Neto

### Software Engineer · Backend & Applied AI

Um portfólio bilíngue em forma de cidade interativa. Explore uma cidade de papel feita com HTML, SVG e CSS, entre nos edifícios da Smarapd e do Aprende.ai e conheça os projetos por meio de robôs inspirados nas tecnologias usadas em cada trabalho.

**Português** · [English](#english)

> A cidade é a interface do portfólio: cada fachada abre um ambiente, cada estação conta uma história de projeto e cada robô representa uma tecnologia.

## Explore a cidade

- **Praça interativa** com iluminação de dia e de noite, nuvens, pássaros, ipê florido e pétalas animadas.
- **Robôs de tecnologia** que respondem a hover e foco, além de um controle para ativar ou pausar animações.
- **Smarapd** com histórias de ERP, regras de negócio, importação de pedágio, frota, mapas, pneus, SQL Server e integração de sistemas.
- **Aprende.ai** com ambientes para RAG, migração do Flowise para LangChain.js, Qdrant, processamento de questões e orquestração OpenClaw.
- **Vista estruturada**, currículo e conteúdo em português e inglês.
- **Robô-guia com RAG** construído para responder com contexto aprovado.

## Executar localmente

Requisitos: Node.js 22 e npm. Os comandos são executados na pasta `site`.

```bash
cd site
npm ci
npm run dev
```

Abra `http://localhost:3000` em inglês ou `http://localhost:3000/pt` em português.

Para criar e servir o build de produção:

```bash
npm run build
npm start -- -H 127.0.0.1 -p 3210
```

O projeto Next.js é independente dentro de `site`. Use essa pasta como raiz ao configurar uma hospedagem Vercel.

## Tecnologias

Next.js · React · TypeScript · SVG · CSS · RAG · OpenClaw · LangChain.js · Qdrant

## Conteúdo e demonstrações

O portfólio apresenta histórias de trabalho da Smarapd e projetos autorais do Aprende.ai. As estações interativas do laboratório são demonstrações didáticas com registros sintéticos. Não representam uma execução real, revisão humana concluída nem material publicado. As contagens de processamento no fluxo OpenClaw são relatos de processamento, não evidência de revisão ou publicação.

O guia local faz busca entre trechos de exemplo, sem enviar perguntas a um provedor externo. Para uma implantação com geração, configure os provedores e publique apenas as seções aprovadas no índice. Instruções completas de preparação e configuração ficam em [`site/README.md`](site/README.md).

---

<a id="english"></a>
## English

### Software Engineer · Backend & Applied AI

A bilingual portfolio built as an interactive paper city. Explore a diorama made with HTML, SVG and CSS, step inside the Smarapd and Aprende.ai buildings, and discover projects through robots based on the technologies used in each role.

## Explore the city

- **Interactive plaza** with a day-and-night cycle, drifting clouds, birds, a blooming ipê tree and falling petals.
- **Technology robots** with hover and keyboard-focus reactions, plus a control to turn animations on or off.
- **Smarapd** with ERP stories covering business rules, toll-record imports, fleet operations, maps, tires, SQL Server and integrations.
- **Aprende.ai** with spaces for RAG, the Flowise-to-LangChain.js migration, Qdrant, question processing and OpenClaw orchestration.
- **Structured portfolio view**, résumé and content in Portuguese and English.
- **RAG-powered guide** designed to answer from approved context.

## Run locally

Requirements: Node.js 22 and npm. Run these commands from the `site` directory.

```bash
cd site
npm ci
npm run dev
```

Open `http://localhost:3000` for English or `http://localhost:3000/pt` for Portuguese.

To build and serve the production version:

```bash
npm run build
npm start -- -H 127.0.0.1 -p 3210
```

The standalone Next.js project is in `site`. Use that directory as the project root when configuring Vercel.

## Technologies

Next.js · React · TypeScript · SVG · CSS · RAG · OpenClaw · LangChain.js · Qdrant

## Content and demonstrations

The portfolio presents Smarapd work stories and independent Aprende.ai projects. Interactive lab stations are educational demos using synthetic records. They do not claim to show a real execution, completed human review or published material. The OpenClaw processing counts describe reported processing, not evidence of review or publication.

The local guide searches example passages without sending questions to an external provider. For a generative deployment, configure the providers and publish only approved sections in the index. Full setup and deployment notes are in [`site/README.md`](site/README.md).
