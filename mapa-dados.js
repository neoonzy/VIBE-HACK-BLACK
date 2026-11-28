// Content comes from the catalog. Geometry and visual order stay here.
const C=window.LastroCatalog, timeline=window.LastroTimeline;
export const timelineLinks=window.LastroThread.connections(timeline,'liberdade');
export const periods=['escravidao-resistencia','abolicao','pos-abolicao','territorios-quilombolas'];
const geometry={
 'escravidao-resistencia':[390,635],
 'abolicao':[600,470],
 'pos-abolicao':[815,620],
 'jose-do-patrocinio':[555,255],
 'territorios-quilombolas':[600,910]
};
export const nodes=C.historicalMap.map(record=>({
 ...record, x:geometry[record.id][0],y:geometry[record.id][1],
 kind:record.kind==='Personalidade'?'person':record.kind,
 context:record.note,sources:record.sources.map(key=>C.sources[key]),
 ...(record.chart?{chart:timeline.charts[record.chart],rows:timeline.charts[record.chart].rows}:{})
}));
const curves=[[545,645],[295,380],[720,308],[815,475],[900,850],[365,865]];
export const edges=C.mapEdges.map(([a,b],i)=>[a,b,...curves[i]]);
export const relations=new Map(C.mapEdges.flatMap(([a,b,label])=>[[a+'/'+b,label],[b+'/'+a,label]]));
export const questions={
 'escravidao-resistencia':'Como se lutava pela liberdade?',
 'abolicao':'O que mudou em 1888?',
 'pos-abolicao':'Como continuou a luta por educação?',
 'jose-do-patrocinio':'Quem mobilizou a imprensa pela abolição?',
 'territorios-quilombolas':'Onde vive a população quilombola recenseada?'
};
