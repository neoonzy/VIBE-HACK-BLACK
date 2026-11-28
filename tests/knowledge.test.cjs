const assert=require('node:assert/strict'),C=require('../catalog.js'),D=require('../timeline-data.js'),T=require('../thread-model.js');
assert.equal(C.historicalMap.length,5);
const byId=new Map(C.nodes.map(n=>[n.id,n]));
for(const m of C.historicalMap){assert.ok(byId.has(m.id));assert.equal(byId.get(m.id).mapHref,'mapa.html#'+m.id);assert.ok(m.sources.every(s=>C.sources[s]));}
for(const [a,b,label] of C.mapEdges){assert.ok(C.historicalMap.some(n=>n.id===a)&&C.historicalMap.some(n=>n.id===b)&&label);assert.ok(C.neighbors(a).some(n=>n.id===b));}
for(const [theme,steps] of Object.entries(D.routes))for(const s of steps)assert.ok(byId.get(C.catalogId(s.id)).timelineRefs.some(r=>r.theme===theme&&r.id===s.id));
assert.equal(C.search('territorios quilombolas')[0].id,'territorios-quilombolas');
assert.equal(C.search('jose do patrocinio')[0].id,'jose-do-patrocinio');
assert.deepEqual(C.educationSeries.map(x=>x.value),D.charts.composition.rows.map(x=>x.value));
const q=D.charts.quilombolas.rows;assert.equal(q[0].value,12.61);assert.equal(q[1].value,87.39);assert.equal(q.reduce((sum,r)=>sum+r.value,0),100);
assert.equal(C.metrics.find(m=>m.id==='quilombo-dentro').value,q[0].value);
assert.equal(C.metrics.find(m=>m.id==='concl-cota').value,D.charts.completion.rows[0].value);
console.log('OK: cinco registros, aliases dos vinte marcos, relações e indicadores compartilhados.');
