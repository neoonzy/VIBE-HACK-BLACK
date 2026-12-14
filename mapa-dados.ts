// Content from the catalog; thematic clusters keep a large graph readable.
const C=window.LastroCatalog, timeline=window.LastroTimeline;
export const timelineLinks=window.LastroThread.connections(timeline,'liberdade');
export const groups=[{"id":"escravidao-resistencia","label":"Resistência","ids":["escravidao-resistencia","zumbi","revolta-males"]},{"id":"abolicao","label":"Abolição","ids":["abolicao","jose-do-patrocinio","luiz-gama","maria-firmina"]},{"id":"pos-abolicao","label":"Pós-abolição","ids":["pos-abolicao","frente-negra","solano-trindade","carolina-jesus"]},{"id":"teatro-experimental","label":"Cultura","ids":["teatro-experimental","abdias-nascimento"]},{"id":"movimento-negro-unificado","label":"Mobilização","ids":["movimento-negro-unificado","lelia-gonzalez","beatriz-nascimento"]},{"id":"constituicao-quilombola","label":"Direitos","ids":["constituicao-quilombola","ensino-afro","territorios-quilombolas"]},{"id":"maracatu-nacao","label":"PE · Maracatus","ids":["maracatu-nacao","dona-santa","badia","nana-vasconcelos"]},{"id":"ciranda-nordeste","label":"PE · Cultura viva","ids":["ciranda-nordeste","lia-itamaraca","mestre-salustiano","maracatu-baque-solto"]},{"id":"museu-abolicao-recife","label":"PE · Memória","ids":["museu-abolicao-recife","imprensa-negra-pe","patrimonio-vivo-pe"]},{"id":"conceicao-crioulas","label":"PE · Territórios","ids":["conceicao-crioulas","castainho","quilombolas-pernambuco"]}];
export const periods=groups.map(g=>g.id);
const geometry=new Map<string,any>();
groups.forEach((g,i)=>{
 const offsets=[0,100,-40,130,-60,35,100,-45,65,-80];
 const heights=[530,620,475,550,650,535,455,590,610,480];
 const slopes=[.12,-.32,.26,.08,-.25,-.18,.24,.06,-.29,.22];
 const x=600+i*1100+(offsets[i%offsets.length]||0),y=heights[i%heights.length];
 const slots=[[0,0],[-250,-300],[250,-300],[0,330]];
 g.ids.forEach((id,j)=>geometry.set(id,{x:x+slots[j][0],y:y+slots[j][1],group:g.id,main:j===0,slope:slopes[i%slopes.length]}));
});
export const width=groups.length*1100+900,height=1400;
export const nodes:any[]=C.historicalMap.map(record=>({
 ...record,...geometry.get(record.id),kind:record.kind==='Personalidade'?'person':record.kind,
 context:record.note,sources:record.sources.map(key=>C.sources[key]),
 ...(record.chart?{chart:timeline.charts[record.chart],rows:timeline.charts[record.chart].rows}:{})
}));
const byId=new Map(nodes.map(n=>[n.id,n]));
const historicalEdges=C.mapEdges.map(([a,b])=>{
 const u=byId.get(a),v=byId.get(b);
 return [a,b,(u.x+v.x)/2,(u.y+v.y)/2+(u.group===v.group?45:110)];
});
// The spine is editorial navigation, not a causal or chronological claim.
export const spine=groups.slice(1).map((g,i)=>[groups[i].id,g.id,0,0,true]);
export const edges:any[]=[...spine,...historicalEdges.filter(([a,b])=>!spine.some(([u,v])=>(a===u&&b===v)||(a===v&&b===u)))];
export const relations=new Map(C.mapEdges.flatMap(([a,b,label])=>[[a+'/'+b,label],[b+'/'+a,label]]));
for(const [a,b] of spine){
 if(!relations.has(a+'/'+b))relations.set(a+'/'+b,'Próximo núcleo temático (sequência editorial)');
 if(!relations.has(b+'/'+a))relations.set(b+'/'+a,'Núcleo temático anterior (sequência editorial)');
}
export const questions=Object.fromEntries(nodes.map(n=>[n.id,n.title]));
