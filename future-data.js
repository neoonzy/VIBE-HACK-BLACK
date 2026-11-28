/* Institutional entry points, not a live vacancy feed. */
(function(root){
'use strict';
const items=[
{id:'museu',category:'Cultura',title:'Museu da Abolição',location:'Madalena · Recife',description:'Acervo e ações voltadas à memória e ao patrimônio afro-brasileiro. Consulte o museu para programação e visitação.',url:'https://www.gov.br/museus/pt-br/museus-ibram/museu-da-abolicao'},
{id:'maracatu',category:'Cultura',title:'Maracatu Nação',location:'Região Metropolitana do Recife',description:'Conheça a expressão cultural mantida por comunidades e suas iniciativas de salvaguarda, documentadas pelo Iphan.',url:'https://bcr.iphan.gov.br/bens-culturais/maracatu-nacao/'},
{id:'semracismo',category:'Direitos',title:'Recife Sem Racismo',location:'Recife · serviço municipal',description:'Canal municipal de informação e acolhimento relacionado a situações de racismo. Consulte as orientações do serviço.',url:'https://conecta.recife.pe.gov.br/servico/845'},
{id:'proaes',category:'Educação',title:'Assistência estudantil da UFPE',location:'Recife · UFPE',description:'Informações sobre permanência universitária, critérios e editais de assistência estudantil.',url:'https://www.ufpe.br/proaes'},
{id:'fomento',category:'Fomento',title:'Portal Cultura PE',location:'Pernambuco',description:'Acompanhe os canais oficiais de fomento, editais e ações culturais. A existência de um canal não indica inscrições abertas.',url:'https://www.cultura.pe.gov.br/'}
];
const normalize=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const search=(query='',category='')=>items.filter(item=>(!category||item.category===category)&&normalize(query).split(/\s+/).every(term=>normalize([item.title,item.description,item.location,item.category].join(' ')).includes(term)));
const api={items,search,verifiedOn:'2026-11-28'};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LastroFuture=api;
})(typeof globalThis==='undefined'?this:globalThis);
