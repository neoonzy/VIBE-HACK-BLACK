const assert=require('node:assert/strict'),C=require('../catalog.js'),D=require('../timeline-data.js'),T=require('../thread-model.js');
assert.equal(C.historicalMap.length,33);
const byId=new Map(C.nodes.map(n=>[n.id,n]));
for(const m of C.historicalMap){assert.ok(byId.has(m.id));assert.equal(byId.get(m.id).mapHref,'mapa.html#'+m.id);assert.ok(m.sources.every(s=>C.sources[s]));}
for(const [a,b,label] of C.mapEdges){assert.ok(C.historicalMap.some(n=>n.id===a)&&C.historicalMap.some(n=>n.id===b)&&label);assert.ok(C.neighbors(a).some(n=>n.id===b));}
for(const [theme,steps] of Object.entries(D.routes))for(const s of steps)assert.ok(byId.get(C.catalogId(s.id)).timelineRefs.some(r=>r.theme===theme&&r.id===s.id));
assert.ok(C.search('territorios quilombolas').some(n=>n.id==='territorios-quilombolas'));
assert.equal(C.search('jose do patrocinio')[0].id,'jose-do-patrocinio');
assert.deepEqual(C.educationSeries.map(x=>x.value),D.charts.composition.rows.map(x=>x.value));
const q=D.charts.quilombolas.rows;assert.equal(q[0].value,12.61);assert.equal(q[1].value,87.39);assert.equal(q.reduce((sum,r)=>sum+r.value,0),100);
assert.equal(C.metrics.find(m=>m.id==='quilombo-dentro').value,q[0].value);
assert.equal(C.metrics.find(m=>m.id==='concl-cota').value,D.charts.completion.rows[0].value);
assert.equal(C.historicalMap.filter(n=>n.kind==='Personalidade').length,14);
for(const n of C.historicalMap){assert.ok(C.neighbors(n.id).length>0);assert.ok(n.sources.length>0);}
const pe=D.charts.quilombolasPE.rows;
assert.equal(pe[0].value,8.58);assert.equal(pe[1].value,91.42);assert.ok(Math.abs(pe[0].value+pe[1].value-100)<1e-9);
assert.equal(C.metrics.find(m=>m.id==='quilombo-pe-dentro').value,pe[0].value);
assert.ok(C.search('maria firmina').some(n=>n.id==='maria-firmina'));
assert.ok(C.search('lelia gonzalez').some(n=>n.id==='lelia-gonzalez'));
for(const id of ["dona-santa","badia","nana-vasconcelos","lia-itamaraca","mestre-salustiano","ciranda-nordeste","maracatu-baque-solto","patrimonio-vivo-pe","museu-abolicao-recife","imprensa-negra-pe","conceicao-crioulas","castainho"]){const n=byId.get(id);assert.ok(n&&n.region==='PE'&&n.sources.length&&n.mapHref==='mapa.html#'+id);}
assert.ok(C.search('lia itamaraca').some(n=>n.id==='lia-itamaraca'));
assert.ok(C.search('conceicao crioulas').some(n=>n.id==='conceicao-crioulas'));
console.log('OK: expansão pernambucana, 33 registros no mapa, fontes, aliases, relações e indicadores.');
