/* Acervo editorial versionado. As relações não implicam causalidade. */
(function(root){
'use strict';
const sources={
 andifes:{name:'Andifes / EPSJV-Fiocruz',year:2022,url:'https://www.epsjv.fiocruz.br/node/10499'},
 inep:{name:'Inep — Censo Superior 2023',year:2024,url:'https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/mec-e-inep-divulgam-resultado-do-censo-superior-2023/'},
 law:{name:'Lei 12.711/2012 — texto consolidado',year:2012,url:'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12711.htm'},
 drugs:{name:'Lei 11.343/2006 — Câmara dos Deputados',year:2006,url:'https://www2.camara.leg.br/legin/fed/lei/2006/lei-11343-23-agosto-2006-545399-normaatualizada-pl.html'},
 ipea:{name:'Ipea / MJSP — perfil e produção de provas',year:2023,url:'https://agenciagov.ebc.com.br/noticias/202309/pesquisa-traca-perfil-de-pessoas-processadas-em-acoes-criminais-por-trafico-de-drogas'},
 stf:{name:'STF — Tema 506, informativo 1143',year:2024,url:'https://www.stf.jus.br/arquivo/informativo/documento/informativo1143.htm'},
 defense:{name:'Defensoria Pública de Pernambuco — área criminal',url:'https://www.defensoria.pe.def.br/criminal/'},
 ufpe:{name:'UFPE — PROAES',url:'https://www.ufpe.br/proaes'},
 abolition:{name:'Lei Áurea — Lei 3.353/1888',year:1888,url:'https://www.planalto.gov.br/ccivil_03/leis/lim/lim3353.htm'}
};
const educationSeries=[
{year:2003,value:34,context:'Antes da lei federal, ações afirmativas já começavam a ser adotadas por instituições brasileiras.'},
{year:2014,value:47.6,context:'Dois anos após a aprovação da Lei de Cotas, o perfil dos graduandos federais já registrava mudanças.'},
{year:2018,value:51,context:'Pretos e pardos passaram a representar cerca de metade dos graduandos no universo pesquisado.'}
];
const metrics=[
{id:'edu-2003',value:34,label:'2003',population:'Graduandos das instituições federais pesquisadas pela Andifes; pretos e pardos',source:'andifes'},
{id:'edu-2014',value:47.6,label:'2014',population:'Graduandos das instituições federais pesquisadas pela Andifes; pretos e pardos',source:'andifes'},
{id:'edu-2018',value:51,label:'2018',population:'Graduandos das instituições federais pesquisadas pela Andifes; pretos e pardos',source:'andifes'},
{id:'concl-cota',value:51,label:'Cotistas',population:'Coorte ingressante em 2014 na rede federal, conclusão até 2023',source:'inep'},
{id:'concl-outros',value:41,label:'Não cotistas',population:'Coorte ingressante em 2014 na rede federal, conclusão até 2023',source:'inep'},
{id:'justice-race',value:68.7,label:'Réus não brancos',population:'Processos da Justiça estadual com informação de raça/cor disponível, decisões de 2019',source:'ipea'},
{id:'justice-age',value:73.6,label:'Réus até 30 anos',population:'Processos da Justiça estadual com informação de idade disponível, decisões de 2019',source:'ipea'},
{id:'justice-use',value:30,label:'Alegaram uso pessoal',population:'Réus processados por tráfico na Justiça estadual, pesquisa sobre decisões de 2019',source:'ipea'}
];
const nodes=[
{id:'abolicao',topic:'memoria',kind:'Marco histórico',date:'1888',title:'Liberdade jurídica, direitos em disputa',summary:'A Lei Áurea extinguiu juridicamente a escravidão. Seu texto não instituiu medidas de acesso à terra, moradia ou educação para as pessoas libertas.',note:'O pós-abolição envolve múltiplos processos e resistências; a lei, isoladamente, não explica todos os indicadores atuais.',sources:['abolition'],tags:'escravidão pós-abolição história desigualdade'},
{id:'racionais',topic:'educacao',kind:'Cultura',date:'1997',title:"Racionais MC's: a universidade como direito",summary:'Capítulo 4, Versículo 3, de Sobrevivendo no Inferno, denuncia a exclusão negra do ensino superior.',note:'Obra musical como registro cultural, não série estatística. Nenhuma letra ou áudio é reproduzido.',sources:[],tags:'rap música cultura 2 por cento'},
{id:'cotas',topic:'educacao',kind:'Política pública',date:'2012 / 2023',title:'Lei de Cotas',summary:'A reserva de vagas nas instituições federais foi estabelecida em 2012 e revisada em 2023, após mobilização social e experiências de ações afirmativas.',note:'Consultar texto consolidado e edital da instituição para critérios de ingresso.',sources:['law'],tags:'ações afirmativas universidade acesso'},
{id:'perfil',topic:'educacao',kind:'Indicador',date:'2003–2018',title:'A composição racial das universidades',summary:'Os levantamentos da Andifes permitem acompanhar a participação de estudantes pretos e pardos nas instituições federais pesquisadas.',note:'Valores arredondados. A série não abrange todas as universidades nem isola o efeito causal de uma política.',sources:['andifes'],metrics:['edu-2003','edu-2014','edu-2018'],tags:'gráfico estudantes negros pretos pardos dados'},
{id:'conclusao',topic:'educacao',kind:'Indicador',date:'2014–2023',title:'Permanência e conclusão',summary:'O Inep acompanha a conclusão de estudantes ingressantes em 2014 na rede federal, distinguindo modalidades de ingresso.',note:'Comparação descritiva, não exclusivamente racial nem estimativa causal.',sources:['inep'],metrics:['concl-cota','concl-outros'],tags:'evasão cotistas diploma'},
{id:'permanencia',topic:'educacao',kind:'Direitos',date:'Hoje',title:'Assistência estudantil em Recife',summary:'A PROAES da UFPE reúne informações institucionais sobre assistência e permanência estudantil.',note:'Consultar editais e critérios vigentes; não há garantia de vaga.',sources:['ufpe'],tags:'bolsa moradia alimentação recife ufpe'},
{id:'lei-drogas',topic:'justica',kind:'Legislação',date:'2006',title:'Como se distingue uso de tráfico?',summary:'A Lei 11.343 estabelece critérios para a distinção, incluindo quantidade, natureza da substância e circunstâncias do fato. A autoridade policial realiza o enquadramento inicial; Ministério Público e Judiciário atuam nas etapas seguintes.',note:'O art. 28 §2º atribui a avaliação ao juiz. Não se trata de decisão exclusiva e definitiva da polícia.',sources:['drugs'],tags:'criminalização policial usuário traficante artigo 28 33'},
{id:'perfil-penal',topic:'justica',kind:'Pesquisa',date:'2019 / 2023',title:'Quem responde por tráfico?',summary:'Pesquisa Ipea/MJSP publicada em 2023 analisa processos com decisões em 2019 e identifica características de réus e da produção de provas.',note:'Os indicadores têm denominadores distintos e não demonstram individualmente erro de classificação, culpa ou discriminação. Não representam todos os usuários de drogas.',sources:['ipea'],metrics:['justice-race','justice-age','justice-use'],tags:'racismo seletividade penal encarceramento abordagem dados'},
{id:'stf-506',topic:'justica',kind:'Transformação jurídica',date:'2024',title:'Um novo parâmetro para cannabis',summary:'No Tema 506, o STF afastou a natureza penal do porte de cannabis para consumo pessoal e fixou presunção relativa de uso até 40 g ou seis plantas fêmeas.',note:'A presunção pode ser afastada com fundamentação objetiva; quantidade acima do limite também não determina automaticamente tráfico. A decisão não legaliza o comércio nem se estende automaticamente a outras drogas. Consulte a tese e legislação atuais; conteúdo educativo, não orientação jurídica individual.',sources:['stf','drugs'],tags:'maconha descriminalização 40 gramas julgamento'},
{id:'avaliacao-penal',topic:'justica',kind:'Questão em aberto',date:'Após 2024',title:'Como avaliar a mudança?',summary:'Para investigar resultados, são necessárias séries comparáveis de abordagens, enquadramentos e decisões, com recorte racial, territorial e temporal, incluindo análise de mudanças de registro.',note:'O estudo de 2019 antecede a decisão do STF. Não é evidência de seus efeitos posteriores; a plataforma ainda não dispõe de avaliação pós-decisão.',sources:['ipea','stf'],tags:'impacto política pública avaliação evidências desigualdade'},
{id:'defensoria',topic:'justica',kind:'Direitos',date:'Hoje',title:'Acesso à defesa e orientação jurídica',summary:'A Defensoria Pública de Pernambuco disponibiliza canais de assistência jurídica e atuação criminal.',note:'Consulte os serviços oficiais. O LASTRO não recebe denúncias nem analisa casos individuais.',sources:['defense'],tags:'recife direitos assistência advogado atendimento'}
];
const edges=[
['abolicao','racionais','contexto histórico'],['abolicao','lei-drogas','tema compartilhado: direitos e desigualdade'],
['racionais','cotas','resposta institucional ao problema'],['racionais','perfil','investigar com dados'],
['cotas','perfil','acompanhar indicadores'],['cotas','conclusao','acompanhar resultados'],['perfil','conclusao','acesso e permanência'],['conclusao','permanencia','direitos e encaminhamento'],
['lei-drogas','perfil-penal','aplicação da legislação estudada'],['lei-drogas','stf-506','mudança de interpretação'],['perfil-penal','stf-506','precede a decisão'],['perfil-penal','avaliacao-penal','linha de base histórica'],['stf-506','avaliacao-penal','mudança a avaliar'],['avaliacao-penal','defensoria','acesso à justiça'],['stf-506','defensoria','orientação institucional'],['cotas','avaliacao-penal','tema compartilhado: avaliação de políticas']
];
const routes={
 educacao:['racionais','cotas','perfil','conclusao','permanencia'],
 justica:['lei-drogas','perfil-penal','stf-506','avaliacao-penal','defensoria']
};
const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function search(query,topic='todos'){
 const terms=normalize(query).split(/\s+/).filter(Boolean);
 return nodes.filter(n=>(topic==='todos'||n.topic===topic)&&terms.every(t=>normalize([n.title,n.summary,n.note,n.kind,n.date,n.tags].join(' ')).includes(t)));
}
function neighbors(id){return edges.filter(e=>e[0]===id||e[1]===id).map(e=>({id:e[0]===id?e[1]:e[0],relation:e[2]}));}
const api={version:'2.0.0',sources,educationSeries,metrics,nodes,edges,routes,normalize,search,neighbors};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LastroCatalog=api;
})(typeof globalThis==='undefined'?this:globalThis);
