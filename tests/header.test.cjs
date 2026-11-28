const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const pages={"index.html":"inicio","mapa.html":"mapa","historia.html":"historia","historia-lista.html":"historia","explorar.html":"acervo","futuro.html":"futuro"};
const expected=[["index.html","Início"],["mapa.html","Mapa"],["historia.html","Linha do tempo"],["explorar.html","Acervo"],["futuro.html","Futuro"]];
let canonical;
for(const [file,active] of Object.entries(pages)){
 const html=read(file),header=html.match(/<header class="site-header">[\s\S]*?<\/header>/)?.[0];
 assert.ok(header,file+' shared header');
 assert.ok(html.includes('href="header.css"'),file+' shared stylesheet');
 const nav=header.match(/<nav class="site-nav"[^>]*>(.*?)<\/nav>/s)[1];
 const entries=[...nav.matchAll(/<a href="([^"]+)"([^>]*)>([^<]+)<\/a>/g)];
 assert.deepEqual(entries.map(m=>[m[1],m[3]]),expected);
 assert.equal(entries.filter(m=>m[2].includes('aria-current="page"')).length,1);
 const current=entries.find(m=>m[2].includes('aria-current="page"'))[1];
 assert.equal(current,({inicio:'index.html',mapa:'mapa.html',historia:'historia.html',acervo:'explorar.html',futuro:'futuro.html'})[active]);
 const normalized=header.replace(' aria-current="page"','');
 if(canonical)assert.equal(normalized,canonical);else canonical=normalized;
}
assert.ok(read('header.css').includes('.map-embedded>.site-header{display:none}'));
assert.ok(!read('mapa.js').includes("querySelector('.chronicle')"));
console.log('OK: shared header, active navigation and embedded map.');
