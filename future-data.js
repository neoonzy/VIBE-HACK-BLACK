/* Curadoria editorial; não é um feed de vagas ou parceria. */
(function(root){
'use strict';
const items=[
  {
    "id": "museu",
    "category": "Cultura",
    "title": "Museu da Abolição",
    "location": "Madalena · Recife",
    "description": "Acervo e ações voltadas à memória e ao patrimônio afro-brasileiro. Consulte o museu para programação e visitação.",
    "url": "https://www.gov.br/museus/pt-br/museus-ibram/museu-da-abolicao",
    "kind": "Iniciativa cultural",
    "source": "Ibram",
    "eligibility": "Consulte programação e condições de visita.",
    "relations": [
      [
        "museu-abolicao-recife",
        "O museu preserva e interpreta a memória afro-brasileira."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "maracatu",
    "category": "Cultura",
    "title": "Maracatu Nação",
    "location": "Região Metropolitana do Recife",
    "description": "Conheça a expressão cultural mantida por comunidades e suas iniciativas de salvaguarda, documentadas pelo Iphan.",
    "url": "https://bcr.iphan.gov.br/bens-culturais/maracatu-nacao/",
    "kind": "Patrimônio cultural",
    "source": "Iphan",
    "eligibility": "Consulte ações de salvaguarda e programação pública.",
    "relations": [
      [
        "maracatu-nacao",
        "Registro e salvaguarda do patrimônio cultural."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "semracismo",
    "category": "Direitos",
    "title": "Recife Sem Racismo",
    "location": "Recife · serviço municipal",
    "description": "Canal municipal de informação e acolhimento relacionado a situações de racismo. Consulte as orientações do serviço.",
    "url": "https://conecta.recife.pe.gov.br/servico/845",
    "kind": "Serviço público",
    "source": "Prefeitura do Recife",
    "eligibility": "Consulte orientações de acolhimento e atendimento.",
    "relations": [
      [
        "movimento-negro-unificado",
        "A mobilização antirracista dialoga com o acesso a mecanismos públicos de proteção."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "proaes",
    "category": "Educação",
    "title": "Assistência estudantil da UFPE",
    "location": "Recife · UFPE",
    "description": "Informações sobre permanência universitária, critérios e editais de assistência estudantil.",
    "url": "https://www.ufpe.br/proaes",
    "kind": "Canal de oportunidades",
    "source": "UFPE",
    "eligibility": "Estudantes devem consultar os critérios de cada edital.",
    "relations": [
      [
        "permanencia",
        "Permanência exige conhecer a assistência estudantil disponível."
      ],
      [
        "cotas",
        "Ingresso e permanência são dimensões complementares do direito à educação."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "fomento",
    "category": "Fomento",
    "title": "Portal Cultura PE",
    "location": "Pernambuco",
    "description": "Acompanhe os canais oficiais de fomento, editais e ações culturais. A existência de um canal não indica inscrições abertas.",
    "url": "https://www.cultura.pe.gov.br/",
    "kind": "Canal de oportunidades",
    "source": "Secretaria de Cultura de Pernambuco",
    "eligibility": "Consulte cada edital para critérios e calendário.",
    "relations": [
      [
        "patrimonio-vivo-pe",
        "O apoio à produção cultural dialoga com a continuidade do patrimônio."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "darue",
    "category": "Cultura",
    "title": "Daruê Malungo",
    "location": "Recife",
    "kind": "Iniciativa cultural",
    "description": "Centro de educação e cultura que reúne atividades artísticas, formação e expressões afro-brasileiras, incluindo bloco afro e maracatu.",
    "url": "https://www.daruemalungo.com.br/",
    "source": "Site da organização",
    "eligibility": "Consulte a organização para conhecer atividades e condições de participação.",
    "relations": [
      [
        "maracatu-nacao",
        "O maracatu permanece uma prática cultural e educativa viva."
      ],
      [
        "patrimonio-vivo-pe",
        "A transmissão de saberes conecta patrimônio e formação comunitária."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "alafin",
    "category": "Cultura",
    "title": "Afoxé Alafin Oyó",
    "location": "Olinda · Região Metropolitana",
    "kind": "Iniciativa cultural",
    "description": "Associação carnavalesca que desenvolve ações de memória, música, dança e formação ligadas à cultura afro-brasileira.",
    "url": "https://cadastro.museus.gov.br/pontos-de-memoria/associacao-recreativa-carnavalesca-afoxe-alafin-oyo/",
    "source": "MuseusBr / Ibram",
    "eligibility": "Consulte o registro e a associação para programação e participação.",
    "relations": [
      [
        "maracatu-nacao",
        "Expressões distintas da cultura afro-pernambucana, relacionadas pela preservação de saberes."
      ],
      [
        "patrimonio-vivo-pe",
        "Memória e transmissão cultural são temas compartilhados."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "rede-mulheres",
    "category": "Participação social",
    "title": "Rede de Mulheres Negras de Pernambuco",
    "location": "Pernambuco · Recife",
    "kind": "Mobilização social",
    "description": "Rede constituída no contexto das mobilizações de mulheres negras de 2015, articulando a luta contra o racismo e pelo bem viver.",
    "url": "https://negrasdonordeste.org.br/cadastrar%20organiza%C3%A7%C3%B5es/rede-de-mulheres-negras-de-pernambuco/",
    "source": "Negras do Nordeste",
    "eligibility": "Consulte a rede para conhecer suas ações; não há chamada de participação confirmada aqui.",
    "relations": [
      [
        "lelia-gonzalez",
        "O protagonismo de mulheres negras é um eixo compartilhado, sem pressupor vínculo institucional."
      ],
      [
        "movimento-negro-unificado",
        "A organização coletiva é uma dimensão histórica da luta antirracista."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "sargento-perifa",
    "category": "Participação social",
    "title": "Coletivo Sargento Perifa",
    "location": "Recife",
    "kind": "Comunicação comunitária",
    "description": "Coletivo de mídia comunitária e articulação social surgido em 2020, com atuação na comunicação e na defesa de direitos.",
    "url": "https://www.fundobrasil.org.br/projeto/coletivo-sargento-perifa/",
    "source": "Fundo Brasil de Direitos Humanos",
    "eligibility": "Consulte a apresentação do projeto; não há oportunidade aberta confirmada.",
    "relations": [
      [
        "imprensa-negra-pe",
        "A comunicação comunitária e a imprensa negra compartilham o tema da disputa por voz pública."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "defensoria-pe",
    "category": "Direitos",
    "title": "Defensoria Pública de Pernambuco",
    "location": "Recife",
    "kind": "Serviço público",
    "description": "Orientação e assistência jurídica gratuita para quem não pode custear defesa particular, conforme os critérios do órgão.",
    "url": "https://www.defensoria.pe.def.br/enderecos/capital/",
    "source": "Defensoria Pública de Pernambuco",
    "eligibility": "Renda familiar de até quatro salários mínimos ou comprovação de impossibilidade de arcar com os custos sem prejuízo do sustento; confirme agendamento.",
    "relations": [
      [
        "defensoria",
        "O acesso à defesa é um caminho institucional para concretizar direitos."
      ],
      [
        "constituicao-quilombola",
        "A garantia de direitos exige meios de acesso à justiça."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "mppe",
    "category": "Direitos",
    "title": "Canais de enfrentamento ao racismo",
    "location": "Pernambuco",
    "kind": "Serviço público",
    "description": "O núcleo de enfrentamento ao racismo do MPPE reúne informações de contato e canais institucionais de atendimento.",
    "url": "https://gtracismo.mppe.mp.br/contato",
    "source": "Ministério Público de Pernambuco",
    "eligibility": "Consulte o canal apropriado à situação; não substitui atendimento de emergência.",
    "relations": [
      [
        "movimento-negro-unificado",
        "A luta antirracista também envolve mecanismos públicos de proteção de direitos."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "go-recife",
    "category": "Trabalho e renda",
    "title": "GO Recife",
    "location": "Recife",
    "kind": "Canal de oportunidades",
    "description": "Portal municipal de trabalho, renda e qualificação, com consulta aos serviços e oportunidades disponíveis.",
    "url": "https://gorecife.recife.pe.gov.br/",
    "source": "Prefeitura do Recife",
    "eligibility": "Varia por serviço ou vaga; consulte o portal para requisitos e prazos.",
    "relations": [
      [
        "pos-abolicao",
        "A inserção econômica é uma questão histórica e contemporânea; este serviço não mede nem resolve sozinho a desigualdade racial."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "cultura-recife",
    "category": "Fomento",
    "title": "Sistema de Cultura do Recife",
    "location": "Recife",
    "kind": "Canal de oportunidades",
    "description": "Portal municipal de editais e convocatórias culturais. Acompanhe os regulamentos e resultados.",
    "url": "https://sistemaculturarecife.com.br/",
    "source": "Secretaria de Cultura do Recife",
    "eligibility": "Cada edital tem critérios e calendário próprios; não há inscrição aberta anunciada neste card.",
    "relations": [
      [
        "patrimonio-vivo-pe",
        "Fomento e salvaguarda são formas diferentes de apoiar a continuidade cultural."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  },
  {
    "id": "acesso-unico",
    "category": "Educação",
    "title": "Portal Único de Acesso ao Ensino Superior",
    "location": "Brasil · acesso em Recife",
    "kind": "Canal de oportunidades",
    "description": "Portal do MEC para consultar programas de acesso ao ensino superior e seus calendários.",
    "url": "https://acessounico.mec.gov.br/",
    "source": "Ministério da Educação",
    "eligibility": "Os critérios variam conforme o programa e edital.",
    "relations": [
      [
        "cotas",
        "A legislação de reserva de vagas se concretiza nos processos de seleção aplicáveis."
      ],
      [
        "perfil",
        "Os indicadores de acesso contextualizam a importância de conhecer os processos de ingresso."
      ]
    ],
    "validUntil": null,
    "status": "Canal ou perfil de referência",
    "checkedAt": "2026-11-28"
  }
];
const normalize=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const search=(query='',category='',kind='',context='')=>items.filter(item=>(!category||item.category===category)&&(!kind||item.kind===kind)&&(!context||item.relations.some(([id])=>id===context))&&normalize(query).split(/\s+/).every(term=>normalize([item.title,item.description,item.location,item.category,item.kind,item.eligibility].join(' ')).includes(term)));
const related=id=>items.filter(item=>item.relations.some(([target])=>target===id));
const api={items,search,related,verifiedOn:'2026-11-28'};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LastroFuture=api;
})(typeof globalThis==='undefined'?this:globalThis);
