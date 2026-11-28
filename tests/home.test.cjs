const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const C=require('../catalog.js'),D=require('../timeline-data.js'),T=require('../thread-model.js');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const A=vm.runInNewContext(read('mapa-dados.js').replace(/^export /gm,'')+'\n;({groups,nodes})',{window:{LastroCatalog:C,LastroTimeline:D,LastroThread:T}});
const api=vm.runInNewContext(read('home-model.js').replace(/^export /gm,'')+'\n;({mapPageHref,embeddedSelection})');
const frame={},origin='https://lastro.example';
for(const n of A.nodes){
 const event={source:frame,origin,data:{type:'lastro:map-selection',id:n.id}};
 const selected=api.embeddedSelection(event,frame,origin,A.nodes);
 assert.equal(selected.id,n.id);assert.equal(selected.href,'mapa.html#'+n.id);
 assert.equal(api.embeddedSelection({...event,origin:'https://other.example'},frame,origin,A.nodes),null);
 assert.equal(api.embeddedSelection({...event,source:{}},frame,origin,A.nodes),null);
}
assert.equal(api.embeddedSelection({source:frame,origin,data:{type:'lastro:map-selection',id:'missing'}},frame,origin,A.nodes),null);
assert.ok(read('index.html').includes('src="mapa.html?embed=1#escravidao-resistencia"'));
assert.ok(read('mapa.js').includes("type:'lastro:map-selection'"));
assert.ok(read('mapa-camera.js').includes("viewport.dataset?.gestures==='off'"));
console.log('OK: mapa compartilhado, seleção validada, origem e links profundos.');
