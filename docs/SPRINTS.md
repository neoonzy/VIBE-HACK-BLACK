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
Código revisado, critérios testados, fontes auditadas, documentação atualizada e PR revisado. Estado inicial: implementação S1 em progresso; validação visual/manual pendente. S2–S5 planejadas, não implementadas.
