// A compact projection of the same historical graph used by the full map.
export function createHomeModel(groups,nodes,edges,relations){
 const byId=new Map(nodes.map(n=>[n.id,n]));
 const byGroup=new Map(groups.map(g=>[g.id,g]));
 const groupByNode=new Map(groups.flatMap(g=>g.ids.map(id=>[id,g.id])));
 const positions=[[50,52],[25,17],[75,17],[50,85]];
 function groupFor(id){return byGroup.get(groupByNode.get(id));}
 function graph(groupId,selectedId){
  const group=byGroup.get(groupId)||groups[0];
  const selected=group.ids.includes(selectedId)?selectedId:group.ids[0];
  const items=group.ids.map((id,i)=>({...byId.get(id),position:positions[i],main:i===0,selected:id===selected}));
  const visible=new Map(items.map(n=>[n.id,n]));
  const links=edges.filter(e=>!e[4]&&visible.has(e[0])&&visible.has(e[1])).map(([a,b])=>{
   const [x1,y1]=visible.get(a).position,[x2,y2]=visible.get(b).position;
   return {a,b,active:a===selected||b===selected,path:'M'+x1+' '+y1+' Q'+((x1+x2)/2+3)+' '+((y1+y2)/2)+' '+x2+' '+y2};
  });
  const related=edges.filter(e=>!e[4]&&(e[0]===selected||e[1]===selected)).map(e=>{
   const id=e[0]===selected?e[1]:e[0];
   return {id,title:byId.get(id).title,label:relations.get(selected+'/'+id),local:group.ids.includes(id)};
  }).sort((a,b)=>Number(b.local)-Number(a.local));
  return {group,items,links,related,selected:byId.get(selected)};
 }
 return {graph,groupFor,byId,counts:{records:nodes.length,people:nodes.filter(n=>n.kind==='person').length,groups:groups.length},href:id=>'mapa.html#'+encodeURIComponent(id)};
}
