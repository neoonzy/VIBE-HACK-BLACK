import * as abolition from './mapa-dados.js';
import {topicMap} from './mapas-topicos.js';

const viewport = document.querySelector('#viewport');
const template = viewport.innerHTML;
const periodsTemplate = document.querySelector('.periods').innerHTML;
let switching = false;
let scene = mount(false);
let depth = history.state?.depth || 0;
let sequence = 0;
let lastDirection = history.state?.direction || 1;

function mount(focus) {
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
        if (step.id !== topic.step.id) {
          event.preventDefault();
          if (byId.has(step.id)) navigate(step.id);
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

  function drawSideThreads() {
    viewport.querySelectorAll('.side-thread').forEach(line => line.remove());
    if (!topic || current !== topic.step.id) return;
    for (const direction of [-1, 1]) {
      const next = topic.route[topic.index + direction];
      if (!next) continue;
      const button = element('button', direction > 0 ? '→' : '←');
      button.className = 'side-thread ' + (direction > 0 ? 'forward' : 'backward');
      button.style.setProperty('--half-card', cards.get(current).offsetWidth / 2 + 'px');
      button.setAttribute('aria-label', 'Seguir o fio até ' + next.date + ' · ' + next.title);
      button.title = button.getAttribute('aria-label');
      button.addEventListener('click', () => navigate(next.id));
      viewport.append(button);
    }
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
    drawSideThreads();
    if (focus) active.focus({preventScroll:true});
    document.querySelector('#status').textContent = 'Você está em ' + byId.get(id).title;
  }

  function travel(id, focus = true) {
    function finish() {
      arrive(id, focus);
    }
    cancelAnimationFrame(animation);
    const edge = paths.get(current + '/' + id);
    if (!edge || reduced.matches) {
      finish();
      return;
    }
    target = id;
    viewport.querySelectorAll('.side-thread').forEach(line => line.remove());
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
    if (switching) return;
    if (isMapGate(id)) {
      const next = byId.get(id);
      const nextIndex = topic.route.findIndex(step => step.id === id);
      const dir = nextIndex >= 0 ? Math.sign(nextIndex - topic.index) : 1;
      history.pushState({depth:(history.state?.depth || 0)+1, direction:dir}, '', 'mapa.html?marco=' + next.mapId);
      changeScene(dir);
      return;
    }
    history.pushState({depth:(history.state?.depth || 0)+1}, '', '#' + id);
    travel(id);
  }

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
  arrive(current, focus);
    return {
      topicId: topic?.step.id,
      restore: () => travel(readLocation()),
      dispose: () => cancelAnimationFrame(animation)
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
