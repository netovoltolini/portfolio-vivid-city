# Altair Voltolini Neto

O projeto independente está nesta pasta. Use Node 22.23 ou compatível e npm ci. Para desenvolvimento, use npm run dev. Para testar o build, rode npm run build e npm start -- -H 127.0.0.1 -p 3210. Em outro terminal, execute npm test com Chrome instalado. Os testes usam o guia local e fazem 12 perguntas. Aguarde um minuto entre rodadas no mesmo processo por causa do limite de requisições.

A página inicial abre em inglês. /pt abre em português. Os fragmentos #city/smarapd, #portfolio/aprende, #city/openclaw, #city/rag e #city/guide permitem compartilhar os destinos.

## Conteúdo e lançamento

- app/content.ts contém os trechos bilíngues candidatos ao guia. A prévia local sem variáveis faz busca por palavras e exibe o trecho escolhido. Não envia informações para provedores. A janela do chat mantém mensagens apenas em memória.
- app/portfolio.tsx contém as vistas, os casos, os contatos e a versão de impressão do currículo. app/lab.tsx contém as interações de demonstração.
- A cidade usa ilustrações responsivas com controles HTML. Os operadores são SVG. As artes foram criadas com a ferramenta integrada de geração de imagens. Os prompts ficam em prompt-cidade.txt e prompt-mobile.txt na pasta superior.
- Antes de publicar, revisar os casos e o currículo. Substituir a amostra didática do resumo por material, trechos e saída autorizados da mesma execução. Conferir relatório, checkpoint e fila de revisão do OpenClaw. Os totais são relatos do processamento e não comprovam revisão médica ou publicação.

## Projeto Vercel separado

Usar somente esta pasta como raiz do projeto Next.js e npm run build como comando de build. Não enviar a pasta superior. Confirmar plano, domínio e cotas da conta. O texto exibido no site é independente da seleção para o guia. Revisar ambos antes do deploy.

Configurar GUIDE_APPROVED apenas com identificadores de seções aprovadas separados por vírgulas, sem espaços. Os identificadores possíveis são resume, smarapd, aprende, rag, openclaw e contact. Em Vercel com a variável de sistema VERCEL ativa, a ausência da lista bloqueia a busca. Revalidar a lista após alterações dos textos.

Para geração, configurar CF_ACCOUNT_ID, CF_AI_TOKEN e CF_MODEL no ambiente do servidor e do build. Nunca incluir segredos no repositório. Selecionar o modelo de geração após validar a conta gratuita. O prebuild gera o índice BGE-M3 dos trechos permitidos. Refazer o build ao mudar a lista. A rota consulta o índice e responde com o identificador da seção. Testar o provedor real, a qualidade das citações nos dois idiomas, esgotamento da cota e indisponibilidade. O limite em memória vale por instância. Configurar e validar também o controle de tráfego na Vercel antes de abrir o endpoint ao público.

O blog fica para a primeira atualização.

## Cidade e histórias

As duas versões do cenário de papel estão em public/plaza.png e public/plaza-phone.png. A ferramenta integrada de geração de imagens preparou as duas bases a partir das ilustrações originais com o prompt salvo em ../prompt-plaza.txt. Os personagens e acessórios são vetores programados em app/crew.tsx. As interações e o modo de movimento reduzido ficam em app/city.css.

Os seis robôs abrem perfis técnicos em #city/cpp, #city/sql, #city/chain, #city/vector, #city/claw e #city/ts. O catálogo de dez histórias fica em app/stories.ts e a navegação em app/district.tsx. As páginas dos robôs e histórias são separadas do índice do guia. Uma alteração nas histórias não as aprova automaticamente para o guia.

Execute npm test com o servidor local iniciado para verificar as rotas, as animações e o simulador didático de checkpoints. Depois, node check.mjs registra as prévias adicionais em ../previas.
