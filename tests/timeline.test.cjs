const D=require('../timeline-data.js');
const assert=require('node:assert/strict');
const ids=new Set();
for(const steps of Object.values(D.routes)){
 assert.ok(steps.length>5);
 for(let i=0;i<steps.length;i++){const s=steps[i];assert.ok(!ids.has(s.id));ids.add(s.id);assert.ok(D.phases[s.phase]&&s.bridge&&s.body);assert.ok(i===0||s.year>=steps[i-1].year);for(const id of s.sources)assert.ok(D.sources[id]);if(s.chart){assert.ok(D.charts[s.chart]);const rows=D.visibleRows(s);assert.ok(rows.length>0);assert.ok(rows.every(r=>r.value>=0&&r.value<=100));if(s.limitYear)assert.ok(rows.every(r=>r.year<=s.limitYear));}}
}
const edu=D.routes.educacao,justice=D.routes.justica;
assert.deepEqual(D.visibleRows(edu.find(s=>s.id==='base')).map(r=>r.value),[34]);
assert.deepEqual(D.visibleRows(edu.find(s=>s.id==='primeiro')).map(r=>r.value),[34,47.6]);
assert.deepEqual(D.visibleRows(edu.find(s=>s.id==='maioria')).map(r=>r.value),[34,47.6,51]);
assert.equal(edu.find(s=>s.id==='efeito').effect.value,7);
assert.ok(justice.find(s=>s.id==='j-avaliar').missing);
assert.equal(justice.find(s=>s.id==='j-avaliar').chart,undefined);
assert.equal(ids.size,20);
console.log('OK: chronology, evidence sources, chart cutoffs, estimates and missing-evidence state.');
