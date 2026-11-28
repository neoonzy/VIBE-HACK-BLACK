// O mapa usa os mesmos marcos e relações editoriais da cronologia principal.
const timeline = window.LastroTimeline;
const freedom = timeline.routes.educacao.find(step => step.id === 'liberdade');
export const timelineLinks = window.LastroThread.connections(timeline, freedom.id);
export const periods = ['escravidao-resistencia', 'abolicao', 'pos-abolicao'];

export const nodes = [
  {id:'escravidao-resistencia', title:'Escravidão e resistência', date:'Antes de 1888', x:390, y:635, art:'resistencia', summary:'Nos quilombos, comunidades negras defenderam a liberdade e construíram modos de viver em comum.',
    context:'Palmares, na Serra da Barriga, é um dos territórios em que essa resistência ganhou forma.', sources:[{name:'Fundação Cultural Palmares · Quilombo',url:'https://www.gov.br/palmares/pt-br/departamentos/protecao-preservacao-e-articulacao/serra-da-barriga-1/quilombo'}]},
  {id:'abolicao', title:'Abolição', date:'13 de maio de 1888', x:600, y:470, art:'imprensa', summary:'Fugas, quilombos e campanhas abolicionistas pressionaram pelo fim da escravidão. A Lei Áurea formalizou essa conquista.',
    context:freedom.body, sources:freedom.sources.map(key => timeline.sources[key])},
  {id:'pos-abolicao', title:'Pós-abolição', date:'Depois de 1888', x:815, y:620, art:'organizacao', summary:'A Frente Negra Brasileira fez da educação uma frente de luta. Entre 1931 e 1937, organizou ações educativas para a população negra.',
    context:'A trajetória da Frente Negra Brasileira permite acompanhar a organização coletiva pela educação nas décadas seguintes à abolição.', sources:[{name:'Revista Brasileira de Educação · Frente Negra Brasileira e a questão da educação',url:'https://ri.ufs.br/bitstream/riufs/20797/2/FrenteNegraBrasileiraEducacao.pdf'}]},
  {id:'jose-do-patrocinio', title:'José do Patrocínio', date:'Jornalista e abolicionista', x:555, y:255, art:'patrocinio', kind:'person', summary:'Na imprensa e em discursos públicos, José do Patrocínio mobilizou leitores pela abolição.',
    context:'Na Gazeta da Tarde, Patrocínio participou da campanha abolicionista. Sua atuação conecta a história da imprensa à mobilização pela liberdade.', sources:[{name:'Biblioteca Nacional · O abolicionista José do Patrocínio',url:'https://bndigital.bn.gov.br/artigos/o-abolicionista-jose-do-patrocinio/'}]}
];

export const edges = [
  ['escravidao-resistencia','abolicao',545,645],
  ['escravidao-resistencia','jose-do-patrocinio',295,380],
  ['jose-do-patrocinio','abolicao',720,308],
  ['abolicao','pos-abolicao',815,475]
];

export const questions = {
  'escravidao-resistencia':'Como se lutava pela liberdade?',
  'abolicao':'O que mudou em 1888?',
  'pos-abolicao':'Como continuou a luta por educação?',
  'jose-do-patrocinio':'Quem mobilizou a imprensa pela abolição?'
};
