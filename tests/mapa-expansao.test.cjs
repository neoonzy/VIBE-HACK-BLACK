const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const D=require('../timeline-data.js'),T=require('../thread-model.js'),C=require('../catalog.js');
const src=fs.readFileSync(path.join(__dirname,'../mapa-dados.js'),'utf8').replace(/^export /gm,'');
const A=vm.runInNewContext(src+'\n;({nodes,edges,groups,width,height})',{window:{LastroTimeline:D,LastroThread:T,LastroCatalog:C}});
assert.equal(A.nodes.length,33);
assert.equal(A.groups.length,10);
assert.equal(new Set(A.groups.flatMap(g=>g.ids)).size,A.nodes.length);
assert.ok(A.groups.every(g=>g.ids.length<=4));
assert.equal(A.groups.filter(g=>g.label.startsWith('PE')).length,4);
assert.equal(A.edges.filter(e=>e[4]).length,A.groups.length-1);
assert.ok(A.nodes.filter(n=>n.main).length===A.groups.length);
assert.ok(A.nodes.every(n=>Number.isFinite(n.slope)));
const byId=new Map(A.nodes.map(n=>[n.id,n]));
for(const n of A.nodes){assert.ok(n.x>0&&n.x<A.width&&n.y>0&&n.y<A.height);assert.ok(A.groups.some(g=>g.id===n.group&&g.ids.includes(n.id)));}
for(const [a,b,x,y] of A.edges)assert.ok(byId.has(a)&&byId.has(b)&&Number.isFinite(x)&&Number.isFinite(y));
for(const [a,b] of C.mapEdges)assert.ok(A.edges.some(e=>(e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a)));
assert.equal(new Set(A.edges.map(([a,b])=>[a,b].sort().join('/'))).size,A.edges.length);
const visited=new Set([A.nodes[0].id]);
for(let i=0;i<A.nodes.length;i++)for(const [a,b] of A.edges){if(visited.has(a))visited.add(b);if(visited.has(b))visited.add(a)}
assert.equal(visited.size,A.nodes.length);
console.log('OK: núcleos, geometria e conectividade do mapa ampliado.');
