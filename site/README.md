# Altair Voltolini Neto

O projeto independente está nesta pasta. Use Node 22.23 ou compatível e npm ci. Para desenvolvimento, use npm run dev. Para testar o build, rode npm run build e npm start -- -H 127.0.0.1 -p 3210. Em outro terminal, execute npm test com Chrome instalado. Os testes usam o guia local e fazem 12 perguntas. Aguarde um minuto entre rodadas no mesmo processo por causa do limite de requisições.

A página inicial abre em inglês. /pt abre em português. Os fragmentos #city/smarapd, #portfolio/aprende, #city/openclaw, #city/rag e #city/guide permitem compartilhar os destinos.

## Conteúdo e lançamento

- app/content.ts contém os trechos bilíngues candidatos ao guia. A prévia local sem variáveis faz busca por palavras e exibe o trecho escolhido. Não envia informações para provedores. A janela do chat mantém mensagens apenas em memória.
- app/portfolio.tsx contém as vistas, os casos, os contatos e a versão de impressão do currículo. app/lab.tsx contém as interações de demonstração.
- A cidade e os ambientes usam elementos HTML e SVG inline. A textura vem de um filtro de ruído e de padrões vetoriais definidos no próprio documento.
- Antes de publicar, revisar os casos e o currículo. Substituir a amostra didática do resumo por material, trechos e saída autorizados da mesma execução. Conferir relatório, checkpoint e fila de revisão do OpenClaw. Os totais são relatos do processamento e não comprovam revisão médica ou publicação.

## Projeto Vercel separado

Usar somente esta pasta como raiz do projeto Next.js e npm run build como comando de build. Não enviar a pasta superior. Confirmar plano, domínio e cotas da conta. O texto exibido no site é independente da seleção para o guia. Revisar ambos antes do deploy.

Configurar GUIDE_APPROVED apenas com identificadores de seções aprovadas separados por vírgulas, sem espaços. Os identificadores possíveis são resume, smarapd, aprende, rag, openclaw e contact. Em Vercel com a variável de sistema VERCEL ativa, a ausência da lista bloqueia a busca. Revalidar a lista após alterações dos textos.

Para geração, configurar CF_ACCOUNT_ID, CF_AI_TOKEN e CF_MODEL no ambiente do servidor e do build. Nunca incluir segredos no repositório. Selecionar o modelo de geração após validar a conta gratuita. O prebuild gera o índice BGE-M3 dos trechos permitidos. Refazer o build ao mudar a lista. A rota consulta o índice e responde com o identificador da seção. Testar o provedor real, a qualidade das citações nos dois idiomas, esgotamento da cota e indisponibilidade. O limite em memória vale por instância. Configurar e validar também o controle de tráfego na Vercel antes de abrir o endpoint ao público.

O blog fica para a primeira atualização.

## Cidade e histórias

A praça é construída em app/square.tsx. As formas de papel compartilhadas estão em app/paper.tsx, os robôs em app/crew.tsx e os interiores em app/rooms.tsx. O sol alterna dia e noite, as nuvens flutuam e o ipê solta pétalas. Ao clicar na fachada, a câmera atravessa a porta. Cada robô trabalha junto ao equipamento de seu projeto. Use o botão de pausa para interromper os movimentos contínuos e entrar sem zoom. Na primeira visita, o site respeita a preferência de movimento reduzido do sistema. O botão Ativar animações permite escolher o movimento completo mesmo nesse caso. A escolha fica salva neste navegador para os dois idiomas. Esc fecha primeiro o caso e depois volta à praça.

| Ambiente | Link | Objetos |
| --- | --- | --- |
| Garagem | #city/smarapd/garage | Caminhão, mapa, pneus |
| Operações | #city/smarapd/office | Planilha e assinatura |
| Laboratório | #city/aprende/lab | Arquivo de resumos e esteira OpenClaw |
| Sala de estudos | #city/aprende/study | Tutor, microfone e provas |
| Servidores | #city/aprende/systems | Fluxos e infraestrutura |

O histórico é local. A tag praca-original marca o commit 89ed0a4, anterior à reconstrução. Para comparar sem tocar na versão atual, execute na raiz do repositório `git worktree add --detach ../portfolio-original praca-original` e inicie a cópia em outra porta a partir de site. A branch cidade-interativa contém a nova versão. Para voltar ao ponto imediatamente anterior às animações contínuas e à câmera pelas portas, use a tag cidade-antes-do-movimento (a673fd2) como referência em um novo worktree.

Os seis robôs abrem perfis técnicos em #city/cpp, #city/sql, #city/chain, #city/vector, #city/claw e #city/ts. O catálogo de dez histórias fica em app/stories.ts e a navegação em app/district.tsx. As páginas dos robôs e histórias são separadas do índice do guia. Uma alteração nas histórias não as aprova automaticamente para o guia.

Execute npm test com o servidor local iniciado para verificar as rotas, as animações e o simulador didático de checkpoints. Depois, node check.mjs registra as prévias adicionais em ../previas.
