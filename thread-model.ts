/* Editorial links: not a causal graph. Uses the existing source-backed timeline. */
(function(root){
'use strict';
const links=[
['terra','liberdade','Contexto histórico: patrimônio e liberdade'],
['liberdade','j-liberdade','Outra perspectiva sobre o pós-abolição'],
['liberdade','vozes','Acesso à educação em perspectiva histórica'],
['vozes','base','Da denúncia cultural à investigação com dados'],
['base','mobilizacao','Contexto da reivindicação por ações afirmativas'],
['mobilizacao','lei','Da mobilização à resposta institucional'],
['lei','primeiro','Acompanhar resultados após a lei'],
['lei','maioria','Acompanhar a evolução da representação'],
['maioria','avaliacao','Distinguir evolução de avaliação de impacto'],
['maioria','lacuna','Distinguir representação de taxa de acesso'],
['lei','efeito','Investigar o efeito estimado da política'],
['efeito','permanencia','Outra dimensão: permanência e conclusão'],
['permanencia','agora','Direitos e caminhos de acesso'],
['j-liberdade','j-lei','Contexto histórico e direitos'],
['j-lei','j-dados','Investigar a aplicação da legislação'],
['j-dados','j-debate','Dados para o debate público'],
['j-debate','j-stf','Sequência de acontecimentos, não causalidade'],
['j-stf','j-avaliar','Mudança jurídica a avaliar'],
['j-dados','j-avaliar','Linha de base anterior à decisão'],
['j-avaliar','j-direitos','Conhecimento e acesso à orientação'],
['avaliacao','j-avaliar','Tema comum: como avaliar uma política?'],
['agora','j-direitos','Direitos e serviços em Recife']
];
function connections(D:any,id:any){return links.filter(l=>l[0]===id||l[1]===id).map(l=>{const target=l[0]===id?l[1]:l[0];for(const [theme,steps] of Object.entries(D.routes) as [string,any[]][]){const index=steps.findIndex(s=>s.id===target);if(index>=0)return{theme,index,step:steps[index],label:l[2]}}return null}).filter(Boolean)}
function units(value){if(!Number.isFinite(value)||value<0||value>100)throw new RangeError('Percentual inválido');return Array.from({length:100},(_,i)=>Math.max(0,Math.min(1,Math.round((value-i)*1000)/1000)))}
function seriesPoints(rows){const a=rows[0]?.year,b=rows.at(-1)?.year;return rows.map(r=>({x:a===b?160:30+(r.year-a)/(b-a)*260,y:115-r.value,label:r.label,value:r.value}))}
const api={links,connections,units,seriesPoints};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LastroThread=api;
})(typeof globalThis==='undefined'?this:globalThis);
