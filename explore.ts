'use strict';
(() => {
 const C=window.LastroCatalog,$=(id:string):any=>document.getElementById(id);
 const byId=new Map(C.nodes.map(n=>[n.id,n])),metricById=new Map(C.metrics.map(m=>[m.id,m]));
 const themes={todos:'Tudo',memoria:'Memória',educacao:'Educação',justica:'Justiça'};
 let topic='todos',route=null,active='racionais',metric=null;
 const fmt=v=>v.toLocaleString('pt-BR')+'%';
 function el(tag:string,cls?:any,text?:any):any{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x}
 function btn(cls?:any,text?:any,fn?:any):any{const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b}
 function anchor(s:any):any{const a=el('a','source-link',s.name+' ↗');a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';return a}
 function renderResults(revealActive=false){
  const box=$('results'),previousTop=box.scrollTop;
  const list=C.search($('search').value,topic);$('result-count').textContent=list.length+' '+(list.length===1?'resultado':'resultados');
  if(list.length&&!list.some(n=>n.id===active)){active=list[0].id;renderDetail();renderGraph();renderRoute();}
  if(!list.length){const p=$('node-detail');p.replaceChildren(el('p','note','Nenhum registro selecionado. Ajuste a busca ou os filtros para ver um registro aqui.'));const g=$('graph');if(g)g.replaceChildren();}
  box.replaceChildren();
  if(!list.length)$('results').append(el('p','note','Nenhum resultado. Tente outro termo ou limpe os filtros.'));
  list.forEach((n:any)=>{const b=btn('result',undefined,()=>select(n.id,true));b.setAttribute('aria-current',String(n.id===active));b.append(el('small',null,n.kind+' · '+n.date),el('strong',null,n.title));box.append(b)});
  box.scrollTop=revealActive===true?previousTop:0;
  if(revealActive===true){const selected=box.querySelector('[aria-current="true"]');if(selected){const outer=box.getBoundingClientRect(),inner=selected.getBoundingClientRect();if(inner.top<outer.top)box.scrollTop+=inner.top-outer.top-4;else if(inner.bottom>outer.bottom)box.scrollTop+=inner.bottom-outer.bottom+4;}}
 }
 function renderMetrics(n,parent){
  if(!n.metrics)return;
  const options=n.metrics.map(id=>metricById.get(id));if(!options.some(m=>m.id===metric))metric=options[0].id;
  const group=el('div','node-metrics');group.setAttribute('aria-label','Indicadores selecionáveis');
  const selected=metricById.get(metric), readout=el('p','metric-context',fmt(selected.value)+' — '+selected.population);readout.setAttribute('aria-live','polite');
  options.forEach((m:any)=>{
   const b=btn('metric-button',undefined,()=>{metric=m.id;renderDetail();document.getElementById('metric-'+m.id)?.focus()});b.id='metric-'+m.id;b.setAttribute('aria-pressed',String(m.id===metric));
   const track=el('span','bar-track'),fill=el('span','bar-fill');track.setAttribute('aria-hidden','true');fill.style.setProperty('--value',m.value+'%');track.append(fill);
   b.append(el('span',null,m.label),track,el('strong',null,fmt(m.value)));group.append(b);
  });
  parent.append(group,readout);
 }
 function renderDetail(){
  const n=byId.get(active),p=$('node-detail');p.replaceChildren();
  const title=el('h3',null,n.title);title.id='node-title';title.tabIndex=-1;
  p.append(el('p','eyebrow',themes[n.topic].toUpperCase()+' / '+n.kind.toUpperCase()+' / '+n.date),title,el('p',null,n.summary));
  renderMetrics(n,p);p.append(el('p','note',n.note));
  const s=el('div','node-source');n.sources.forEach((id:any)=>s.append(anchor(C.sources[id])));
  if(n.id==='racionais')s.append(el('p','feature-label',"Referência cultural: Racionais MC's, Sobrevivendo no Inferno, 1997."));
  p.append(s);
  if(n.mapHref){const a=el('a','source-link','Explorar mapa histórico ↗');a.href=n.mapHref;p.append(a)}
  for(const ref of n.timelineRefs||[]){const a=el('a','source-link',ref.date+' · '+ref.title+' ↗');a.href='historia.html#'+ref.theme+'/'+ref.id;p.append(a);const map=el('a','source-link','Mapa deste marco ↗');map.href='mapa.html?marco='+ref.id;p.append(map)}
  const actions=window.LastroFuture.related(n.id);if(actions.length){const a=el('a','source-link','Caminhos de ação relacionados ('+actions.length+') ↗');a.href='futuro.html?marco='+encodeURIComponent(n.id)+'#buscar';p.append(a)}
  if(n.topic==='educacao'){const a=el('a','source-link','Abrir jornada original de educação ↗');a.href='index.html#journey';p.append(a)}
 }
 function renderGraph(){
  const n=byId.get(active),g=$('graph'),neighbors=el('div','graph-neighbors');g.replaceChildren(el('div','graph-center',n.title),neighbors);
  C.neighbors(active).forEach((e:any)=>{const row=el('div','graph-branch'),b=btn('graph-node',undefined,()=>select(e.id,true));b.append(el('small',null,e.relation),el('strong',null,byId.get(e.id).title));row.append(b);neighbors.append(row)});
 }
 function renderRoute(){
  const box=$('route-status');box.hidden=!route;box.replaceChildren();if(!route)return;
  const ids=C.routes[route],i=ids.indexOf(active);
  box.append(el('strong',null,themes[route]+' · '+(i+1)+' / '+ids.length));
  const back=btn('', '← Anterior',()=>select(ids[i-1],true));back.disabled=i===0;
  const next=btn('', 'Próximo →',()=>select(ids[i+1],true));next.disabled=i===ids.length-1;
  box.append(back,next,btn('','Sair do percurso',()=>{route=null;renderRoute();$('search').focus()}));
 }
 function select(id,focus=false,historyMode='push'){
  if(!byId.has(id))return;
  if(route&&!C.routes[route].includes(id))route=null;
  if(active!==id)metric=null;active=id;
  if(historyMode==='push'&&location.hash!=='#'+id)history.pushState(null,'','#'+id);
  renderResults(true);renderDetail();renderGraph();renderRoute();
  if(focus)$('node-title').focus({preventScroll:!window.matchMedia('(max-width:780px)').matches});
 }
 function setTopic(t){topic=t;document.querySelectorAll<any>('[data-topic]').forEach((b:any)=>b.setAttribute('aria-pressed',String(b.dataset.topic===t)));renderResults()}
 const q=new URLSearchParams(location.search).get('q');if(q)$('search').value=q;
 $('search').addEventListener('input',renderResults);
 $('clear').addEventListener('click',()=>{$('search').value='';setTopic('todos');$('search').focus()});
 document.querySelectorAll<any>('[data-topic]').forEach((b:any)=>b.addEventListener('click',()=>setTopic(b.dataset.topic)));
 document.querySelectorAll<any>('[data-route]').forEach((b:any)=>b.addEventListener('click',()=>{route=b.dataset.route;$('search').value='';setTopic(route);select(C.routes[route][0],true)}));
 function fromHash(){const id=location.hash.slice(1);select(byId.has(id)?id:'racionais',false,'none')}
 window.addEventListener('popstate',fromHash);window.addEventListener('hashchange',fromHash);fromHash();
})();
