const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname,'../mapa-camera.js'),'utf8');
const createMapCamera = vm.runInNewContext(source.replace(/^export /gm,'')+'\ncreateMapCamera');
const listeners = new Map();
const viewport = {
  clientWidth:1280,clientHeight:700,
  addEventListener(type,handler){listeners.set(type,handler)},
  removeEventListener(type){listeners.delete(type)},
  getBoundingClientRect(){return {left:0,top:0,width:this.clientWidth,height:this.clientHeight}}
};
const world = {style:{}};
const nodes = [
  {id:'antes',x:400,y:280},
  {id:'centro',x:720,y:530},
  {id:'depois',x:1040,y:780}
];
const camera = createMapCamera(viewport,world,nodes);
camera.frame('centro');
const framed = camera.get();
assert.ok(framed.zoom > .3 && framed.zoom <= 1.08);
for(const node of nodes) {
  const sx=viewport.clientWidth/2+(node.x-framed.x)*framed.zoom;
  const sy=viewport.clientHeight/2+(node.y-framed.y)*framed.zoom;
  assert.ok(sx>0 && sx<viewport.clientWidth,node.id+' deve aparecer no enquadramento');
  assert.ok(sy>0 && sy<viewport.clientHeight,node.id+' deve aparecer no enquadramento');
}
assert.ok(world.style.transform.includes('scale('));
const anchor = {x:910,y:260};
function worldPoint(s){return {x:s.x+(anchor.x-viewport.clientWidth/2)/s.zoom,y:s.y+(anchor.y-viewport.clientHeight/2)/s.zoom}}
const before=worldPoint(camera.get());
camera.zoomAt(1.4,anchor.x,anchor.y);
const after=worldPoint(camera.get());
assert.ok(Math.abs(before.x-after.x)<1e-8 && Math.abs(before.y-after.y)<1e-8,'zoom não deve deslocar ponto ancorado');
const panned=camera.get();
camera.pan(80,-20);
assert.ok(Math.abs(camera.get().x-(panned.x-80/panned.zoom))<1e-8);
assert.ok(camera.hasManualPosition());
camera.frame('centro');
assert.equal(camera.hasManualPosition(),false);
assert.ok(listeners.has('wheel') && listeners.has('pointermove'));
camera.dispose();
assert.ok(!listeners.has('wheel') && !listeners.has('pointermove'));
console.log('OK: enquadramento, zoom ancorado, pan e limpeza dos eventos.');
