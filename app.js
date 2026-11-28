'use strict';
const series=[{year:2003,value:34,context:'Antes da lei federal, ações afirmativas já começavam a ser adotadas por instituições brasileiras.'},{year:2014,value:47.6,context:'Dois anos após a aprovação da Lei de Cotas, o perfil dos graduandos federais já registrava mudanças.'},{year:2018,value:51,context:'Pretos e pardos passaram a representar cerca de metade dos graduandos no universo pesquisado.'}];
const source={andifes:'https://www.epsjv.fiocruz.br/node/10499',inep:'https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/mec-e-inep-divulgam-resultado-do-censo-superior-2023/',law:'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12711.htm'};
const link=(url,label)=>'<a class="source-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
const chapters=[
{label:'Vozes',tag:'1997 / CULTURA COMO MEMÓRIA',title:'Uma denúncia que atravessou gerações.',body:'Em Capítulo 4, Versículo 3, os Racionais MC\'s retratam a exclusão da população negra do ensino superior. A música é um registro cultural de sua época e uma porta de entrada para investigar a realidade brasileira.',extra:'<div class="feature-number">1997</div><p class="feature-label">Sobrevivendo no Inferno · Racionais MC\'s</p><p class="note">O percentual mencionado na obra não é um ponto de uma série estatística comparável. Vamos investigar a mudança com pesquisas de perfil estudantil.</p>'},
{label:'Mobilização',tag:'2000–2012 / DIREITOS EM CONSTRUÇÃO',title:'Conquistas são construídas coletivamente.',body:'O movimento negro reivindicou a democratização do ensino superior. Experiências de ações afirmativas em universidades antecederam a Lei nº 12.711, de 2012, que estabeleceu reserva de vagas nas instituições federais.',extra:'<div class="feature-number">2012</div><p class="feature-label">Lei de Cotas · revisada em 2023</p><p>As regras combinam critérios de trajetória escolar e outros recortes previstos na legislação. Consulte o texto vigente e o edital específico.</p>'+link(source.law,'Ler a legislação')},
{label:'Transformação',tag:'2003–2018 / DADOS EM MOVIMENTO',title:'Quem passou a ocupar a universidade?',body:'Selecione um ano para explorar a participação de estudantes pretos e pardos entre graduandos das instituições federais pesquisadas pela Andifes.',extra:'<div id="year-metric" class="metric" aria-live="polite"></div><div id="year-chart" class="chart" aria-label="Participação de pretos e pardos por ano"></div><p class="note">Valores arredondados na síntese da Fiocruz. Mudanças refletem também expansão do ensino superior e outros fatores; o gráfico não isola o efeito causal da lei.</p>'+link(source.andifes,'Consultar Andifes / Fiocruz')},
{label:'Resultados',tag:'2014–2023 / PERMANÊNCIA',title:'Entrar é apenas o começo.',body:'O Inep acompanhou estudantes que ingressaram na rede federal em 2014. Até 2023, a proporção de concluintes foi:',extra:'<div class="chart" aria-label="Taxas de conclusão"><div class="bar-row"><span>Cotistas</span><span class="bar-track"><span class="bar-fill" style="--value:51%"></span></span><strong>51%</strong></div><div class="bar-row"><span>Outros</span><span class="bar-track"><span class="bar-fill" style="--value:41%"></span></span><strong>41%</strong></div></div><p class="note">Coorte de 2014, rede federal, conclusão até 2023. Não é um recorte exclusivamente racial nem demonstra causalidade isoladamente. Permanência e assistência estudantil continuam relevantes.</p>'+link(source.inep,'Consultar Censo da Educação Superior 2023')},
{label:'Futuro',tag:'AGORA / CONHECIMENTO EM AÇÃO',title:'Direitos conquistados precisam ser acessíveis.',body:'Conhecer as transformações do ensino superior é um ponto de partida. Explore os canais oficiais de ingresso e permanência e compartilhe as fontes com quem precisa.',extra:'<p class="note">O acesso a uma oportunidade depende de requisitos, editais e calendários. O LASTRO não garante vagas ou elegibilidade.</p><a class="button" href="#future">Ver caminhos disponíveis ↘</a>'}
];
let current=0,selectedYear=2018;
const steps=document.getElementById('steps'),content=document.getElementById('chapter-content'),prev=document.getElementById('prev'),next=document.getElementById('next');
function renderYears(){
 const metric=document.getElementById('year-metric'),chart=document.getElementById('year-chart');
 const selected=series.find(s=>s.year===selectedYear);
 const fmt=n=>n.toLocaleString('pt-BR')+'%';
 metric.innerHTML='<div class="feature-number">'+fmt(selected.value)+'</div><p><strong>'+selected.year+'</strong><br>'+selected.context+'</p>';
 chart.replaceChildren();
 series.forEach(s=>{
  const b=document.createElement('button');b.type='button';b.className='bar-row';b.setAttribute('aria-pressed',String(s.year===selectedYear));b.dataset.year=s.year;b.innerHTML='<span>'+s.year+'</span><span class="bar-track" aria-hidden="true"><span class="bar-fill" style="--value:'+s.value+'%"></span></span><strong>'+fmt(s.value)+'</strong>';
  b.addEventListener('click',()=>{selectedYear=s.year;renderYears();chart.querySelector('[data-year="'+s.year+'"]').focus()});chart.append(b);
 });
}
function render(focus=false){
 const item=chapters[current];steps.replaceChildren();
 chapters.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.className='step';if(i===current)b.setAttribute('aria-current','step');b.innerHTML='<span>'+String(i+1).padStart(2,'0')+'</span>'+c.label;b.addEventListener('click',()=>go(i));steps.append(b)});
 document.getElementById('progress-label').textContent=String(current+1).padStart(2,'0')+' / 05';document.getElementById('progress-bar').style.width=((current+1)/chapters.length*100)+'%';
 content.innerHTML='<p class="eyebrow">'+item.tag+'</p><h3 id="chapter-title" tabindex="-1">'+item.title+'</h3><p>'+item.body+'</p>'+item.extra;
 if(current===2)renderYears();
 prev.disabled=current===0;next.textContent=current===chapters.length-1?'Recomeçar ↺':'Próximo capítulo →';
 if(focus)document.getElementById('chapter-title').focus({preventScroll:false});
}
function go(i){current=Math.min(chapters.length-1,Math.max(0,i));render(true)}
prev.addEventListener('click',()=>go(current-1));next.addEventListener('click',()=>go((current+1)%chapters.length));render();
