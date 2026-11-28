const assert=require('node:assert/strict'),D=require('../timeline-data.js'),T=require('../thread-model.js');
const all=Object.values(D.routes).flat(),ids=new Set(all.map(s=>s.id));
assert.equal(ids.size,20);
for(const [a,b,label] of T.links){assert.ok(ids.has(a)&&ids.has(b)&&label);assert.notEqual(a,b)}
for(const s of all){const c=T.connections(D,s.id);assert.ok(c.length>0,s.id);for(const r of c)assert.equal(D.routes[r.theme][r.index].id,r.step.id)}
for(const n of [0,34,47.6,51,100]){const u=T.units(n);assert.equal(u.length,100);assert.ok(Math.abs(u.reduce((a,b)=>a+b,0)-n)<1e-8);assert.ok(u.every(x=>x>=0&&x<=1))}
assert.equal(T.units(47.6)[47],.6);
assert.throws(()=>T.units(101),RangeError);
const rows=D.charts.composition.rows,p=T.seriesPoints(rows);assert.equal(p[0].x,30);assert.equal(p.at(-1).x,290);assert.ok(p[1].x>p[0].x&&p[1].x<p[2].x);
console.log('OK: editorial connections, matrix fractions and chronological positions.');
