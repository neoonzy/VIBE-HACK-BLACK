const C=require('../catalog.js');
const assert=require('node:assert/strict');
const ids=new Set(C.nodes.map(n=>n.id)),metrics=new Set(C.metrics.map(m=>m.id));
assert.equal(ids.size,C.nodes.length);assert.equal(metrics.size,C.metrics.length);
for(const n of C.nodes){assert.ok(n.title&&n.summary&&n.note);for(const s of n.sources)assert.ok(C.sources[s]);for(const m of n.metrics||[])assert.ok(metrics.has(m));}
for(const m of C.metrics){assert.ok(m.value>=0&&m.value<=100);assert.ok(m.population&&C.sources[m.source]);}
for(const [a,b,r] of C.edges){assert.ok(ids.has(a)&&ids.has(b)&&a!==b&&r);assert.ok(C.neighbors(a).some(n=>n.id===b&&n.relation===r));assert.ok(C.neighbors(b).some(n=>n.id===a));}
for(const [topic,route] of Object.entries(C.routes)){assert.equal(route.length,5);assert.equal(new Set(route).size,5);assert.ok(route.every(id=>C.nodes.find(n=>n.id===id).topic===topic));}
assert.ok(C.search('COTAS','educacao').some(n=>n.id==='cotas'));
assert.deepEqual(C.search('justiça'),C.search('JUSTICA'));
assert.ok(C.search('tráfico','justica').some(n=>n.id==='lei-drogas'));
assert.equal(C.search('cotas','justica').length,0);
assert.equal(C.search('zzzzzz').length,0);
assert.equal(C.search('').length,C.nodes.length);
assert.equal(C.search('lei cotas','educacao').some(n=>n.id==='cotas'),true);
assert.deepEqual(C.educationSeries.map(m=>m.value),[34,47.6,51]);
console.log('OK: catálogo, fontes, indicadores, relações, percursos, busca e regressão da série educacional.');
