import {
  FileSpreadsheet,
  Route,
  PanelsTopLeft,
  FileSearch,
  Blocks,
  Waypoints,
  LibraryBig,
  Mic,
  Braces,
  ServerCog,
} from "lucide-react";
export function stories(pt: boolean) {
  const t = (en: string, br: string) => (pt ? br : en);
  return {
    toll: {
      hub: "smarapd",
      icon: FileSpreadsheet,
      name: t("Importing toll records", "Importação de pedágio"),
      stack: "C++Builder · UniGUI · xlsxio",
      hook: t(
        "Two operators can describe the same trip in different columns. How does the ERP know which vehicle crossed the toll plaza?",
        "Duas operadoras podem registrar a mesma passagem em colunas diferentes. Como o ERP identifica qual veículo passou pelo pedágio?",
      ),
      decision: t(
        "I evaluated Excel readers that would work with the existing application and integrated xlsxio through a precompiled DLL. This kept the import inside the fleet module.",
        "Avaliei leitores de Excel compatíveis com a aplicação existente e integrei a xlsxio por uma DLL pré-compilada. Assim, a importação continuou dentro do módulo de Frotas.",
      ),
      detail: t(
        "Reading a cell solves only part of the problem. Before import, a mapping screen associates each operator’s headers with the ERP fields. The plate identifies the fleet vehicle, while the date and amount describe the crossing. Switch operators below to see how the field order changes.",
        "Ler uma célula resolve só parte do problema. Antes da importação, uma tela relaciona os cabeçalhos de cada operadora aos campos do ERP. A placa identifica o veículo da frota, e a data e o valor descrevem a passagem. Troque de operadora abaixo para ver como a ordem muda.",
      ),
      flow: [
        "Excel",
        "xlsxio · DLL",
        t("Field mapping", "Campos"),
        t("Fleet", "Frota"),
      ],
    },
    maps: {
      hub: "smarapd",
      icon: Route,
      name: t("Routes and passengers", "Rotas e passageiros"),
      stack: "Google Maps · HTTP · JSON",
      hook: t(
        "A distance on a map only becomes useful to a dispatcher when it connects to a trip, a vehicle and its passengers.",
        "Para quem planeja o transporte, uma distância no mapa ganha sentido quando está ligada à viagem, ao veículo e aos passageiros.",
      ),
      decision: t(
        "I built Google Maps API integrations inside C++Builder. I assembled HTTP requests, read the JSON responses and connected geographic information to the existing route and passenger workflows.",
        "Desenvolvi integrações com as APIs do Google Maps dentro do C++Builder. Montei requisições HTTP, interpretei as respostas JSON e conectei as informações geográficas aos fluxos de rotas e passageiros.",
      ),
      detail: t(
        "The API describes geography. The ERP knows the people and vehicles involved. My work sat at that boundary, turning an external response into data the transportation module could use.",
        "A API descreve a geografia. O ERP conhece os passageiros e veículos envolvidos. Trabalhei nessa ligação, transformando o retorno de um serviço externo em dados que o módulo de transporte conseguia usar.",
      ),
      flow: [t("Trip", "Viagem"), "HTTP", "Maps · JSON", t("Route", "Rota")],
    },
    tires: {
      hub: "smarapd",
      icon: PanelsTopLeft,
      name: t("Tire movements and RME", "Movimentação de pneus e RME"),
      stack: "UniGUI · JavaScript · HTML · CSS",
      hook: t(
        "Following a tire through a dense table meant repeatedly matching values across columns. I worked on a different way to read that history.",
        "Acompanhar a movimentação de um pneu em uma tabela extensa exigia cruzar colunas a cada linha. Trabalhei em outra maneira de ler esse histórico.",
      ),
      decision: t(
        "I connected ERP records to a card layout for tire movements and RME tracking. A movement became a visual unit so that related information could be read together.",
        "Conectei os registros do ERP a uma interface de cartões para movimentação de pneus e controle de RME. Cada movimentação passou a ocupar um bloco visual com as informações relacionadas.",
      ),
      detail: t(
        "This work spanned the database and the interface. The design question was which pieces of a record someone needs to see together to follow a movement.",
        "Esse trabalho envolveu o banco de dados e a interface. A decisão de design era quais informações do registro precisavam ficar juntas para que a pessoa acompanhasse uma movimentação.",
      ),
      flow: ["ERP", t("Records", "Registros"), "UniGUI", t("Cards", "Cartões")],
    },
    totals: {
      hub: "smarapd",
      icon: FileSearch,
      name: t("The Excel totals mystery", "O erro nos totais do Excel"),
      stack: "SQL Server · Excel",
      hook: t(
        "An exported report showed unexpected totals. A SQL change seemed like a possible fix, but the data passed through several layers before reaching the spreadsheet.",
        "Um relatório exportado apresentava totais inesperados. Uma mudança no SQL parecia uma possibilidade, mas os dados passavam por várias camadas até chegar à planilha.",
      ),
      decision: t(
        "I investigated the queries, data preparation, text replacement and workbook template. The problem was in the structure of the total rows in the template itself.",
        "Investiguei as consultas, a preparação dos dados, a substituição dos textos e o modelo do Excel. Localizei o problema na estrutura das linhas de totalização do próprio modelo.",
      ),
      detail: t(
        "I rebuilt those rows and kept the existing queries and processing intact. Tracing the report all the way to the rendered file let me limit the change to the faulty artifact.",
        "Reconstruí as linhas de totalização e preservei as consultas e o processamento existentes. Acompanhar o relatório até o arquivo final permitiu restringir a correção ao modelo que apresentava a falha.",
      ),
      flow: [
        "SQL",
        t("Data", "Dados"),
        t("Substitution", "Substituição"),
        t("Template", "Modelo"),
      ],
    },
    services: {
      hub: "smarapd",
      icon: Blocks,
      name: t(
        "Digital signatures and TecTrilha",
        "Assinatura digital e TecTrilha",
      ),
      stack: t("ERP · External APIs", "ERP · APIs externas"),
      hook: t(
        "Two examples of my integration work are digital signature APIs and services provided by TecTrilha. Both had to fit existing ERP operations.",
        "Duas frentes do meu trabalho com integrações foram as APIs de assinatura digital e os serviços da TecTrilha. Ambas precisavam se encaixar em operações que já existiam no ERP.",
      ),
      decision: t(
        "I worked on communication with the external systems, processing the returned information and incorporating it into the application’s business flows.",
        "Trabalhei na comunicação com os sistemas externos, no tratamento das informações recebidas e na incorporação dos retornos aos fluxos de negócio da aplicação.",
      ),
      detail: t(
        "The important boundary was the handoff back to the ERP. A service has its own data structures, while the next step in the application depends on existing records and business rules.",
        "O ponto central era a volta ao ERP. Cada serviço tem suas estruturas de dados, enquanto a próxima etapa na aplicação depende dos registros e das regras de negócio que já existem.",
      ),
      flow: [
        "ERP",
        "API",
        t("Response", "Retorno"),
        t("Business rule", "Regra de negócio"),
      ],
    },
    migration: {
      hub: "aprende",
      icon: Waypoints,
      name: t("Moving beyond Flowise", "Migração do Flowise"),
      stack: "Flowise · TypeScript · LangChain.js",
      hook: t(
        "The first version delegated AI workflows to Flowise endpoints. I moved them into the application in stages, starting with summaries and practice exams.",
        "A primeira versão delegava fluxos de IA a endpoints do Flowise. Fiz a migração para o código da aplicação em etapas, começando pelos resumos e pelas provas.",
      ),
      decision: t(
        "In June 2026 I moved both flows to TypeScript with LangChain.js. The application now assembled the prompts and context in code, with a different output contract for each feature.",
        "Em junho de 2026, migrei esses dois fluxos para TypeScript com LangChain.js. A aplicação passou a montar os prompts e o contexto em código, com um contrato de saída específico para cada recurso.",
      ),
      detail: t(
        "Chat and flashcards evolved in July. The version I documented still referenced Flowise for chat titles. The key change was where orchestration lived and how the interface consumed its outputs.",
        "Em julho, evoluíram o chat e os flashcards. A versão que documentei ainda fazia referência ao Flowise para os títulos das conversas. A mudança central foi onde a orquestração acontecia e como a interface consumia as saídas.",
      ),
      flow: [t("Route", "Rota"), "LangChain.js", "Groq", "Markdown / JSON"],
    },
    tutor: {
      hub: "aprende",
      icon: LibraryBig,
      name: t("Tutor and scientific search", "Tutor e busca científica"),
      stack: "Qdrant · PubMed · Groq",
      hook: t(
        "A student can ask a follow-up like “How does that work?” The last sentence alone may be a poor search query.",
        "Um aluno pode continuar a conversa com “Como isso funciona?”. A última frase sozinha pode ser uma consulta ruim para a busca.",
      ),
      decision: t(
        "I built a tutor flow that can reformulate the question using conversation history. In the documented version, vector search retrieves up to five passages for chat, compared with up to eight for summaries and exams.",
        "Criei um fluxo de tutoria que pode reformular a pergunta usando o histórico da conversa. Na versão documentada, a busca vetorial recupera até cinco trechos no chat e até oito em resumos e provas.",
      ),
      detail: t(
        "I also integrated PubMed for scientific search. Looking up article references is a separate path from retrieving study passages in Qdrant. A student can bring their own material into the conversation as well.",
        "Também integrei o PubMed para busca científica. Consultar referências de artigos é um caminho diferente de recuperar trechos de estudo no Qdrant. O aluno também pode trazer o próprio material para a conversa.",
      ),
      flow: [
        t("History", "Histórico"),
        t("Query", "Consulta"),
        "Qdrant",
        t("Answer", "Resposta"),
      ],
    },
    audio: {
      hub: "aprende",
      icon: Mic,
      name: t("From audio to study material", "Do áudio ao material de estudo"),
      stack: "Whisper · Groq · PostgreSQL",
      hook: t(
        "A recording takes time to transcribe. The application needs to remember where the job stands while the student waits.",
        "Uma gravação leva tempo para ser transcrita. A aplicação precisa saber em que etapa o trabalho está enquanto o estudante aguarda.",
      ),
      decision: t(
        "I used asynchronous processing for Portuguese audio with Whisper via Groq. The application stores the transcription state so it can distinguish work in progress from an available transcript.",
        "Usei processamento assíncrono para áudio em português com Whisper via Groq. A aplicação salva o estado da transcrição para distinguir um trabalho em andamento de um texto já disponível.",
      ),
      detail: t(
        "A completed transcript can become source material for another study flow. This changes how the prompt is assembled because a student’s own text can take priority over retrieved passages.",
        "Uma transcrição concluída pode virar material para outro fluxo de estudo. Isso muda a composição do prompt, já que o texto do próprio aluno pode ter prioridade sobre trechos recuperados.",
      ),
      flow: [
        t("Audio", "Áudio"),
        "Whisper",
        t("Transcript", "Transcrição"),
        t("Study", "Estudo"),
      ],
    },
    practice: {
      hub: "aprende",
      icon: Braces,
      name: t("Exams and flashcards", "Provas e flashcards"),
      stack: "TypeScript · JSON · Prisma",
      hook: t(
        "A summary can be read as Markdown. An exam needs choices a student can select and a flashcard needs two sides the interface can reveal.",
        "Um resumo pode ser lido em Markdown. Uma prova precisa de alternativas selecionáveis e um flashcard precisa de dois lados que a interface possa revelar.",
      ),
      decision: t(
        "I designed structured JSON outputs for those interactions. Exam questions carry options and explanations. Flashcards carry a front, a back and a hint. I also investigated truncated outputs and model settings for longer responses.",
        "Estruturei as saídas dessas interações em JSON. As questões trazem alternativas e justificativas. Os flashcards têm frente, verso e dica. Também investiguei respostas truncadas e a configuração do modelo para saídas mais longas.",
      ),
      detail: t(
        "Generated practice exams and student attempts are distinct from the sourced question bank. The latter has its own institution, exam, licensing and review metadata. That distinction is where the OpenClaw project comes in.",
        "Provas geradas e tentativas dos alunos são separadas do banco de questões de fontes externas. Esse banco tem metadados de instituição, exame, licença e revisão. É aí que entra o projeto com OpenClaw.",
      ),
      flow: [t("Topic", "Tema"), "Prompt", "JSON", t("Practice", "Prática")],
    },
    infra: {
      hub: "aprende",
      icon: ServerCog,
      name: t("Application and infrastructure", "Aplicação e infraestrutura"),
      stack: "Next.js · Prisma · PostgreSQL · Coolify",
      hook: t(
        "A student’s saved attempt and a passage retrieved for a prompt have different jobs. I gave them different storage and access paths.",
        "Uma tentativa salva pelo estudante e um trecho recuperado para o prompt têm funções diferentes. Usei caminhos distintos para armazenar e consultar esses dados.",
      ),
      decision: t(
        "I built the app with React and Next.js App Router. Server routes validate sessions and inputs. NextAuth handles authentication, while Prisma connects to PostgreSQL for users, conversations, folders, study materials and attempts.",
        "Construí a aplicação com React e Next.js App Router. As rotas no servidor validam sessão e entrada. O NextAuth cuida da autenticação e o Prisma acessa o PostgreSQL para usuários, conversas, pastas, materiais e tentativas.",
      ),
      detail: t(
        "For semantic retrieval I used Qdrant with OpenAI embeddings. I also deployed the application on a Hostinger VPS managed with Coolify, running Qdrant in a container.",
        "Para busca semântica, usei Qdrant com embeddings da OpenAI. Também implantei a aplicação em uma VPS da Hostinger gerenciada pelo Coolify, com o Qdrant em contêiner.",
      ),
      flow: ["Next.js", "NextAuth", "Prisma", "PostgreSQL"],
    },
  } as const;
}
export type Story = keyof ReturnType<typeof stories>;
export const storyIds = Object.keys(stories(false)) as Story[];
export function isStory(id: string): id is Story {
  return storyIds.includes(id as Story);
}
