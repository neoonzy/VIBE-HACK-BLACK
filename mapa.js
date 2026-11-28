import * as abolition from './mapa-dados.js';
import {topicMap} from './mapas-topicos.js';

const topic = topicMap(new URLSearchParams(location.search).get('marco'), abolition.nodes);
const {nodes, edges, questions} = topic || abolition;
if (topic) {
  const title = (topic.theme === 'educacao' ? 'Educação' : 'Justiça') + ' · ' + topic.center.title;
  document.title = title + ' — LASTRO';
  const heading = document.querySelector('h1');
  heading.className = 'topic-title';
  heading.textContent = title;
  document.querySelector('.chronicle').href = topic.center.chronicle;
  const periodsBar = document.querySelector('.periods');
  periodsBar.replaceChildren();
  periodsBar.setAttribute('aria-label', 'Marcos do percurso');
  for (const i of [topic.index-1, topic.index, topic.index+1]) {
    const step = topic.route[i];
    if (!step) continue;
    const a = sourceLink(step.date, 'mapa.html?marco=' + step.id);
    a.dataset.map = step.id;
    a.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (neighbors.get(current).includes(step.id)) {
        event.preventDefault();
        navigate(step.id);
      }
    });
    a.setAttribute('aria-label', step.date + ' · ' + step.title);
    if (i === topic.index) a.setAttribute('aria-current','step');
    periodsBar.append(a);
  }
}

const world = document.querySelector('#world');
const tracks = document.querySelector('#tracks');
const routes = document.querySelector('#routes');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const byId = new Map(nodes.map(node => [node.id, node]));
const cards = new Map();
const paths = new Map();
const neighbors = new Map(nodes.map(node => [node.id, []]));
let current = readLocation();
let animation = 0;
let target = null;
function isMapGate(id) {
  return Boolean(topic && byId.get(id)?.mapId && id !== topic.step.id);
}

function destinationLabel(id) {
  const node = byId.get(id);
  return node.mapDate + ' · ' + (node.routeName === 'educacao' ? 'Educação' : 'Justiça');
}


function readLocation() {
  return byId.has(location.hash.slice(1)) ? location.hash.slice(1) : nodes[0].id;
}

function element(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}

for (const [from, to, cx, cy] of edges) {
  const a = byId.get(from);
  const b = byId.get(to);
  const path = document.createElementNS(tracks.namespaceURI, 'path');
  path.setAttribute('d', `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`);
  path.setAttribute('class', 'rail');
  tracks.append(path);
  const lights = path.cloneNode();
  lights.setAttribute('class', 'pulse');
  tracks.append(lights);
  if (isMapGate(from) || isMapGate(to)) {
    path.classList.add('map-thread');
    const hit = path.cloneNode();
    hit.setAttribute('class','thread-hit');
    hit.addEventListener('click', () => {
      if (current === from) navigate(to);
      else if (current === to && !target) navigate(from);
    });
    tracks.append(hit);
  }
  paths.set(from + '/' + to, {path, reverse:false});
  paths.set(to + '/' + from, {path, reverse:true});
  neighbors.get(from).push(to);
  neighbors.get(to).push(from);
}

for (const node of nodes) {
  const card = document.createElement('article');
  card.className = node.kind === 'person' ? 'node person' : 'node';
  card.style.left = node.x + 'px';
  card.style.top = node.y + 'px';
  if (node.art) {
    const img = document.createElement('img');
    img.alt = '';
    img.src = 'assets/mapa/' + node.art + '.webp';
    card.append(img);
  }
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
      if (current !== node.id && neighbors.get(current).includes(node.id)) {
        event.preventDefault();
        navigate(node.id);
      }
    });
    caption.append(gate);
  }
  card.append(caption);
  world.append(card);
  cards.set(node.id, card);
  card.addEventListener('click', () => {
    if (neighbors.get(current).includes(node.id)) navigate(node.id);
  });
}

function positionCamera(point, zoom = 1) {
  world.style.transform = `scale(${zoom}) translate(${-point.x}px, ${-point.y}px)`;
}

// Projeta as conexões na faixa das abas. Os pontos de chegada acompanham
// a posição real de cada data quando a largura ou o tamanho do texto muda.
const viewport = document.querySelector('#viewport');
const tabThreads = document.createElementNS(tracks.namespaceURI, 'svg');
tabThreads.classList.add('tab-threads');
tabThreads.setAttribute('aria-hidden','true');
viewport.prepend(tabThreads);
function drawTabThreads() {
  tabThreads.replaceChildren();
  if (!topic || target || current !== topic.step.id) return;
  const frame = viewport.getBoundingClientRect();
  const card = cards.get(current).getBoundingClientRect();
  const x = card.left + card.width/2 - frame.left;
  const y = card.top - frame.top;
  for (const tab of document.querySelectorAll('.periods a[data-map]')) {
    if (!neighbors.get(current).includes(tab.dataset.map)) continue;
    const rect = tab.getBoundingClientRect();
    const end = rect.left + rect.width/2 - frame.left;
    const line = document.createElementNS(tracks.namespaceURI,'path');
    line.setAttribute('d', `M ${x} ${y} C ${x} ${y*.5} ${end} ${y*.65} ${end} 0`);
    line.setAttribute('class','tab-line');
    const hit = line.cloneNode();
    hit.setAttribute('class','thread-hit');
    hit.addEventListener('click', () => navigate(tab.dataset.map));
    tabThreads.append(line,hit);
  }
}
new ResizeObserver(drawTabThreads).observe(viewport);

function arrive(id, focus) {
  current = id;
  target = null;
  animation = 0;
  positionCamera(byId.get(id));
  for (const [key, card] of cards) {
    card.classList.toggle('current', key === id);
    card.classList.toggle('connected', neighbors.get(id).includes(key));
    card.querySelector('.source').hidden = key !== id;
    const link = card.querySelector('.gate-link');
    if (link) link.tabIndex = key === id ? 0 : -1;
    card.inert = key !== id && !neighbors.get(id).includes(key);
    // A navegação equivalente por teclado e leitor de tela fica fora do canvas.
    card.setAttribute('aria-hidden', String(key !== id));
  }
  const period = abolition.periods.includes(id) ? id : 'abolicao';
  for (const marker of document.querySelectorAll('[data-period]')) {
    marker.setAttribute('aria-current', marker.dataset.period === period ? 'step' : 'false');
  }
  routes.replaceChildren();
  for (const key of neighbors.get(id)) {
    const button = element('button', '');
    button.type = 'button';
    const relation = topic?.relations.get(id + '/' + key) || questions[key];
    button.append(element('small', relation), element('strong', byId.get(key).title + ' →'));
    if (isMapGate(key)) {
      button.className = 'route-gate';
      button.append(element('span','Seguir fio até ' + destinationLabel(key)));
    }
    button.addEventListener('click', () => navigate(key));
    routes.append(button);
  }
  const active = cards.get(id);
  active.tabIndex = -1;
  drawTabThreads();
  if (focus) active.focus({preventScroll:true});
  document.querySelector('#status').textContent = 'Você está em ' + byId.get(id).title;
}

function travel(id, focus = true, cross = false) {
  function finish() {
    if (cross) {
      target = id;
      positionCamera(byId.get(id));
      location.assign('mapa.html?marco=' + id);
    } else {
      arrive(id, focus);
    }
  }
  cancelAnimationFrame(animation);
  const edge = paths.get(current + '/' + id);
  if (!edge || reduced.matches) {
    finish();
    return;
  }
  target = id;
  tabThreads.replaceChildren();
  const length = edge.path.getTotalLength();
  const start = performance.now();
  function step(now) {
    const t = Math.min(1, (now - start) / 1050);
    if (t === 1 || reduced.matches) {
      finish();
      return;
    }
    const progress = t * t * (3 - 2 * t);
    const distance = length * (edge.reverse ? 1 - progress : progress);
    positionCamera(edge.path.getPointAtLength(distance), 1 - .18 * Math.sin(Math.PI * progress));
    animation = requestAnimationFrame(step);
  }
  animation = requestAnimationFrame(step);
}

function navigate(id) {
  if (target || id === current) return;
  const cross = isMapGate(id);
  if (!cross) history.pushState(null, '', '#' + id);
  travel(id, true, cross);
}

window.addEventListener('pageshow', event => {
  if (event.persisted) {
    cancelAnimationFrame(animation);
    arrive(readLocation(), true);
  }
});
window.addEventListener('hashchange', () => {
  const destination = readLocation();
  if (target) {
    cancelAnimationFrame(animation);
    arrive(destination, true);
  } else {
    travel(destination);
  }
});
function sourceLink(label, href) {
  const a = element('a', label);
  a.href = href;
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
  if (node.art) content.append(element('small', 'Gravuras ilustrativas do protótipo.'));
  document.querySelector('#evidence').showModal();
}

for (const marker of document.querySelectorAll('[data-period]')) {
  marker.addEventListener('click', () => navigate(marker.dataset.period));
}
arrive(current, false);
