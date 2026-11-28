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
