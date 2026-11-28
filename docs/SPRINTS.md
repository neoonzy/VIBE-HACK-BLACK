# Desenvolvimento incremental

Sprints curtas, orientadas a entregas demonstráveis. A duração depende da equipe; não há estimativas impostas. Revisar critérios em cada encerramento e manter main estável via PR.

| Sprint | Objetivo | Incremento demonstrável |
| --- | --- | --- |
| 1 | Fundação e Conquistas | Jornada educação completa, linha do tempo, gráficos e links para direitos. |
| 2 | Memória e Consciência | Acervo estruturado, busca local, relações navegáveis, segundo percurso (justiça e seletividade penal), referências revisadas. |
| 3 | Protagonismo e Futuro | Diretório de iniciativas de Recife, filtros, perfis culturais e oportunidades verificadas; mapa apenas com consentimento. |
| 4 | Conhecimento assistido | RAG com fontes versionadas, citações por afirmação, recusa por falta de evidência, testes de alucinação e segurança. |
| 5 | Validação e publicação | Testes com usuários, acessibilidade, refinamento visual, desempenho e deploy. |

## Sprint 1 — histórias
- S1.1 Documentar problema, públicos, pilares, hipóteses e critérios de impacto.
- S1.2 Criar interface responsiva com navegação progressiva por marcos e dados.
- S1.3 Visualizar dados comparáveis (Andifes/Fiocruz) e conclusão (Inep), com recortes explícitos.
- S1.4 Oferecer fonte original, explicação dos limites e encaminhamento a direitos.
- S1.5 Testar teclado, dispositivos móveis, links e ausência de erros JS.

## Critérios de aceitação
- Uma pessoa consegue começar, avançar e voltar em todos os marcos, inclusive por teclado.
- A seleção do ano altera a leitura do indicador; nenhum gráfico usa o percentual da música como ponto estatístico.
- Comparação de conclusão explicita coorte e não atribui causalidade sem estudo apropriado.
- Fontes acessíveis sem cadastro; links de oportunidades oficiais não anunciam vaga aberta sem confirmação.
- Layout sem rolagem horizontal a 320 px; foco visível; conteúdo legível sem animações.
- Cada sprint deve entregar um incremento utilizável, sem regressão da jornada anterior.

## Definition of done
Código revisado, critérios testados, fontes auditadas, documentação atualizada e PR revisado. S1 e S2 integradas à main; refinamento temporal no PR #8. S3 parcialmente integrada à main via PRs #14 e #17; S4 adiada para após o hackathon; S5 parcialmente executada. Validação de navegador e revisão editorial pendentes.

## Sprint 2 — critérios de aceitação
- Busca ignora caixa e acentos, combina termos e filtros; estado vazio claro.
- Cada relação aponta para nó existente e tem descrição não causal.
- Percurso Justiça contém cinco marcos: lei, pesquisa, decisão, avaliação e acesso à defesa.
- Indicadores do Ipea apresentam recortes e não são usados como avaliação pós-2024.
- Links diretos por fragmento, histórico de navegação e foco no título ao selecionar.
- Catálogo validado por testes automatizados; regressão visual e revisão editorial pendentes.

## Sprint 2 — refinamento da experiência
- [x] Promover a linha do tempo a entrada principal.
- [x] Navegação por tema, marcos, slider, anterior/próximo e URLs compartilháveis.
- [x] Revelar dados conforme o marco e apresentar indicadores com seus denominadores.
- [x] Distinguir mudança observada, avaliação de impacto e ausência de evidência.
- [ ] Validar interação, reflow, teclado, contraste e revisão editorial em navegador.

## Sprint 3 — Protagonismo e Futuro / Rotas de memória

Meta: converter a cronologia selecionável da Sprint 2 em um percurso editorial contínuo, ligando memória, dados, políticas e ação local. Base: PR #8, preservando os 20 marcos e fontes. Sem dependências externas.

| História | Entrega | Estado |
| --- | --- | --- |
| S3.1 | Scrollytelling nativo com palco temporal responsivo e mudança de atmosfera | Implementado |
| S3.2 | Controle persistente, índice, seleção de percurso e links profundos | Implementado |
| S3.3 | Comparação de até dois valores, notas metodológicas e lacunas explícitas | Implementado |
| S3.4 | Painel de fontes e modo compacto alternativo | Implementado |
| S3.5 | Diretório de Recife, perfis culturais, filtros e canais oficiais | Incremento inicial implementado |
| S3.6 | Curadoria comunitária, oportunidades específicas com validade e mapa opcional | Pendente |
| S3.7 | Teste em iPhone/Android/desktop, leitor de tela, foco, contraste e revisão editorial | Pendente |

Aceite: 20 marcos em ordem; scroll atualiza ano; slider e índice levam ao marco; sem números interpolados; comparações não combinam denominadores distintos; fontes podem ser consultadas sem perder posição; busca sem acentos; nenhuma vaga anunciada sem confirmação; nenhuma coleta de localização. O mapa fica fora deste incremento até haver curadoria geográfica e consentimento.

## Refinamento da Sprint 3 — O fio da história
- Linha contínua de cenas com gramática gráfica por fase (ilustração abstrata, não diagrama causal).
- Régua horizontal de marcos, slider e controles sincronizados com a rolagem; ordem editorial, não escala cronológica.
- Matriz de 100 unidades com preenchimento fracionário exato; gráfico temporal com eixo em anos e marco de 2012; nenhuma observação fabricada.
- Conexões editoriais explícitas, inclusive entre percursos, em diálogo contextual com navegação direta.
- Preservados modo compacto, fontes, acervo e diretório. Figma inacessível e fotografia documental não incluída sem curadoria de direitos. Validação de navegador, leitores de tela e revisão visual ainda necessárias.

### Integração — issue #11
Cinco registros do mapa no catálogo, acesso bidirecional, indicadores compartilhados e projeções para os 20 marcos. O registro quilombola usa a segunda apuração do Censo 2022. Aceite técnico: integridade, busca e links diretos. Ainda é necessário revisar conteúdo e créditos com a curadoria (#12), validar no iPhone (#10/#6) e testar a publicação.

### Ampliação do mapa de memória
21 registros em seis núcleos temáticos; 8 novas personalidades, 7 marcos históricos e um recorte estadual do Censo 2022. Seleção por núcleos, conexões editoriais, referências e comparação Pernambuco/Brasil. Curadoria de retratos e validação visual permanecem pendentes.

### Ampliação pernambucana
12 novos registros, incluindo 5 personalidades e 7 marcos/instituições/organizações. 4 núcleos regionais e fontes revisadas para os novos conteúdos; 33 registros em 10 núcleos no total. Revisão comunitária e retratos permanecem pendentes.

### Refinamento da entrada — mapa em primeiro plano
Home incorpora o mapa de constelações atualizado da main (PR #22), com seleção sincronizada, controles e fontes compartilhados. Percursos guiados, oportunidades e leitura anterior preservados. Testes de lógica e integração estática; validação visual e gestos reais em navegador pendentes.

### Incremento Protagonismo e Futuro
Diretório dedicado com 14 perfis e canais, seis categorias, filtros por tipo, busca e relações explícitas com o catálogo. A home, o mapa e a linha do tempo encaminham à ação; links diretos por ID. Não anuncia vagas ativas; nenhuma localização sensível. S3.5 ampliada; S3.6 continua parcial (validades e oportunidades específicas exigem monitoramento editorial, cartografia e consentimento ainda pendentes). Retratos documentais de José do Patrocínio e Luiz Gama referenciados em suas fichas; arquivos locais e revisão visual ainda pendentes. S3.7/S5: executar testes no navegador e com usuários antes de publicar.
