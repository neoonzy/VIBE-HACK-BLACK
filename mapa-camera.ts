// Câmera do mapa: enquadramento, zoom ancorado e navegação por arraste/toque.
export function createMapCamera(viewport:any, world:any, nodes:any[], onMove:any = () => {}) {
  const byId = new Map(nodes.map(node => [node.id, node]));
  const state = {x:nodes[0].x, y:nodes[0].y, zoom:1};
  const pointers = new Map();
  let lastPinchDistance = 0;
  let userMoved = false;
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

  function paint() {
    world.style.transform = `scale(${state.zoom}) translate(${-state.x}px, ${-state.y}px)`;
    onMove({...state});
  }

  function set(point, zoom = state.zoom) {
    state.x = point.x;
    state.y = point.y;
    state.zoom = clamp(zoom, .24, 1.8);
    paint();
  }

  function frameState(activeId, ids = nodes.map(node => node.id)) {
    const selected = ids.map(id => byId.get(id)).filter(Boolean);
    if (!selected.length) return {...state};
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const node of selected) {
      const selectedCard = node.id === activeId;
      const halfWidth = selectedCard ? 140 : 98;
      const halfHeight = selectedCard ? 162 : node.kind === 'person' ? 110 : 104;
      minX = Math.min(minX, node.x - halfWidth);
      maxX = Math.max(maxX, node.x + halfWidth);
      minY = Math.min(minY, node.y - halfHeight);
      maxY = Math.max(maxY, node.y + halfHeight);
    }
    const paddingX = clamp(viewport.clientWidth * .075, 30, 86);
    const paddingY = clamp(viewport.clientHeight * .07, 28, 62);
    const availableWidth = Math.max(1, viewport.clientWidth - 2 * paddingX);
    const availableHeight = Math.max(1, viewport.clientHeight - 2 * paddingY);
    const fit = Math.min(1.08, availableWidth / Math.max(1, maxX - minX), availableHeight / Math.max(1, maxY - minY));
    // Em telas pequenas, preservar a leitura: o usuário pode arrastar para ver as bordas.
    const zoom = Math.max(viewport.clientWidth < 620 ? .5 : .62, fit);
    return {x:(minX + maxX)/2, y:(minY + maxY)/2, zoom:clamp(zoom, .24, 1.08)};
  }

  function frame(activeId, ids) {
    userMoved = false;
    const next = frameState(activeId, ids);
    set(next, next.zoom);
  }

  function pan(dx, dy) {
    state.x -= dx / state.zoom;
    state.y -= dy / state.zoom;
    userMoved = true;
    paint();
  }

  function zoomAt(factor, clientX, clientY) {
    const bounds = viewport.getBoundingClientRect();
    const sx = clientX - bounds.left - bounds.width / 2;
    const sy = clientY - bounds.top - bounds.height / 2;
    const nextZoom = clamp(state.zoom * factor, .24, 1.8);
    const worldX = state.x + sx / state.zoom;
    const worldY = state.y + sy / state.zoom;
    state.x = worldX - sx / nextZoom;
    state.y = worldY - sy / nextZoom;
    state.zoom = nextZoom;
    userMoved = true;
    paint();
  }

  function zoomCenter(factor) {
    const bounds = viewport.getBoundingClientRect();
    zoomAt(factor, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
  }

  function canPan(event) {
    if (viewport.dataset?.gestures==='off') return false;
    if (event.pointerType === 'mouse' && event.button !== 0) return false;
    return !event.target.closest('.node, .side-thread, #map-tools, .thread-hit, button, a');
  }

  function onPointerDown(event) {
    if (!canPan(event)) return;
    pointers.set(event.pointerId, {x:event.clientX, y:event.clientY});
    viewport.setPointerCapture(event.pointerId);
    if (pointers.size !== 2) lastPinchDistance = 0;
  }

  function onPointerMove(event) {
    if (!pointers.has(event.pointerId)) return;
    const previous = pointers.get(event.pointerId);
    pointers.set(event.pointerId, {x:event.clientX, y:event.clientY});
    if (pointers.size === 2) {
      const [a,b] = [...pointers.values()];
      const distance = Math.hypot(a.x-b.x,a.y-b.y);
      if (lastPinchDistance) zoomAt(distance / lastPinchDistance,(a.x+b.x)/2,(a.y+b.y)/2);
      lastPinchDistance = distance;
      return;
    }
    pan(event.clientX-previous.x,event.clientY-previous.y);
  }

  function onPointerEnd(event) {
    pointers.delete(event.pointerId);
    lastPinchDistance = 0;
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
  }

  function onWheel(event) {
    if (viewport.dataset?.gestures==='off' || event.target.closest('#map-tools')) return;
    event.preventDefault();
    zoomAt(Math.exp(-event.deltaY * .0012),event.clientX,event.clientY);
  }

  viewport.addEventListener('pointerdown',onPointerDown);
  viewport.addEventListener('pointermove',onPointerMove);
  viewport.addEventListener('pointerup',onPointerEnd);
  viewport.addEventListener('pointercancel',onPointerEnd);
  viewport.addEventListener('wheel',onWheel,{passive:false});
  return {
    set,frame,frameState,pan,zoomAt,zoomCenter,
    get:() => ({...state}),
    hasManualPosition:() => userMoved,
    dispose() {
      viewport.removeEventListener('pointerdown',onPointerDown);
      viewport.removeEventListener('pointermove',onPointerMove);
      viewport.removeEventListener('pointerup',onPointerEnd);
      viewport.removeEventListener('pointercancel',onPointerEnd);
      viewport.removeEventListener('wheel',onWheel);
      pointers.clear();
    }
  };
}
