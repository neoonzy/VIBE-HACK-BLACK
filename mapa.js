import {nodes, edges, periods, questions, timelineLinks} from './mapa-dados.js';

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
  } else {
    const bar = document.createElement('div');
    bar.className = 'measure';
    card.append(bar);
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

function arrive(id, focus) {
  current = id;
  target = null;
  animation = 0;
  positionCamera(byId.get(id));
  for (const [key, card] of cards) {
    card.classList.toggle('current', key === id);
    card.classList.toggle('connected', neighbors.get(id).includes(key));
    card.querySelector('.source').hidden = key !== id;
    card.inert = key !== id && !neighbors.get(id).includes(key);
    // A navegação equivalente por teclado e leitor de tela fica fora do canvas.
    card.setAttribute('aria-hidden', String(key !== id));
  }
  const period = periods.includes(id) ? id : 'abolicao';
  for (const marker of document.querySelectorAll('[data-period]')) {
    marker.setAttribute('aria-current', marker.dataset.period === period ? 'step' : 'false');
  }
  routes.replaceChildren();
  for (const key of neighbors.get(id)) {
    const button = element('button', '');
    button.type = 'button';
    button.append(element('small', questions[key]), element('strong', byId.get(key).title + ' →'));
    button.addEventListener('click', () => navigate(key));
    routes.append(button);
  }
  const active = cards.get(id);
  active.tabIndex = -1;
  if (focus) active.focus({preventScroll:true});
  document.querySelector('#status').textContent = 'Você está em ' + byId.get(id).title;
}

function travel(id, focus = true) {
  cancelAnimationFrame(animation);
  const edge = paths.get(current + '/' + id);
  if (!edge || reduced.matches) {
    arrive(id, focus);
    return;
  }
  target = id;
  const length = edge.path.getTotalLength();
  const start = performance.now();
  function step(now) {
    const t = Math.min(1, (now - start) / 1050);
    if (t === 1 || reduced.matches) {
      arrive(id, focus);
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
  history.pushState(null, '', '#' + id);
  travel(id);
}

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
  if (node.id === 'abolicao') {
    content.append(element('h3', 'Continuar no fio da história'));
    for (const {label, theme, step} of timelineLinks) {
      content.append(sourceLink(label + ' · ' + step.date, 'historia.html#' + theme + '/' + step.id));
    }
  }
  content.append(element('small', 'Gravuras ilustrativas do protótipo.'));
  document.querySelector('#evidence').showModal();
}

for (const marker of document.querySelectorAll('[data-period]')) {
  marker.addEventListener('click', () => navigate(marker.dataset.period));
}
arrive(current, false);
