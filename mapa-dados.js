// Dados de demonstração para integração com o catálogo (#11) e curadoria (#12).
export const nodes = [
  {id:'escravidao-resistencia', title:'Escravidão e resistência', date:'Antes de 1888', x:320, y:590, art:'resistencia', summary:'Nos quilombos, comunidades negras defenderam a liberdade e construíram formas de viver em comum.'},
  {id:'abolicao', title:'Abolição', date:'13 de maio de 1888', x:735, y:465, art:'imprensa', summary:'Fugas, quilombos e campanhas abolicionistas pressionaram pelo fim da escravidão. A Lei Áurea formalizou essa conquista.'},
  {id:'pos-abolicao', title:'Pós-abolição', date:'Depois de 1888', x:1110, y:720, art:'organizacao', summary:'Associações e jornais negros abriram espaços de educação, cultura e participação política.'},
  {id:'jose-do-patrocinio', title:'José do Patrocínio', date:'Jornalista e abolicionista', x:405, y:220, art:'patrocinio', kind:'person', summary:'Na imprensa e em discursos públicos, José do Patrocínio mobilizou leitores pela abolição.'},
  {id:'territorios-quilombolas', title:'Territórios quilombolas', date:'Brasil · Censo 2022', x:1080, y:228, summary:'Das pessoas quilombolas, 12,6% viviam em territórios oficialmente delimitados, segundo o IBGE.'}
];
// O ponto de controle também define a trajetória da câmera nos dois sentidos.
export const edges = [
  ['escravidao-resistencia','abolicao',550,645],
  ['escravidao-resistencia','jose-do-patrocinio',245,365],
  ['jose-do-patrocinio','abolicao',629,204],
  ['abolicao','pos-abolicao',870,705],
  ['abolicao','territorios-quilombolas',1000,480],
  ['pos-abolicao','territorios-quilombolas',1235,432]
];
