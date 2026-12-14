import * as abolition from './mapa-dados.ts';
import {topicMap} from './mapas-topicos.ts';
import {createMapCamera} from './mapa-camera.ts';

const embedded=new URLSearchParams(location.search).get('embed')==='1' && window.parent!==window;
const viewport:any = document.querySelector('#viewport');
if(embedded){
 document.body.classList.add('map-embedded');
 viewport.dataset.gestures='off';
 const button=document.createElement('button');
 button.type='button';button.id='map-gesture-toggle';button.textContent='Arrastar mapa';
 button.setAttribute('aria-pressed','false');
 button.addEventListener('click',()=>{
  const on=viewport.dataset.gestures!=='on';
  viewport.dataset.gestures=on?'on':'off';
  button.setAttribute('aria-pressed',String(on));
  button.textContent=on?'Liberar rolagem':'Arrastar mapa';
 });
 viewport.querySelector('#map-tools').prepend(button);
}
const template = viewport.innerHTML;
const periodsTemplate = document.querySelector('.periods').innerHTML;
let switching = false;
let scene = mount(false);
let depth = history.state?.depth || 0;
let sequence = 0;
let lastDirection = history.state?.direction || 1;

function mount(focus) {
  const requested = new URLSearchParams(location.search).get('marco');
  const seed = topicMap(requested, abolition.nodes);
  const topic = seed && (() => {
    const nodes:any[] = [], edges:any[] = [], relations = new Map<any,any>(), questions:any = {};
    const ids = new Set(seed.route.map(s => s.id));
    for (const [i, step] of seed.route.entries()) {
      const local = topicMap(step.id, abolition.nodes);
      const heights = [530,620,475,550,650,535,455,590,610,480,545,640,530];
      const offsets = [0,100,-40,130,-60,35,100,-45,65,-80,40,100,0];
      const x = 720 + i * 1100 + (offsets[i] || 0), y = heights[i] || 530;
      const slopes = [.12,-.32,.26,.08,-.25,-.18,.24,.06,-.29,.22,.10,-.26,.08];
      nodes.push({...local.center,x,y,main:true,group:step.id,slope:slopes[i] || 0});
      const satellites = local.nodes.filter(n => n.id !== step.id && !ids.has(n.id));
      for (const [j,n] of satellites.entries()) {
        const existing=nodes.find(v=>v.id===n.id);
        if(existing){
          if(!edges.some(([a,b])=>(a===step.id&&b===n.id)||(a===n.id&&b===step.id))){edges.push([step.id,n.id,(x+existing.x)/2,(y+existing.y)/2+70]);const label=local.questions[n.id]||'Conteúdo relacionado';relations.set(step.id+'/'+n.id,label);relations.set(n.id+'/'+step.id,label)}
          continue;
        }
        const dx = (Math.floor(j/2)%3-1)*290;
        const dy = (j%2===0?-1:1)*(310+Math.floor(j/6)*260);
        nodes.push({...n,x:x+dx,y:y+dy,group:step.id});
        edges.push([step.id,n.id,x+dx*.25,y+dy*.6]);
        const label=local.questions[n.id] || 'Conteúdo relacionado';
        relations.set(step.id+'/'+n.id,label); relations.set(n.id+'/'+step.id,label);
      }
      if(i) {
        const prev=seed.route[i-1].id;
        edges.push([prev,step.id,x-550,y+(i%2?260:-260),true]);
        relations.set(prev+'/'+step.id,'Seguir o fio histórico');
        relations.set(step.id+'/'+prev,'Voltar pelo fio histórico');
      }
    }
    return {...seed,nodes,edges,relations,questions};
  })();
  const {nodes, edges, questions} = topic || abolition;
  if(!topic){const bar=document.querySelector('.periods');bar.replaceChildren();bar.classList.add('continuous-periods');bar.setAttribute('aria-label','Núcleos temáticos');for(const g of abolition.groups){const b=element('button',g.label);b.type='button';b.dataset.period=g.id;bar.append(b)}}
  if (topic) {
    const title = (topic.theme === 'educacao' ? 'Educação' : 'Justiça') + ' · ' + topic.center.title;
    document.title = title + ' — LASTRO';
    const heading = document.querySelector('h1');
    heading.className = 'topic-title';
    heading.textContent = title;
    const periodsBar = document.querySelector('.periods');
    periodsBar.replaceChildren();
    periodsBar.setAttribute('aria-label', 'Marcos do percurso');
    for (const i of topic.route.keys()) {
      const step = topic.route[i];
      if (!step) continue;
      const a = sourceLink(step.date, 'mapa.html?marco=' + step.id);
      a.dataset.map = step.id;
      a.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (step.id !== current && byId.has(step.id)) navigate(step.id);
      });
      a.setAttribute('aria-label', step.date + ' · ' + step.title);
      if (i === topic.index) a.setAttribute('aria-current','step');
      periodsBar.append(a);
    }
  }

  const world:any = document.querySelector('#world');
  const tracks:any = document.querySelector('#tracks');
  const routes:any = document.querySelector('#routes');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const byId = new Map<any,any>(nodes.map((node:any) => [node.id, node]));
  const cards = new Map<any,any>();
  const paths = new Map<any,any>();
  const neighbors = new Map<any,any>(nodes.map((node:any) => [node.id, []]));
  let current = readLocation();
  let animation = 0;
  let target = null;
  let camera:any;
  let threadAnimation = 0;
  function isMapGate(id) {
    return false;
  }

  function destinationLabel(id) {
    const node = byId.get(id);
    return node.mapDate + ' · ' + (node.routeName === 'educacao' ? 'Educação' : 'Justiça');
  }


  function readLocation() {
    return byId.has(location.hash.slice(1)) ? location.hash.slice(1) : (topic?.step.id || nodes[0].id);
  }

  function element(tag:any, text?:any):any {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
  }

  function threadSegment(a:any,b:any) {
    const span=b.x-a.x;
    const left=span*.36, right=span*.36;
    return `C${a.x+left} ${a.y+left*(a.slope||0)} ${b.x-right} ${b.y-right*(b.slope||0)} ${b.x} ${b.y}`;
  }
  {
    const chronological = edges.filter(e => e[4]);
    const first = byId.get(chronological[0]?.[0]);
    if (first) {
      const thread = document.createElementNS(tracks.namespaceURI,'path');
      let d = 'M'+first.x+' '+first.y;
      for (const [from,to,cx,cy] of chronological) {
        const a=byId.get(from), b=byId.get(to);
        d += ' '+threadSegment(a,b);
      }
      thread.setAttribute('d',d);
      thread.setAttribute('class','rail map-thread continuous-thread');
      tracks.append(thread);
    }
  }
  const edgeViews = [];
  for (const [from, to, cx, cy, main] of edges) {
    const a = byId.get(from);
    const b = byId.get(to);
    const path = document.createElementNS(tracks.namespaceURI, 'path');
    const distant = !main && a.group !== b.group;
    const upper = Math.min(a.y,b.y,180)-90;
    const curve = distant ? `M${a.x} ${a.y} C${a.x} ${upper} ${b.x} ${upper} ${b.x} ${b.y}` : `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`;
    path.setAttribute('d', main ? `M${a.x} ${a.y} ${threadSegment(a,b)}` : curve);
    path.setAttribute('class', 'rail');
    tracks.append(path);
    const lights:any = path.cloneNode();
    lights.setAttribute('class', 'pulse');
    tracks.append(lights);
    if (!main) path.classList.add(distant?'distant-rail':'local-rail');
    if (main) {
      path.classList.add('map-thread');
      path.style.stroke = 'transparent';
      lights.style.display = 'none';
    }
    {
      const hit:any = path.cloneNode();
      hit.setAttribute('class','thread-hit');
      hit.addEventListener('click', () => {
        const destination=current===to?from:current===from?to:(Math.abs(byId.get(current).x-a.x)<Math.abs(byId.get(current).x-b.x)?from:to);
        navigate(destination);
      });
      tracks.append(hit);
      edgeViews.push({from,to,main,distant,path,lights,hit});
      const label=(topic?.relations || abolition.relations).get(from+'/'+to) || 'Seguir fio histórico';
      const tip=document.createElementNS(tracks.namespaceURI,'title');tip.textContent=label;hit.append(tip);
    }
    paths.set(from + '/' + to, {path, reverse:false});
    paths.set(to + '/' + from, {path, reverse:true});
    neighbors.get(from).push(to);
    neighbors.get(to).push(from);
  }

  for (const node of nodes) {
    const card = document.createElement('article');
    card.className = node.kind === 'person' ? 'node person' : 'node';
    if(node.main) card.classList.add('main-node');
    card.style.left = node.x + 'px';
    card.style.top = node.y + 'px';
    card.dataset.nodeId = node.id;
    if (node.art) {
      const img = document.createElement('img');
      img.alt = '';
      img.src = 'assets/mapa/' + node.art + '.webp';
      card.append(img);
    }
    if(node.kind==='person'&&!node.art){const badge=element('span',node.initials||node.title.split(' ').map(s=>s[0]).slice(0,2).join(''));badge.className='person-initials';badge.setAttribute('aria-hidden','true');card.append(badge);}
    const caption = document.createElement('div');
    caption.className = 'caption';
    const heading = element('strong', node.title);
    heading.id = 'titulo-' + node.id;
    card.setAttribute('aria-labelledby',heading.id);
    caption.append(element('small', node.date), heading, element('p', node.summary));
    const evidence = element('button', 'Ver fontes e dados');
    evidence.className = 'source';
    evidence.hidden = true;
    evidence.addEventListener('click', event => {
      event.stopPropagation();
      showSources(node);
    });
    caption.append(evidence);
    if (isMapGate(node.id)) {
      const gate = sourceLink('Seguir fio até ' + destinationLabel(node.id) + ' →', 'mapa.html?marco='+node.id);
      gate.className = 'gate-link';
      gate.addEventListener('click', event => {
        event.stopPropagation();
        if (current !== node.id ) {
          event.preventDefault();
          navigate(node.id);
        }
      });
      caption.append(gate);
    }
    card.append(caption);
    world.append(card);
    cards.set(node.id, card);
    card.addEventListener('click', event => {
      if (!(event.target as Element).closest('a,button')) navigate(node.id);
    });
    card.addEventListener('keydown', event => {
      if (event.target === card && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        navigate(node.id);
      }
    });
  }

  // As conexões internas permanecem no SVG do mundo; os fios entre abas usam
  // bordas da tela e são recalculados durante pan/zoom, sem cobrir outros cards.
  function updateSideThreads() {
    cancelAnimationFrame(threadAnimation);
    threadAnimation = requestAnimationFrame(() => {
      const active = cards.get(current);
      if (!active) return;
      const cardBox = active.getBoundingClientRect();
      const bounds = viewport.getBoundingClientRect();
      const y = (cardBox.top + cardBox.bottom) / 2 - bounds.top;
      const visible = cardBox.bottom > bounds.top && cardBox.top < bounds.bottom &&
        cardBox.right > bounds.left && cardBox.left < bounds.right;
      for (const button of viewport.querySelectorAll('.side-thread')) {
        const forward = button.classList.contains('forward');
        const distance = forward ? bounds.right-cardBox.right-36 : cardBox.left-bounds.left-36;
        button.hidden = !visible || distance < 16 || y < 20 || y > bounds.height-20;
        button.style.top = y + 'px';
        button.style.setProperty('--rail-length', Math.max(0,distance) + 'px');
      }
    });
  }

  function drawSideThreads() {
    viewport.querySelectorAll('.side-thread').forEach(button => button.remove());
  }

  camera = createMapCamera(viewport,world,nodes,state => {
    const value = viewport.querySelector('#map-zoom-value');
    if (value) value.textContent = Math.round(state.zoom * 100) + '%';
    updateSideThreads();
  });
  if(!topic){world.classList.add('continuous');world.style.width=abolition.width+'px';world.style.height=abolition.height+'px';tracks.setAttribute('width',abolition.width);tracks.setAttribute('height',abolition.height);}
  if(topic) { const width=topic.route.length*1100+900; world.style.width=width+'px'; world.style.height='1400px'; tracks.setAttribute('width',width); tracks.setAttribute('height',1400); world.classList.add('continuous'); document.querySelector('.periods').classList.add('continuous-periods'); }
  const zoomIn = viewport.querySelector('#map-zoom-in');
  const zoomOut = viewport.querySelector('#map-zoom-out');
  const fitButton = viewport.querySelector('#map-fit');
  zoomIn?.addEventListener('click', () => camera.zoomCenter(1.25));
  zoomOut?.addEventListener('click', () => camera.zoomCenter(.8));
  fitButton?.addEventListener('click', () => camera.frame(current, groupIds(current)));
  function onResize() {
    if (camera.hasManualPosition()) camera.set(camera.get(),camera.get().zoom);
    else camera.frame(current, groupIds(current));
  }
  window.addEventListener('resize',onResize);

  function groupIds(id) {
    const group=byId.get(id)?.group;
    return nodes.filter(n=>n.group===group).map(n=>n.id);
  }
  function arrive(id, focus) {
    current = id;
    target = null;
    animation = 0;
    camera.frame(id, groupIds(id));
    const activeGroup=byId.get(id).group;
    const exploring=!byId.get(id).main;
    for(const e of edgeViews){
      const incident=e.from===id||e.to===id;
      const visible=!e.distant||incident && (exploring || focus);
      for(const el of [e.path,e.lights,e.hit]){el.classList.toggle('edge-hidden',!visible);el.classList.toggle('edge-active',incident&&!e.main);el.classList.toggle('edge-muted',exploring&&!incident&&!e.main);}
    }
    world.classList.toggle('exploring',exploring);
    for (const [key, card] of cards) {
      card.classList.toggle('current', key === id);
      card.classList.toggle('unrelated', exploring && byId.get(key).group!==activeGroup && !neighbors.get(id).includes(key));
      card.classList.toggle('connected', neighbors.get(id).includes(key));
      card.querySelector('.source').hidden = key !== id;
      const link = card.querySelector('.gate-link');
      if (link) link.tabIndex = key === id ? 0 : -1;
      const reachable = key === id || byId.get(key).group === byId.get(id).group || neighbors.get(id).includes(key);
      card.inert = false;
      card.tabIndex = reachable && key !== id ? 0 : -1;
      card.removeAttribute('aria-hidden');
    }
    const period = byId.get(id).group || id;
    for (const marker of document.querySelectorAll<any>('[data-period]')) {
      const selected=marker.dataset.period===period;marker.setAttribute('aria-current',selected?'step':'false');if(selected){const bar=marker.parentElement;bar.scrollLeft=marker.offsetLeft-bar.offsetLeft-(bar.clientWidth-marker.offsetWidth)/2;}
    }
    routes.replaceChildren();
    for (const key of neighbors.get(id)) {
      const button = element('button', '');
      button.type = 'button';
      const relation = (topic?.relations || abolition.relations).get(id + '/' + key) || questions[key];
      button.append(element('small', relation), element('strong', byId.get(key).title + ' →'));
      if (isMapGate(key)) {
        button.className = 'route-gate';
        button.append(element('span','Seguir fio até ' + destinationLabel(key)));
      }
      button.addEventListener('click', () => navigate(key));
      routes.append(button);
    }
    for(const marker of document.querySelectorAll<any>('[data-map]')) {
      const selected=marker.dataset.map===byId.get(id).group;
      marker.setAttribute('aria-current',selected?'step':'false');
      if(selected){const bar=marker.parentElement;bar.scrollLeft=marker.offsetLeft-bar.offsetLeft-(bar.clientWidth-marker.offsetWidth)/2;}
    }
    if(topic){const step=topic.route.find(s=>s.id===byId.get(id).group);if(step){document.querySelector('h1').textContent=(topic.theme==='educacao'?'Educação':'Justiça')+' · '+step.title;}}
    const active = cards.get(id);
    active.tabIndex = -1;
    drawSideThreads();
    if (focus) active.focus({preventScroll:true});
    document.querySelector('#status').textContent = 'Você está em ' + byId.get(id).title;
    if(embedded)window.parent.postMessage({type:'lastro:map-selection',id},location.origin);
  }

  function travel(id, focus = true) {
    cancelAnimationFrame(animation);
    const edge = paths.get(current + '/' + id);
    if (reduced.matches) {
      arrive(id,focus);
      return;
    }
    const oldId = current;
    const initial = camera.get();
    const destination = camera.frameState(id, groupIds(id));
    const originNode = byId.get(oldId);
    const finalNode = byId.get(id);
    // A ligação distante pode estar oculta antes da viagem.
    edge?.path.classList.remove('edge-hidden','edge-muted');
    const length = edge?.path.getTotalLength() || 0;
    const started = performance.now();
    target = id;
    viewport.querySelectorAll('.side-thread').forEach(button => button.remove());
    edge?.path.classList.add('traveling');
    function finish() {
      edge?.path.classList.remove('traveling');
      arrive(id,focus);
    }
    function step(now) {
      const t = Math.min(1,(now-started)/850);
      if (t >= 1 || reduced.matches) {
        finish();
        return;
      }
      const ease = t*t*(3-2*t);
      const distance = length * (edge?.reverse ? 1-ease : ease);
      const point = edge?.path.getPointAtLength(distance) || {x:originNode.x+(finalNode.x-originNode.x)*ease,y:originNode.y+(finalNode.y-originNode.y)*ease};
      const linearX = originNode.x + (finalNode.x-originNode.x)*ease;
      const linearY = originNode.y + (finalNode.y-originNode.y)*ease;
      const curveWeight = .56*Math.sin(Math.PI*ease);
      const x = initial.x+(destination.x-initial.x)*ease + (point.x-linearX)*curveWeight;
      const y = initial.y+(destination.y-initial.y)*ease + (point.y-linearY)*curveWeight;
      const zoom = initial.zoom+(destination.zoom-initial.zoom)*ease;
      camera.set({x,y},zoom*(1+.12*Math.sin(Math.PI*ease)));
      animation = requestAnimationFrame(step);
    }
    animation = requestAnimationFrame(step);
  }

  function navigate(id) {
    if (target || id === current || !byId.has(id)) return;
    if (switching) return;
    if (isMapGate(id)) {
      const next = byId.get(id);
      const nextIndex = topic.route.findIndex(step => step.id === id);
      const dir = nextIndex >= 0 ? Math.sign(nextIndex - topic.index) : 1;
      history.pushState({depth:(history.state?.depth || 0)+1, direction:dir}, '', 'mapa.html?marco=' + next.mapId);
      changeScene(dir);
      return;
    }
    if(embedded)history.replaceState(null,'','#'+id);
    else history.pushState({depth:(history.state?.depth || 0)+1}, '', '#' + id);
    travel(id);
  }

  function sourceLink(label:any,  href:any):any {
    const a = element('a', label);
    a.href = href;
    if(embedded && !href.startsWith('mapa.html'))a.target='_top';
    return a;
  }

  function showSources(node) {
    const content = document.querySelector('#evidence-content');
    document.querySelector('#evidence-title').textContent = node.title;
    content.replaceChildren(element('p', node.context));
    for (const source of node.sources) {
      const a = sourceLink(source.name + ' ↗', source.url);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      content.append(a);
    }
    if (node.chart) {
      content.append(element('h3',node.chart.title));
      const data = document.createElement('ul');
      for (const row of node.rows) data.append(element('li', row.label + ' · ' + row.value.toLocaleString('pt-BR') + '%'));
      content.append(data,element('p',node.chart.note));
    }
    if (node.effect) content.append(element('p','+' + node.effect.value + ' ' + node.effect.label + ' · ' + node.effect.caption),element('p',node.effect.note));
    if (node.chronicle) content.append(sourceLink('Ler este marco no Fio da História →',node.chronicle));
    if (node.id === 'vozes' || node.id === 'vozes-evidencia') content.append(element('p','Referência cultural: Racionais MC’s, Capítulo 4, Versículo 3, álbum Sobrevivendo no Inferno (1997).'));
    if (topic && node.chronicle && node.id !== topic.step.id && !node.id.endsWith('-evidencia')) content.append(sourceLink('Explorar o mapa deste marco →','mapa.html?marco='+node.id));
    if (node.id === 'abolicao') {
      content.append(element('h3', 'Continuar no fio da história'));
      for (const {label, theme, step} of abolition.timelineLinks) {
        content.append(sourceLink(label + ' · ' + step.date, 'historia.html#' + theme + '/' + step.id));
      }
    }
    const catalogId=window.LastroCatalog.catalogId(node.id.replace(/-evidencia$/,''));
    if(window.LastroCatalog.nodes.some(n=>n.id===catalogId))content.append(sourceLink('Consultar no acervo →','explorar.html#'+catalogId));
    const related=window.LastroCatalog.neighbors(catalogId).filter(e=>window.LastroCatalog.historicalMap.some(n=>n.id===e.id));
    if(topic&&related.length){content.append(element('h3','Outros registros históricos'));for(const e of related){const record=window.LastroCatalog.historicalMap.find(n=>n.id===e.id);content.append(sourceLink(record.title+' · '+e.relation+' →','mapa.html#'+record.id));}}
    if(node.id==='territorios-quilombolas'||node.id==='quilombolas-pernambuco'){const other=node.id==='territorios-quilombolas'?'quilombolas-pernambuco':'territorios-quilombolas';const compare=sourceLink('Comparar com '+(other==='quilombolas-pernambuco'?'Pernambuco':'Brasil')+' →','mapa.html#'+other);compare.addEventListener('click',event=>{if(topic||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();(document.querySelector('#evidence') as HTMLDialogElement).close();navigate(other)});content.append(compare);}
    const actions=window.LastroFuture.related(catalogId);
    if(actions.length){content.append(element('h3','A história continua'));for(const item of actions){const a=sourceLink(item.title+' →','futuro.html#'+item.id);a.target='_top';content.append(a);const relation=item.relations.find(([id])=>id===catalogId);content.append(element('p',relation[1]));}}
    const portraits={
      'jose-do-patrocinio':['Retrato publicado em História da Literatura Brasileira (1916), de José Veríssimo. Domínio público; Wikimedia Commons.','https://commons.wikimedia.org/wiki/File:Jos%C3%A9_do_Patroc%C3%ADnio.jpg'],
      'luiz-gama':['Retrato do acervo do Arquivo Nacional; domínio público conforme ficha do Wikimedia Commons.','https://commons.wikimedia.org/wiki/File:Luiz_Gama_perfil.jpg']
    };
    if(portraits[node.id]){const [credit,url]=portraits[node.id];content.append(element('h3','Retrato documental'),element('p',credit));const photo=sourceLink('Consultar fotografia e ficha de crédito ↗',url);photo.target='_blank';photo.rel='noopener noreferrer';content.append(photo);}
    else if(node.kind==='person'&&!node.art)content.append(element('small','Identificação tipográfica; retrato documental ainda não curado.'));
    if (node.art) content.append(element('small', 'Gravuras ilustrativas do protótipo; não são fotografias documentais.'));
    (document.querySelector('#evidence') as HTMLDialogElement).showModal();
  }

  for (const marker of document.querySelectorAll<any>('[data-period]')) {
    marker.addEventListener('click', () => navigate(marker.dataset.period));
  }
  arrive(current, focus);
    return {
      topicId: topic?.step.id,
      restore: () => travel(readLocation()),
      dispose: () => {
        cancelAnimationFrame(animation);
        cancelAnimationFrame(threadAnimation);
        window.removeEventListener('resize',onResize);
        camera.dispose();
      }
    };
}

async function changeScene(direction) {
  const token = ++sequence;
  switching = true;
  const oldHeight = viewport.offsetHeight;
  scene.dispose();
  // As duas vistas viajam juntas, na mesma faixa, sem recarregar o documento.
  const layers = [...viewport.querySelectorAll('.moving-scene')];
  if (layers.length) {
    viewport.append(...layers[layers.length-1].childNodes);
    layers.forEach(layer => layer.remove());
  }
  const outgoing = document.createElement('div');
  outgoing.className = 'moving-scene';
  outgoing.inert = true;
  outgoing.setAttribute('aria-hidden', 'true');
  outgoing.append(...viewport.childNodes);
  outgoing.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
  // Conservar o estilo do mundo antigo mesmo depois de remover os IDs.
  outgoing.firstElementChild.classList.add('outgoing-world');
  viewport.innerHTML = template;
  document.querySelector('.periods').innerHTML = periodsTemplate;
  scene = mount(true);
  depth = history.state?.depth || 0;
  lastDirection = history.state?.direction || 1;
  viewport.style.removeProperty('min-height');
  viewport.style.removeProperty('flex');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    switching = false;
    return;
  }
  viewport.style.minHeight = oldHeight + 'px';
  viewport.style.flex = '0 0 ' + oldHeight + 'px';
  const incoming = document.createElement('div');
  incoming.className = 'moving-scene';
  incoming.append(...viewport.childNodes);
  viewport.append(outgoing, incoming);
  const distance = direction * viewport.clientWidth;
  const options = {duration:780, easing:'cubic-bezier(.4,0,.18,1)', fill:'both'};
  const slide = (layer, start, end) => layer.animate([
    {transform:'translateX('+start+'px)'}, {transform:'translateX('+end+'px)'}
  ], options);
  const motion = [slide(outgoing,0,-distance), slide(incoming,distance,0)];
  await Promise.allSettled(motion.map(animation => animation.finished));
  if (token !== sequence) return;
  outgoing.remove();
  viewport.append(...incoming.childNodes);
  incoming.remove();
  viewport.style.removeProperty('min-height');
  viewport.style.removeProperty('flex');
  switching = false;
  viewport.querySelector('.current')?.focus({preventScroll:true});
}

window.addEventListener('popstate', () => {
  const nextId = new URLSearchParams(location.search).get('marco');
  if (nextId !== scene.topicId && (nextId || scene.topicId)) {
    const nextDepth = history.state?.depth || 0;
    changeScene(nextDepth < depth ? -lastDirection : history.state?.direction || 1);
  } else {
    depth = history.state?.depth || 0;
    scene.restore();
  }
});
