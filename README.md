# LASTRO · VibeHack Black

Conhecer de onde viemos. Compreender onde estamos. Construir para onde vamos.

LASTRO conecta memória, cultura negra, dados, políticas públicas e oportunidades. Recife é o território piloto.

## Executar
Sem dependências de npm, chaves ou banco de dados nas sprints 1 e 2.

```bash
git clone https://github.com/neoonzy/VIBE-HACK-BLACK.git
cd VIBE-HACK-BLACK
git checkout main
python3 -m http.server 8000
```

Abra http://localhost:8000. O mapa também está disponível em /mapa.html.

## Primeiro incremento
- Percurso interativo de acesso à universidade: Vozes, Mobilização, Transformação, Resultados e Futuro.
- Gráfico selecionável de perfil estudantil, comparação de conclusão e referências abertas.
- Encaminhamentos oficiais de ingresso e assistência.
- HTML/CSS/JS responsivos; sem coleta de dados pessoais.

## Segundo incremento
- Acervo versionado: 11 nós, 16 relações e 8 indicadores.
- Busca local sem distinção de acentos, filtros e estados vazios.
- Explorador de conexões e percursos guiados, com links diretos por fragmento de URL.
- Segundo percurso: justiça e seletividade penal (Lei de Drogas, Ipea, Tema 506 do STF, avaliação e Defensoria).
- Teste de integridade do catálogo: `node tests/catalog.test.cjs`.

## Evolução da UX — História em transformação
- Entrada principal em `historia.html`, com 13 marcos de educação e 7 de justiça, cronologia selecionável e controle por teclado/deslizamento.
- Gráficos de composição estudantil revelados conforme o marco; comparação de conclusão, hiato de acesso e perfil penal.
- Avaliação de impacto com estudo quase experimental de 2019 e estimativa econométrica de Mello (2022), separadas de associações descritivas.
- Testes de dados: `node tests/timeline.test.cjs`.
- Validação visual e revisão editorial pendentes.

## Documentação
- [Produto e requisitos](docs/PRODUCT.md)
- [Sprints e critérios de aceite](docs/SPRINTS.md)
- [Arquitetura e UX](docs/ARCHITECTURE.md)
- [Fontes e curadoria](docs/SOURCES.md)

## Verificação manual
1. Avance, volte e selecione todos os capítulos; no último, recomece.
2. Em Transformação, selecione 2003, 2014 e 2018; confira valor e contexto.
3. Verifique todos os links e detalhes de fontes.
4. Teste a 320, 390 e 1280 px, Tab/Enter, foco e redução de movimento.
5. Confira console, contraste e leitor de tela.

Status: sprints 1 e 2 implementadas; sintaxe JS verificada, testes de navegador e revisão editorial com público ainda pendentes. Não há IA, mapa, contas, parcerias confirmadas ou oportunidades verificadas em tempo real neste incremento.


Na página Acervo, teste a busca `cotas`, `justica` e um termo inexistente; percorra os cinco marcos de Justiça; selecione cada indicador; abra relações, use voltar/avançar do navegador e confira links diretos. Testes de interface em navegador continuam pendentes.

## Sprint 3 — Rotas de memória
- `historia.html`: narrativa vertical com palco temporal sticky no desktop, anos tipográficos no mobile, controle fixo de marcos, índice e fontes em diálogo.
- `historia-lista.html`: experiência compacta anterior preservada.
- `immersive.js` e `immersive.css`: interface nova, sem bibliotecas adicionais; reutilizam `timeline-data.js`.
- `future-data.js`: diretório inicial de cinco canais institucionais; busca e filtro; sem mapa nem promessa de vaga ativa.
- Validação de dados: `node tests/sprint3.test.cjs` (além dos testes anteriores). Testes de navegador e revisão editorial pendentes.

## O fio da história
Régua navegável, conexões editoriais entre temas, matriz de 100 unidades e série temporal com marco legislativo. Execute `node tests/thread.test.cjs`. O modo compacto e o diretório permanecem disponíveis. Validação visual e curadoria de fotografias pendentes.

## Integração do conhecimento
`timeline-data.js` mantém indicadores e fontes compartilhadas. `catalog.js` projeta os 20 marcos, conserva IDs públicos e contém os cinco registros do mapa da abolição; `mapa-dados.js` define geometria e adapta os registros. Consulte `mapa.html#territorios-quilombolas`. Execute todos os testes com `node --test tests/*.test.cjs`. Validação editorial, revisão das imagens e iPhone físico permanecem pendentes.

## Mapa ampliado
O mapa de memória reúne 33 registros em dez núcleos temáticos. Acesse `mapa.html#lelia-gonzalez`, `mapa.html#solano-trindade` ou `mapa.html#quilombolas-pernambuco`. Os vinte marcos cronológicos originais são preservados; os novos registros também aparecem no acervo. As iniciais identificam personalidades sem retrato documental validado.

### Pernambuco
Quatro núcleos locais: maracatus, cultura viva, memória e territórios. Entrada na home, links diretos (ex.: `mapa.html#dona-santa`, `mapa.html#imprensa-negra-pe`, `mapa.html#conceicao-crioulas`). Cada núcleo possui até quatro registros. Datas de reconhecimento não são datas de origem cultural; relações não demonstram causalidade. Retratos sem licença usam iniciais.

## Página inicial — mapa em primeiro plano
A home incorpora `mapa.html?embed=1` com o mesmo motor de constelações da página completa. O modo incorporado permite seleção, conexões e fontes; arraste e zoom por roda são habilitados explicitamente, para evitar capturar a rolagem. A seleção sincroniza os links de abertura em tela inteira. A jornada original permanece em `#journey`.

## Protagonismo e futuro
`futuro.html` apresenta 14 perfis e canais de ação, com busca sem acentos, categoria, tipo e relações com o catálogo. Exemplo: `futuro.html?marco=maracatu-nacao#buscar`. As fichas do mapa apontam para caminhos relacionados, sem alterar a geometria dos 33 registros. A seleção na home também atualiza os encaminhamentos. Não é um feed de vagas; as condições e prazos devem ser confirmados nas fontes. Sem geolocalização ou cadastro. Teste: `node --test tests/*.test.cjs`. Roteiro de demonstração e validação em `docs/DEMO.md`.
