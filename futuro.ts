(function(){
'use strict';
const F=window.LastroFuture,C=window.LastroCatalog,$=(id:string):any=>document.getElementById(id);
const q=$('directory-search'),category=$('directory-category'),kind=$('directory-kind'),results=$('directory-results'),banner=$('context-banner');
const params=new URLSearchParams(location.search);
const byId=new Map(C.nodes.map(n=>[n.id,n]));
let context=params.get('marco')||'';
if(!byId.has(context))context='';
const el=(tag:string,text?:any,cls?:any):any=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
function link(label:any, href:any, external:any=false):any{const a=el('a',label,'future-link');a.href=href;if(external){a.target='_blank';a.rel='noopener noreferrer'}return a}
for(const [select,values] of [[category,F.items.map(i=>i.category)],[kind,F.items.map(i=>i.kind)]])for(const v of [...new Set(values)].sort((a:any,b:any)=>a.localeCompare(b,'pt-BR'))){const o=el('option',v);o.value=v;select.append(o)}
function clearContext(){context='';const u=new URL(location.href);u.searchParams.delete('marco');history.replaceState(null,'',u);render()}
function render(){
  banner.replaceChildren();banner.hidden=!context;
  if(context){banner.append(el('strong','Conectado a: '+byId.get(context).title));const b=el('button','Ver todos os caminhos');b.type='button';b.addEventListener('click',clearContext);banner.append(b)}
  const matches=F.search(q.value,category.value,kind.value,context);
  $('directory-count').textContent=matches.length+' de '+F.items.length+' caminhos encontrados';
  results.replaceChildren();
  for(const button of document.querySelectorAll<any>('[data-category]'))button.setAttribute('aria-pressed',String(button.dataset.category===category.value));
  if(!matches.length){results.append(el('p','Nenhum caminho encontrado. Experimente limpar os filtros ou consultar o diretório completo.'));return}
  for(const item of matches){
    const card=el('article',null,'directory-card');card.id=item.id;card.setAttribute('aria-labelledby','title-'+item.id);
    const title=el('h3',item.title);title.id='title-'+item.id;
    card.append(el('small',item.category.toUpperCase()+' / '+item.kind,'card-type'),title,el('p',item.location),el('p',item.description),el('p','Como acessar: '+item.eligibility),el('p','Situação: '+item.status+' · sem prazo confirmado.'));
    const details=el('details'),summary=el('summary','Conexões com a história ('+item.relations.length+')'),list=el('ul');
    for(const [id,reason] of item.relations){const target=byId.get(id);if(!target)continue;const li=el('li');li.append(link(target.title,target.mapHref||'explorar.html#'+id),el('p',reason));list.append(li)}
    details.append(summary,list);if(context)details.open=true;card.append(details,el('p','Fonte: '+item.source+' · curadoria '+item.checkedAt.split('-').reverse().join('/')));
    const a=link('Consultar fonte ↗',item.url,true);a.classList.add('official');card.append(a);results.append(card);
  }
}
for(const control of [q,category,kind])control.addEventListener(control===q?'input':'change',render);
$('directory-clear').addEventListener('click',()=>{q.value='';category.value='';kind.value='';clearContext();q.focus()});
for(const b of document.querySelectorAll<any>('[data-category]'))b.addEventListener('click',()=>{category.value=b.dataset.category;kind.value='';q.value='';clearContext();document.getElementById('buscar').scrollIntoView({behavior:'auto'});category.focus({preventScroll:true})});
render();
if(location.hash){const id=location.hash.slice(1);const target=F.items.find(i=>i.id===id);if(target){const card=$(id);if(card)card.scrollIntoView({behavior:'auto'})}}
})();
