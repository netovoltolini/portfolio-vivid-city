export const facts = {
  resume: {
    keys: "neto experience career background skills stack education degree languages english brazil location based formação experiência trajetória idiomas competências trabalha carreira mora tecnologias",
    en: "I’m a software engineer based in Ribeirão Preto, Brazil. Since 2021 I’ve worked on Smarapd’s fleet and inventory ERP, connecting C++ business rules, SQL Server data and external APIs. One day that means reading toll files from different operators. Another day it means tracing a reporting error across the database, the application and an Excel template.\n\nI brought that habit of following data from input to output to Aprende.ai, my platform for medical students. I built study tools with TypeScript and retrieval-augmented generation, and designed a pipeline that pairs AI agents with explicit checks and a review queue. I’m especially interested in backend roles where I can make data and AI systems easier to inspect and trust.",
    pt: "Sou engenheiro de software em Ribeirão Preto, SP. Desde 2021 trabalho no ERP de frota e estoque da Smarapd, conectando regras de negócio em C++, dados no SQL Server e APIs externas. Em um projeto, o desafio foi ler planilhas de pedágio de diferentes operadoras. Em outro, precisei seguir um erro de relatório do banco de dados até um modelo do Excel.\n\nLevei esse hábito de acompanhar os dados da entrada à saída para o Aprende.ai, minha plataforma para estudantes de medicina. Desenvolvi ferramentas de estudo com TypeScript e RAG e projetei um fluxo que combina agentes de IA, verificações por regras e uma fila de revisão. Quero trabalhar com backend e IA aplicada em projetos nos quais seja possível investigar como cada resultado foi produzido.",
  },
  smarapd: {
    keys: "smarapd erp fleet frota frotas toll tolls pedágio pedágios import importação xlsxio excel spreadsheet spreadsheets planilhas dll builder unigui operadora colunas",
    en: "At Smarapd I integrated xlsxio through a precompiled DLL so the C++Builder and UniGUI ERP could read toll spreadsheets. Before import, a mapping screen connects each operator’s columns to the plate, date and amount fields used to match a crossing to a fleet vehicle.",
    pt: "Na Smarapd, integrei a xlsxio via DLL pré-compilada para o ERP em C++Builder e UniGUI ler planilhas de pedágio. Antes da importação, uma tela relaciona as colunas de cada operadora aos campos de placa, data e valor usados para associar a passagem ao veículo da frota.",
  },
  aprende: {
    keys: "aprende aprende.ai flowise migration migração arquitetura architecture typescript prisma postgres postgresql tutor langchain groq",
    en: "I built Aprende.ai with Next.js, TypeScript, PostgreSQL and Prisma. I moved summary and exam generation from Flowise endpoints into TypeScript with LangChain.js. Chat and flashcards evolved separately. The migration happened in stages.",
    pt: "Desenvolvi o Aprende.ai com Next.js, TypeScript, PostgreSQL e Prisma. Migrei a geração de resumos e provas de endpoints do Flowise para TypeScript com LangChain.js. Chat e flashcards evoluíram separadamente. A migração ocorreu em etapas.",
  },
  rag: {
    keys: "rag resumo resumos summaries summary embedding embeddings retrieval vetorial qdrant prompt recuperação vector",
    en: "For summaries in Aprende.ai, an OpenAI embedding represents the query. Qdrant returns up to eight passages in the documented flow. LangChain.js combines that context with the prompt for generation via Groq. I revised the instructions to prioritize scientific rigor and useful explanations.",
    pt: "Nos resumos do Aprende.ai, um embedding da OpenAI representa a consulta. O Qdrant retorna até oito trechos no fluxo documentado. O LangChain.js combina esse contexto com o prompt para geração via Groq. Revisei as instruções para priorizar rigor científico e explicações úteis.",
  },
  openclaw: {
    keys: "openclaw agents agent agentes checkpoints checkpoint validation quality pipeline questions questões revisão review deduplication auditoria audit lotes",
    en: "I orchestrated question extraction and classification with OpenClaw. I combined agent interpretation with deterministic checks for structure, answer keys and duplicates. I used checkpoints every 100 questions, audit reports and a review queue for exceptions.",
    pt: "Orquestrei a extração e a classificação de questões com OpenClaw. Combinei a interpretação dos agentes com verificações determinísticas de estrutura, gabarito e duplicatas. Usei checkpoints a cada 100 questões, relatórios de auditoria e uma fila de revisão para exceções.",
  },
  contact: {
    keys: "contact contato email reach linkedin github hire contratar",
    en: "Reach me at neto_voltolini@hotmail.com or on LinkedIn.",
    pt: "Fale comigo pelo e-mail neto_voltolini@hotmail.com ou pelo LinkedIn.",
  },
};
export type Topic = keyof typeof facts;
export const topics = Object.keys(facts) as Topic[];
export const names = {
  en: {
    smarapd: "Smarapd",
    aprende: "Aprende.ai",
    rag: "RAG summaries",
    openclaw: "OpenClaw",
    contact: "Contact",
    resume: "Résumé",
  },
  pt: {
    smarapd: "Smarapd",
    aprende: "Aprende.ai",
    rag: "Resumos com RAG",
    openclaw: "OpenClaw",
    contact: "Contato",
    resume: "Currículo",
  },
};
