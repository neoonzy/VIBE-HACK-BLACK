/* Acervo editorial versionado. As relações não implicam causalidade. */
(function(root){
'use strict';
const D=typeof module!=='undefined'&&module.exports?require('./timeline-data.js'):root.LastroTimeline;
const T=typeof module!=='undefined'&&module.exports?require('./thread-model.js'):root.LastroThread;
const sources={...D.sources,law:D.sources.cotas,drugs:D.sources.law,ipea:D.sources.ipeaNews,ufpe:D.sources.proaes,abolition:D.sources.ab};
const contexts=[
'Antes da lei federal, ações afirmativas já começavam a ser adotadas por instituições brasileiras.',
'Dois anos após a aprovação da Lei de Cotas, o perfil dos graduandos federais já registrava mudanças.',
'Pretos e pardos passaram a representar cerca de metade dos graduandos no universo pesquisado.'
];
const educationSeries=D.charts.composition.rows.map((r,i)=>({year:r.year,value:r.value,context:contexts[i]}));
const metrics=[
{id:'edu-2003',value:D.charts.composition.rows[0].value,label:'2003',population:'Graduandos das instituições federais pesquisadas pela Andifes; pretos e pardos',source:'andifes'},
{id:'edu-2014',value:D.charts.composition.rows[1].value,label:'2014',population:'Graduandos das instituições federais pesquisadas pela Andifes; pretos e pardos',source:'andifes'},
{id:'edu-2018',value:D.charts.composition.rows[2].value,label:'2018',population:'Graduandos das instituições federais pesquisadas pela Andifes; pretos e pardos',source:'andifes'},
{id:'concl-cota',value:D.charts.completion.rows[0].value,label:'Cotistas',population:'Coorte ingressante em 2014 na rede federal, conclusão até 2023',source:'inep'},
{id:'concl-outros',value:D.charts.completion.rows[1].value,label:'Não cotistas',population:'Coorte ingressante em 2014 na rede federal, conclusão até 2023',source:'inep'},
{id:'justice-race',value:D.charts.justice.rows[0].value,label:'Réus não brancos',population:'Processos da Justiça estadual com informação de raça/cor disponível, decisões de 2019',source:'ipea'},
{id:'justice-age',value:D.charts.justice.rows[1].value,label:'Réus até 30 anos',population:'Processos da Justiça estadual com informação de idade disponível, decisões de 2019',source:'ipea'},
{id:'justice-use',value:D.charts.justice.rows[2].value,label:'Alegaram uso pessoal',population:'Réus processados por tráfico na Justiça estadual, pesquisa sobre decisões de 2019',source:'ipea'},
{id:'quilombo-dentro',value:D.charts.quilombolas.rows[0].value,label:'Dentro de territórios delimitados',population:D.charts.quilombolas.note,source:'quilombolas'},
{id:'quilombo-fora',value:D.charts.quilombolas.rows[1].value,label:'Fora de territórios delimitados',population:D.charts.quilombolas.note,source:'quilombolas'},
{id:'gap-brancos',value:D.charts.gap.rows[0].value,label:'Brancos',population:D.charts.gap.title,source:'ibge'},
{id:'gap-pretos-pardos',value:D.charts.gap.rows[1].value,label:'Pretos e pardos',population:D.charts.gap.title,source:'ibge'}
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

// Canonical editorial map records. Camera geometry is a presentation concern.
const historicalMap=[
{id:'escravidao-resistencia',title:'Escravidão e resistência',date:'Antes de 1888',kind:'Marco histórico',art:'resistencia',summary:'Nos quilombos, comunidades negras defenderam a liberdade e construíram modos de viver em comum.',note:'Palmares, na Serra da Barriga, é um dos territórios em que essa resistência ganhou forma.',sources:['palmares'],tags:'quilombo palmares resistência'},
{id:'abolicao',title:'Abolição',date:'13 de maio de 1888',kind:'Marco histórico',art:'imprensa',summary:'Fugas, quilombos e campanhas abolicionistas pressionaram pelo fim da escravidão. A Lei Áurea formalizou essa conquista.',note:D.routes.educacao.find(s=>s.id==='liberdade').body,sources:['abolition'],tags:'liberdade pós-abolição'},
{id:'pos-abolicao',title:'Pós-abolição',date:'Depois de 1888',kind:'Marco histórico',art:'organizacao',summary:'A Frente Negra Brasileira fez da educação uma frente de luta. Entre 1931 e 1937, organizou ações educativas para a população negra.',note:'A trajetória da Frente Negra Brasileira permite acompanhar a organização coletiva pela educação nas décadas seguintes à abolição.',sources:['frente'],tags:'educação frente negra organização'},
{id:'jose-do-patrocinio',title:'José do Patrocínio',date:'Jornalista e abolicionista',kind:'Personalidade',art:'patrocinio',summary:'Na imprensa e em discursos públicos, José do Patrocínio mobilizou leitores pela abolição.',note:'Na Gazeta da Tarde, Patrocínio participou da campanha abolicionista. Sua atuação conecta a história da imprensa à mobilização pela liberdade.',sources:['patrocinio'],tags:'imprensa jornalista abolicionista'},
{id:'territorios-quilombolas',title:'Territórios quilombolas',date:'2022 · Censo',kind:'Direitos e dados',summary:'O Censo 2022 registrou 1.330.186 pessoas quilombolas. Delas, 12,61% viviam em territórios quilombolas oficialmente delimitados.',note:D.charts.quilombolas.note+' A residência fora desses limites não implica ausência de identidade ou vínculo comunitário. Nenhuma localização sensível é publicada.',sources:['quilombolas'],metrics:['quilombo-dentro','quilombo-fora'],chart:'quilombolas',tags:'território quilombola censo direitos terra'}
];
const mapEdges=[
['escravidao-resistencia','abolicao','Resistência negra e conquista da liberdade'],
['escravidao-resistencia','jose-do-patrocinio','Diferentes formas de mobilização abolicionista'],
['jose-do-patrocinio','abolicao','Imprensa e mobilização pela abolição'],
['abolicao','pos-abolicao','Da liberdade jurídica à organização por direitos'],
['pos-abolicao','territorios-quilombolas','Continuidade das lutas coletivas por direitos'],
['territorios-quilombolas','escravidao-resistencia','Memória e continuidade das comunidades quilombolas']
];
for(const record of historicalMap){
 const n={...record,topic:'memoria',mapHref:'mapa.html#'+record.id};
 const index=nodes.findIndex(x=>x.id===record.id);
 if(index>=0)nodes[index]={...nodes[index],...n};else nodes.push(n);
}
edges.push(...mapEdges);
// Keep existing public catalog IDs and guided routes; project the remaining
// timeline records instead of creating duplicate independent editorial entries.
const aliases={liberdade:'abolicao','j-liberdade':'abolicao',vozes:'racionais',base:'perfil',primeiro:'perfil',maioria:'perfil',lei:'cotas',permanencia:'conclusao',agora:'permanencia','j-lei':'lei-drogas','j-dados':'perfil-penal','j-stf':'stf-506','j-avaliar':'avaliacao-penal','j-direitos':'defensoria'};
const catalogId=id=>aliases[id]||id;
const chartMetrics={gap:['gap-brancos','gap-pretos-pardos']};
for(const [topic,steps] of Object.entries(D.routes)){
 for(const s of steps){
  const id=catalogId(s.id);let n=nodes.find(n=>n.id===id);
  const ref={theme:topic,id:s.id,date:s.date,title:s.title};
  if(!n){n={id,topic,kind:D.phases[s.phase],date:s.date,title:s.title,summary:s.body,note:s.bridge,sources:s.sources.map(k=>k==='law'?'drugs':k==='ipea'?'ipea':k),tags:s.title+' '+s.body,...(chartMetrics[s.chart]?{metrics:chartMetrics[s.chart]}:{})};nodes.push(n)}
  (n.timelineRefs??=[]).push(ref);
 }
}
for(const [a,b,label] of T.links){
 const u=catalogId(a),v=catalogId(b);
 if(u!==v&&!edges.some(e=>(e[0]===u&&e[1]===v)||(e[0]===v&&e[1]===u)))edges.push([u,v,label]);
}
edges.push(['territorios-quilombolas','terra','Acesso à terra em diferentes contextos históricos'],['pos-abolicao','mobilizacao','Organização coletiva pela educação']);

const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function search(query,topic='todos'){
 const terms=normalize(query).split(/\s+/).filter(Boolean);
 return nodes.filter(n=>(topic==='todos'||n.topic===topic)&&terms.every(t=>normalize([n.title,n.summary,n.note,n.kind,n.date,n.tags].join(' ')).includes(t)));
}
function neighbors(id){return edges.filter(e=>e[0]===id||e[1]===id).map(e=>({id:e[0]===id?e[1]:e[0],relation:e[2]}));}
const api={version:'3.0.0',historicalMap,mapEdges,catalogId,sources,educationSeries,metrics,nodes,edges,routes,normalize,search,neighbors};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LastroCatalog=api;
})(typeof globalThis==='undefined'?this:globalThis);
