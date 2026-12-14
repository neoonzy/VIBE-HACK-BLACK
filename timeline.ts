'use strict';
(()=>{
 const D=window.LastroTimeline,$=(id:string):any=>document.getElementById(id);
 let theme='educacao',index=0,selected=0;
 const route=()=>D.routes[theme],step=()=>route()[index],fmt=v=>v.toLocaleString('pt-BR')+'%';
 function el(tag:string,cls?:any,text?:any):any{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
 function button(cls?:any,text?:any,fn?:any):any{const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b}
 function sourceLink(id:any):any{const s=D.sources[id],a=el('a','source-link',s.name+' ↗');a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';return a}
 function renderRail(){
  const list=$('timeline-list');list.replaceChildren();
  route().forEach((s:any,i:any)=>{const li=el('li'),b=button('timeline-marker',undefined,()=>go(i,true));b.dataset.phase=s.phase;b.dataset.index=i;if(i===index)b.setAttribute('aria-current','step');b.append(el('small',null,s.date+' / '+D.phases[s.phase]),el('strong',null,s.title));li.append(b);list.append(li)});
  const item=list.querySelector('[aria-current=step]');if(list.scrollWidth>list.clientWidth&&item){list.scrollLeft+=item.getBoundingClientRect().left-list.getBoundingClientRect().left-8}
 }
 function renderControls(){
  const s=step(),length=route().length;
  $('scrub').max=length-1;$('scrub').value=index;$('scrub').setAttribute('aria-valuetext',s.date+' — '+s.title);
  $('time-position').textContent=s.date+' · MARCO '+String(index+1).padStart(2,'0')+' / '+String(length).padStart(2,'0');
  $('time-progress').style.width=(100*(index+1)/length)+'%';
  for(const id of ['time-prev','detail-prev'])$(id).disabled=index===0;
  for(const id of ['time-next','detail-next'])$(id).disabled=index===length-1;
  document.querySelectorAll<any>('[data-theme]').forEach((b:any)=>b.setAttribute('aria-pressed',String(b.dataset.theme===theme)));
 }
 function svgLine(rows){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 360 160');svg.setAttribute('role','img');svg.setAttribute('aria-label',rows.map(r=>r.label+': '+fmt(r.value)).join('; '));
  const node=(tag:any,attrs:any,text?:any):any=>{const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(text!==undefined)n.textContent=text;svg.append(n);return n};
  for(const v of [0,50,100]){const y=130-v;node('line',{x1:35,y1:y,x2:335,y2:y,stroke:'var(--line)'});node('text',{x:29,y:y+3,'text-anchor':'end','font-size':9,fill:'var(--dim)'},v+'%')}
  const first=rows[0].year,last=rows[rows.length-1].year;const points=rows.map(r=>[first===last?185:45+(r.year-first)/(last-first)*280,130-r.value]);
  if(points.length>1)node('polyline',{points:points.map(p=>p.join(',')).join(' '),fill:'none',stroke:'var(--amber)','stroke-width':2.5});
  points.forEach(([x,y],i)=>{node('circle',{cx:x,cy:y,r:4,fill:i===selected?'var(--hot)':'var(--amber)'});node('text',{x,y:y-10,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'var(--text)'},fmt(rows[i].value));node('text',{x,y:148,'text-anchor':'middle','font-size':10,fill:'var(--dim)'},rows[i].label)});
  return svg;
 }
 function renderChart(s,parent){
  if(!s.chart)return;const chart=D.charts[s.chart],rows=D.visibleRows(s);selected=Math.min(selected,rows.length-1);
  const section=el('section','time-chart'),title=el('strong','chart-title',chart.title);section.append(title);
  if(chart.kind==='series')section.append(svgLine(rows));
  const group=el('div','chart-data');group.setAttribute('aria-label','Selecionar indicador');
  rows.forEach((r:any,i:any)=>{const b=button('chart-choice',undefined,()=>{selected=i;renderDetail();$('chart-choice-'+i).focus()});b.id='chart-choice-'+i;b.setAttribute('aria-pressed',String(i===selected));const track=el('span','bar-track'),fill=el('span','bar-fill');track.setAttribute('aria-hidden','true');fill.style.setProperty('--value',r.value+'%');track.append(fill);b.append(el('span',null,r.label),track,el('strong',null,fmt(r.value)));group.append(b)});
  const readout=el('p','chart-readout',rows[selected].label+': '+fmt(rows[selected].value));readout.setAttribute('aria-live','polite');
  if(chart.kind==='series'&&rows.length>1){const delta=Math.round((rows[selected].value-rows[0].value)*10)/10;readout.textContent+=' · '+(delta>=0?'+':'')+delta.toLocaleString('pt-BR')+' p.p. em relação a '+rows[0].label}
  section.append(group,readout,el('p','chart-note',chart.note));parent.append(section);
 }
 function renderDetail(){
  const s=step(),p=$('timeline-detail');p.dataset.phase=s.phase;p.replaceChildren();
  const mapLink=el('a','source-button','Percorrer o mapa deste marco →');mapLink.href='mapa.html?marco='+s.id;
  p.append(mapLink);
  const meta=el('div','event-meta'),chip=el('span','phase-chip',D.phases[s.phase]);meta.append(chip,el('span','event-date',s.date));
  const h=el('h3',null,s.title);h.id='event-title';h.tabIndex=-1;p.append(meta,h,el('p','event-body',s.body));renderChart(s,p);
  if(s.effect){const e=el('div','evidence');e.append(el('strong',null,'Efeito estimado da política'),el('div','feature-number','+'+s.effect.value+' '+s.effect.label),el('p','feature-label',s.effect.caption),el('p','chart-note',s.effect.note));p.append(e)}
  if(s.study||s.missing){const e=el('div','evidence');e.append(el('strong',null,s.study?'Evidência de avaliação de impacto':'Lacuna de evidência'),el('p',null,s.study?'Estudo quase experimental: diferenças em diferenças. Escopo: programas anteriores à Lei de Cotas.':'Não apresentamos números de impacto pós-2024 sem dados comparáveis validados.'));p.append(e)}
  const bridge=el('div','bridge');bridge.append(el('strong',null,'Como isso se conecta à história?'),el('p',null,s.bridge));p.append(bridge);
  const details=el('details'),summary=el('summary',null,'Fontes e referências');details.append(summary);
  if(s.cultural)details.append(el('p','chart-note','Referência cultural: Racionais MC’s, Capítulo 4, Versículo 3, Sobrevivendo no Inferno, 1997. Sem reprodução de letras.'));
  const ul=el('ul');s.sources.forEach((id:any)=>{const li=el('li');li.append(sourceLink(id));ul.append(li)});details.append(ul);p.append(details);
 }
 function go(i,focus=false,record=true){index=Math.max(0,Math.min(route().length-1,i));selected=Math.max(0,D.visibleRows(step()).length-1);renderControls();renderRail();renderDetail();if(record){const hash='#'+theme+'/'+step().id;if(location.hash!==hash)history.pushState(null,'',hash)}if(focus)$('event-title').focus()}
 function loadHash(){const [t,id]=location.hash.slice(1).split('/');theme=Object.hasOwn(D.routes,t)?t:'educacao';const i=route().findIndex(s=>s.id===id);go(i<0?0:i,false,false)}
 document.querySelectorAll<any>('[data-theme]').forEach((b:any)=>b.addEventListener('click',()=>{theme=b.dataset.theme;go(0,false)}));
 $('scrub').addEventListener('input',e=>go(Number(e.target.value),false,false));
 $('scrub').addEventListener('change',e=>go(Number(e.target.value),false,true));
 for(const id of ['time-prev','detail-prev'])$(id).addEventListener('click',()=>go(index-1,id==='detail-prev'));
 for(const id of ['time-next','detail-next'])$(id).addEventListener('click',()=>go(index+1,id==='detail-next'));
 window.addEventListener('popstate',loadHash);window.addEventListener('hashchange',loadHash);loadHash();
})();
