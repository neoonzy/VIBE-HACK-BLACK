const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const C=require('../catalog.js'),D=require('../timeline-data.js'),T=require('../thread-model.js');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8').replace(/^export /gm,'');
const A=vm.runInNewContext(read('mapa-dados.js')+'\n;({groups,nodes,edges,relations})',{window:{LastroCatalog:C,LastroTimeline:D,LastroThread:T}});
const create=vm.runInNewContext(read('home-model.js')+'\n;createHomeModel');
const m=create(A.groups,A.nodes,C.mapEdges,A.relations);
assert.equal(m.counts.records,C.historicalMap.length);
assert.equal(m.counts.people,C.historicalMap.filter(n=>n.kind==='Personalidade').length);
assert.equal(m.counts.groups,A.groups.length);
for(const group of A.groups){
 for(const id of group.ids){
  const view=m.graph(group.id,id);assert.equal(view.selected.id,id);assert.equal(view.items.length,group.ids.length);assert.equal(view.items.filter(n=>n.selected).length,1);
  assert.equal(m.groupFor(id).id,group.id);assert.equal(m.href(id),'mapa.html#'+id);
  for(const e of view.links)assert.ok(group.ids.includes(e.a)&&group.ids.includes(e.b)&&!e.path.includes('NaN'));
  for(const r of view.related)assert.ok(m.groupFor(r.id)&&r.label);
  assert.equal(view.related.length,C.mapEdges.filter(e=>e[0]===id||e[1]===id).length);
 }
}
assert.equal(m.graph('invalid','invalid').selected.id,A.groups[0].id);
console.log('OK: projeção do mapa na home, núcleos, seleção, conexões e links diretos.');
