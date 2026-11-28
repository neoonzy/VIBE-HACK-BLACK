// Content from the catalog; thematic clusters keep a large graph readable.
const C=window.LastroCatalog, timeline=window.LastroTimeline;
export const timelineLinks=window.LastroThread.connections(timeline,'liberdade');
export const groups=[{"id":"escravidao-resistencia","label":"Resistência","ids":["escravidao-resistencia","zumbi","revolta-males"]},{"id":"abolicao","label":"Abolição","ids":["abolicao","jose-do-patrocinio","luiz-gama","maria-firmina"]},{"id":"pos-abolicao","label":"Pós-abolição","ids":["pos-abolicao","frente-negra","solano-trindade","carolina-jesus"]},{"id":"teatro-experimental","label":"Cultura","ids":["teatro-experimental","abdias-nascimento"]},{"id":"movimento-negro-unificado","label":"Mobilização","ids":["movimento-negro-unificado","lelia-gonzalez","beatriz-nascimento"]},{"id":"constituicao-quilombola","label":"Direitos","ids":["constituicao-quilombola","ensino-afro","territorios-quilombolas"]},{"id":"maracatu-nacao","label":"PE · Maracatus","ids":["maracatu-nacao","dona-santa","badia","nana-vasconcelos"]},{"id":"ciranda-nordeste","label":"PE · Cultura viva","ids":["ciranda-nordeste","lia-itamaraca","mestre-salustiano","maracatu-baque-solto"]},{"id":"museu-abolicao-recife","label":"PE · Memória","ids":["museu-abolicao-recife","imprensa-negra-pe","patrimonio-vivo-pe"]},{"id":"conceicao-crioulas","label":"PE · Territórios","ids":["conceicao-crioulas","castainho","quilombolas-pernambuco"]}];
export const periods=groups.map(g=>g.id);
const geometry=new Map();
groups.forEach((g,i)=>{
 const x=600+i*1040,y=600;
 const slots=[[0,0],[-270,-295],[270,-295],[0,310]];
 g.ids.forEach((id,j)=>geometry.set(id,{x:x+slots[j][0],y:y+slots[j][1],group:g.id}));
});
export const width=groups.length*1040+180,height=1200;
export const nodes=C.historicalMap.map(record=>({
 ...record,...geometry.get(record.id),kind:record.kind==='Personalidade'?'person':record.kind,
 context:record.note,sources:record.sources.map(key=>C.sources[key]),
 ...(record.chart?{chart:timeline.charts[record.chart],rows:timeline.charts[record.chart].rows}:{})
}));
const byId=new Map(nodes.map(n=>[n.id,n]));
export const edges=C.mapEdges.map(([a,b])=>{
 const u=byId.get(a),v=byId.get(b);
 return [a,b,(u.x+v.x)/2,(u.y+v.y)/2+(u.group===v.group?45:110)];
});
export const relations=new Map(C.mapEdges.flatMap(([a,b,label])=>[[a+'/'+b,label],[b+'/'+a,label]]));
export const questions=Object.fromEntries(nodes.map(n=>[n.id,n.title]));
