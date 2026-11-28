// Small, pure helpers for the shared map's embedded presentation.
export function mapPageHref(id){return 'mapa.html#'+encodeURIComponent(id);}
export function embeddedSelection(event,frameWindow,origin,records){
 if(event.source!==frameWindow||event.origin!==origin||event.data?.type!=='lastro:map-selection')return null;
 const record=records.find(n=>n.id===event.data.id);
 if(!record)return null;
 return {id:record.id,title:record.title,href:mapPageHref(record.id)};
}
