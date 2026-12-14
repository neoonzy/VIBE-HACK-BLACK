import * as M from './mapa-dados.ts';
import {embeddedSelection} from './home-model.ts';
const frame=document.getElementById('home-map-frame') as HTMLIFrameElement;
if(frame){
 const $=(id:string):any=>document.getElementById(id);
 window.addEventListener('message',event=>{
  const selection=embeddedSelection(event,frame.contentWindow,location.origin,M.nodes);
  if(!selection)return;
  const node=M.nodes.find(n=>n.id===selection.id);
  const group=M.groups.find(g=>g.id===node.group);
  $('map-group-label').textContent=group?.label||'Memória';
  $('map-open-top').href=selection.href;$('map-open-fallback').href=selection.href;
  const catalogId=window.LastroCatalog.catalogId(node.id.replace(/-evidencia$/,''));const action=$('map-action-link');const related=window.LastroFuture.related(catalogId);action.href=related.length?'futuro.html?marco='+encodeURIComponent(catalogId)+'#buscar':'futuro.html';action.textContent=related.length?'Caminhos relacionados ('+related.length+') ↗':'Caminhos de ação ↗';
  $('home-map-status').textContent=group?.label+' · '+selection.title;
 });
}
const legacy:any=document.getElementById('legacy-journey');
function revealLegacy(){if(legacy&&location.hash==='#journey')legacy.open=true}
revealLegacy();window.addEventListener('hashchange',revealLegacy);
