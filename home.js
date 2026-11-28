import * as M from './mapa-dados.js';
import {createHomeModel} from './home-model.js';
const root=document.querySelector('.home-map');
if(root){
 const model=createHomeModel(M.groups,M.nodes,window.LastroCatalog.mapEdges,M.relations);
 const $=id=>document.getElementById(id);
 const svgNS='http://www.w3.org/2000/svg';
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 const link=(cls,text,href)=>{const a=el('a',cls,text);a.href=href;return a};
 const btn=(cls,text,action)=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',action);return b};
 const groups=$('home-groups'),graph=$('home-graph'),detail=$('home-detail');
 let groupId=M.groups[0].id,active=groupId;
 const groupButtons=new Map(),nodeButtons=new Map();
 groups.replaceChildren();
 M.groups.forEach(g=>{const b=btn('',g.label,()=>choose(g.id));b.setAttribute('aria-pressed','false');groupButtons.set(g.id,b);groups.append(b)});
 $('count-records').textContent=model.counts.records;$('count-people').textContent=model.counts.people;$('count-groups').textContent=model.counts.groups;
 function choose(id,focusNode=false){
  const group=model.groupFor(id);if(!group)return;
  const changed=group.id!==groupId;
  groupId=group.id;active=id;render(changed||!nodeButtons.size);
  if(focusNode)nodeButtons.get(id)?.focus({preventScroll:true});
 }
 function render(rebuild){
  const view=model.graph(groupId,active),n=view.selected;
  $('map-group-label').textContent=view.group.label;
  $('map-position').textContent=String(M.groups.findIndex(g=>g.id===groupId)+1).padStart(2,'0')+' / '+String(M.groups.length).padStart(2,'0');
  groupButtons.forEach((b,id)=>b.setAttribute('aria-pressed',String(id===groupId)));
  const selectedGroup=groupButtons.get(groupId);
  if(rebuild&&selectedGroup){const x=selectedGroup.offsetLeft-(groups.clientWidth-selectedGroup.offsetWidth)/2;groups.scrollLeft=Math.max(0,x)}
  if(rebuild){
   graph.replaceChildren();nodeButtons.clear();
   const svg=document.createElementNS(svgNS,'svg');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');svg.setAttribute('class','home-edges');graph.append(svg);
   view.items.forEach(item=>{
    const b=btn('map-node'+(item.main?' map-node-main':'')+(item.kind==='person'?' map-node-person':''),undefined,()=>choose(item.id));
    b.style.setProperty('--x',item.position[0]+'%');b.style.setProperty('--y',item.position[1]+'%');
    if(item.kind==='person'){
     const badge=el('span','map-badge',item.initials||item.title.split(' ').map(s=>s[0]).slice(0,2).join(''));badge.setAttribute('aria-hidden','true');
     if(item.art){const img=el('img');img.alt='';img.src='assets/mapa/'+item.art+'.webp';badge.replaceChildren(img)}
     b.append(badge);
    }else{b.append(el('small',null,item.date))}
    b.append(el('strong',null,item.title));b.setAttribute('aria-label',item.title+' · '+item.date);
    graph.append(b);nodeButtons.set(item.id,b);
   });
  }
  const svg=graph.querySelector('svg');svg.replaceChildren();
  for(const edge of view.links){const p=document.createElementNS(svgNS,'path');p.setAttribute('d',edge.path);if(edge.active)p.setAttribute('class','is-active');svg.append(p)}
  nodeButtons.forEach((b,id)=>b.setAttribute('aria-pressed',String(id===n.id)));
  $('map-open-top').href=model.href(n.id);
  const title=el('h3',null,n.title);title.id='home-node-title';
  const kind=n.kind==='person'?'Personalidade':n.kind;
  detail.replaceChildren(el('p','eyebrow detail-kicker',kind+' · '+n.date),title,el('p',null,n.summary));
  if(view.related.length){
   const related=el('div','detail-relations');related.append(el('span',null,'Conexões para continuar'));
   for(const r of view.related.slice(0,2)){
    const b=btn('',undefined,()=>choose(r.id,true));b.append(el('span',null,r.title),el('b',null,'↗'));if(r.label)b.setAttribute('aria-label',r.title+' — '+r.label);related.append(b);
   }
   detail.append(related);
  }
  const open=link('button detail-open','Explorar este registro',model.href(n.id));const arrow=el('span',null,'↗');arrow.setAttribute('aria-hidden','true');open.append(arrow);
  detail.append(open,link('home-text-link','Consultar no acervo e ver fontes ↗','explorar.html#'+encodeURIComponent(n.id)));
  $('home-map-status').textContent=view.group.label+' · '+n.title;
 }
 render(true);
}
const legacy=document.getElementById('legacy-journey');
function revealLegacy(){if(legacy&&location.hash==='#journey')legacy.open=true}
revealLegacy();window.addEventListener('hashchange',revealLegacy);
