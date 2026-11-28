# Arquitetura e UX

## Decisão inicial (ADR-001)
HTML semântico, CSS responsivo e módulos JS nativos, dados editoriais separados. Sem build ou serviços externos na sprint 1; menor risco de falha no hackathon. Migração para framework/banco somente quando catálogo e edição justificarem complexidade.

## Evolução
Entidades: Source(id, url, publisher, year, checkedAt), Claim(id, text, sourceIds, caveat), Event(id, date, claimIds), Metric(id, population, denominator, year, value, sourceId), Initiative(id, publicLocation, consent), Opportunity(id, eligibility, validUntil, sourceId). Relações com tipo explícito (contextualiza, documenta, precede, avalia); relações causais exigem pesquisa apropriada. PostgreSQL e busca semântica são opções futuras. IA nunca cria fontes ou números.

## Direção visual
Identidade editorial contemporânea, fundo creme, tinta escura, verde profundo e laranja queimado como acentos. Tipografia de alto contraste, números grandes, linhas de conexão, cartões de evidência, navegação por capítulos e barra de progresso. Não copiar a identidade do evento nem usar iconografia estereotipada. Interface em português brasileiro, sem imagens genéricas de sofrimento.

## Interação
Jornada em capítulos com navegação direta, anterior/próximo, gráfico com seleção de ano e alternativa textual, fontes em detalhes expansíveis. Links oficiais para ação. Estados de foco, navegação sem mouse, texto escalável. Não usar animação obrigatória nem bloqueio de conteúdo.

## Operação
Servidor estático local; publicar em hospedagem estática posteriormente. Sem segredos, sem coleta de dados. Curadoria humana e revisão de fontes antecedem cada publicação.

## ADR-002 — Acervo navegável sem infraestrutura
`catalog.js` é a fonte de entidades, indicadores e relações versionadas. A interface original de educação reutiliza a série e os links do catálogo. `explorar.html` e `explore.js` expõem busca por termos normalizados e relações de vizinhança bidirecionais (rótulos de associação, não setas causais). Cada nó tem URL por hash; não há dados de usuário ou servidor. `explore.css` mantém o design original com layout adaptativo. A busca não é semântica; IA permanece para S4. Testes Node verificam integridade das referências e comportamento da busca.

## ADR-003 — Narrativas temporais como entrada principal
`historia.html`, `timeline.js`, `timeline.css` e `timeline-data.js` formam a camada narrativa, com marcos editoriais ordenados (slider ordinal, não escala temporal). Gráfico de série usa espaçamento proporcional aos anos e eixo de 0 a 100%. As barras oferecem alternativa textual e seleção. Métricas descritivas e estimativas causais são visualmente separadas. O acervo anterior permanece como exploração livre. A camada narrativa repete alguns dados do catálogo por enquanto; unificar a fonte de dados antes de ampliar temas. Sem dependências remotas.

### Sprint 3
A experiência imersiva mantém timeline-data.js como fonte única; immersive.js materializa os marcos em ordem, sincroniza controle discreto com scroll via requestAnimationFrame, abre diálogos nativos e integra o diretório future-data.js. O modo compacto permanece em historia-lista.html. Não há servidor, conta ou geolocalização.

### ADR-004 — Fio histórico
O módulo thread-model.js define relações editoriais com alvos existentes, matriz fracionária e posições cronológicas. thread.css adiciona a gramática visual. immersive.js sincroniza o palco, os marcos horizontais e a narrativa; sem dependência externa. As ilustrações abstratas não são documentos históricos.

### ADR-005 — Integração incremental do conhecimento
Indicadores quantitativos e fontes são compartilhados a partir de timeline-data.js; catalog.js projeta os marcos com aliases para preservar URLs e mantém os cinco registros históricos usados pelo mapa. mapa-dados.js contém geometria e adapta o catálogo; thread-model.js mantém relações da cronologia. O catálogo ainda mantém textos editoriais legados para os registros antigos, evitando alterações silenciosas de conteúdo. A unificação completa da redação e metadados de fontes é etapa posterior. Não há coleta de localização nem cartografia geográfica.

### Núcleos pernambucanos
O catálogo mantém conteúdo e relações; mapa-dados.js associa cada registro a um único núcleo de até quatro elementos. O enquadramento é local ao núcleo e os links conectam grupos. Os 20 marcos cronológicos e IDs anteriores não mudam.

### Fio orgânico e integração dos núcleos
O fio contínuo liga os dez núcleos por ordem editorial, não por cronologia estrita ou causalidade. As 51 relações históricas do catálogo são preservadas; segmentos adicionais são apenas navegação. O mapa de Educação e Justiça agrega registros relacionados do catálogo, incluindo personalidades. O enquadramento permanece local e o índice fornece navegação por teclado entre núcleos.

### Home orientada ao mapa
A home incorpora a página do mapa em modo embed de mesma origem, reutilizando câmera, constelações, fontes e grafo do PR #22. A seleção é comunicada à home via postMessage com validação de origem, janela e ID. No embed, replaceState evita adicionar entradas ao histórico principal; links externos à experiência saem do iframe. O arraste é opt-in. O mapa independente mantém seu comportamento. A jornada inicial permanece em #journey.
