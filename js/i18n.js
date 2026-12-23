// i18n.js - Todo o conteúdo do site (PT / EN)
// Para editar textos, experiências, projetos ou habilidades, altere apenas este arquivo.

const BIRTH_DATE = '2001-04-08';
const CAREER_START = '2022-04-01';

function yearsSince(dateStr) {
  const today = new Date();
  const start = new Date(dateStr);
  let years = today.getFullYear() - start.getFullYear();
  const m = today.getMonth() - start.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < start.getDate())) years--;
  return years;
}

const AGE = yearsSince(BIRTH_DATE);
const YEARS_EXP = yearsSince(CAREER_START);

// PDFs hospedados no próprio site: para atualizar, substitua os arquivos em assets/cv/
const CV_LINKS = {
  pt: 'assets/cv/andre-miyazawa-cv-pt.pdf',
  en: 'assets/cv/andre-miyazawa-cv-en.pdf'
};

// Itens do carrossel de tecnologias (independe de idioma)
const TECH_MARQUEE = [
  { icon: 'fa-brands fa-salesforce', name: 'Salesforce' },
  { icon: 'fa-brands fa-aws', name: 'AWS' },
  { icon: 'fa-brands fa-golang', name: 'Go' },
  { icon: 'fa-brands fa-python', name: 'Python' },
  { icon: 'fa-brands fa-java', name: 'Java' },
  { icon: 'fa-brands fa-js', name: 'JavaScript' },
  { icon: 'fa-brands fa-react', name: 'React' },
  { icon: 'fa-brands fa-node-js', name: 'Node.js' },
  { icon: 'fa-brands fa-docker', name: 'Docker' },
  { icon: 'fa-solid fa-dharmachakra', name: 'Kubernetes' },
  { icon: 'fa-solid fa-database', name: 'PostgreSQL' },
  { icon: 'fa-brands fa-r-project', name: 'R' },
  { icon: 'fa-brands fa-git-alt', name: 'Git' },
  { icon: 'fa-solid fa-chart-line', name: 'Grafana' }
];

const SKILL_ICONS = ['fa-solid fa-code', 'fa-brands fa-salesforce', 'fa-solid fa-cloud', 'fa-solid fa-database', 'fa-solid fa-layer-group', 'fa-solid fa-screwdriver-wrench'];

const SKILL_ITEMS = [
  ['Python', 'Go', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'R'],
  ['Apex', 'LWC', 'Flow', 'SOQL / SOSL', 'Aura', 'Visualforce'],
  ['AWS (EC2, Lambda, S3)', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
  ['PostgreSQL', 'DynamoDB', 'MySQL', 'MongoDB'],
  ['Node.js', 'React', 'Django', 'Vitest', 'RShiny'],
  ['n8n', 'Git', 'GitHub Actions', 'Datadog', 'Grafana', 'Power BI', 'Excel']
];

// Projetos profissionais na Rede (textos em LANGUAGES[lang].projects.work, mesma ordem)
const WORK_PROJECTS = [
  { icon: 'fa-solid fa-layer-group', featured: true, tags: ['Apex', 'LWC', 'Flow', 'REST', 'API Gateway', 'Feature flags'] },
  { icon: 'fa-solid fa-route', tags: ['Apex', 'OAuth2 / STS', 'mTLS', 'API Gateway', 'Datadog'] },
  { icon: 'fa-brands fa-salesforce', tags: ['Apex', 'Flow', 'Salesforce CPQ', 'REST'] },
  { icon: 'fa-solid fa-trophy', tags: ['Python', 'AWS Glue', 'CloudWatch', 'Node.js'] }
];

// Projetos pessoais com detalhes (textos em LANGUAGES[lang].projects.personalWork, mesma ordem)
const PERSONAL_WORK = [
  { icon: 'fa-solid fa-diagram-project', featured: true, tags: ['n8n', 'PostgreSQL', 'ETL', 'REST APIs', 'Microsoft Graph', 'Docusaurus'] },
  { icon: 'fa-solid fa-chart-line', featured: true, tags: ['R', 'Shiny', 'plotly', 'rstatix', 'ANOVA / MANOVA', 'shinyapps.io'] },
  { icon: 'fa-brands fa-chrome', tags: ['TypeScript', 'React', 'Chrome Extension', 'Vitest', 'GitHub Actions', 'n8n'] },
  { icon: 'fa-solid fa-terminal', tags: ['TypeScript', 'Node.js', 'LibreChat', 'SSE', 'Git', 'Vitest'] }
];

// Projetos públicos no GitHub (github.com/andrem08)
const PROJECTS = [
  { repo: 'ShinyHealthCare', icon: 'fa-solid fa-heart-pulse', tags: ['R', 'Shiny', 'Estatística'] },
  { repo: 'InmetroAnalize', icon: 'fa-solid fa-spider', tags: ['Python', 'Selenium', 'Web Scraping'] },
  { repo: 'generatorTools', icon: 'fa-solid fa-id-card', tags: ['HTML', 'JavaScript'] },
  { repo: 'BashChat', icon: 'fa-solid fa-terminal', tags: ['Bash', 'Sockets'] },
  { repo: 'EstruturasDeDados', icon: 'fa-solid fa-sitemap', tags: ['Java', 'Algoritmos'] },
  { repo: 'x86_prime_numbers', icon: 'fa-solid fa-microchip', tags: ['Assembly x86'] }
];

// Certificações e reconhecimentos (faixa compacta na seção Formação)
const CREDENTIALS = [
  { icon: 'fa-brands fa-aws', name: 'AWS Certified Cloud Practitioner', year: '2026' },
  { icon: 'fa-brands fa-salesforce', name: 'Salesforce Certified JavaScript Developer', year: '2026' },
  { icon: 'fa-brands fa-salesforce', name: 'Salesforce Certified AI Associate', year: '2024' },
  { icon: 'fa-solid fa-robot', name: 'Claude Code in Action · Anthropic', year: '2026' }
];

// Dados de experiência compartilhados entre idiomas
const EXPERIENCE_META = {
  rede: {
    logo: 'www/redecard-logo.jpeg',
    company: 'Rede',
    tools: ['Apex', 'LWC', 'Flow', 'SOQL', 'Aura', 'REST / SOAP', 'SFDX', 'Go', 'Python', 'Node.js', 'Angular', 'API Gateway', 'EKS', 'Secrets Manager', 'AWS Lambda', 'S3', 'EC2', 'RDS', 'DynamoDB', 'CloudWatch', 'Docker', 'Kubernetes', 'Terraform', 'Datadog', 'Grafana']
  },
  itau: {
    logo: 'www/Itaú_Unibanco_logo.png',
    company: 'Itaú Unibanco',
    tools: ['Python', 'SQL', 'SAS', 'Teradata', 'VBA', 'Excel']
  },
  inmetro: {
    logo: 'www/inmetro_logo.png',
    company: 'Inmetro',
    tools: ['R', 'RShiny', 'Python', 'JavaScript', 'HTML / CSS', 'Selenium']
  },
  dasi: {
    logo: 'www/dasi-usp.jpeg',
    company: 'DASI USP',
    tools: ['Photoshop', 'Canva', 'HTML', 'CSS', 'JavaScript', 'React']
  },
  elite: {
    logo: 'www/elite-logo.jpg',
    company: 'Elite Pré-Vestibular'
  }
};

const LANGUAGES = {
  pt: {
    htmlLang: 'pt-BR',
    nav: { home: 'Início', experienceShort: 'Carreira', about: 'Sobre', skills: 'Habilidades', experience: 'Experiência', projects: 'Projetos', education: 'Formação', contact: 'Contato' },
    hero: {
      badge: 'Engenheiro de Software #ituber',
      greeting: 'Olá, eu sou',
      roles: ['Engenheiro de Software', 'Desenvolvedor Salesforce', 'Back-end em Go e Python', 'Analista de Dados'],
      desc: 'Desenvolvo soluções <b>Salesforce</b> full-stack e microserviços em <b>AWS</b> com <b>Go</b> e <b>Python</b>, com base em análise de dados e formação em Sistemas de Informação pela <b>USP</b>.',
      ctaPrimary: 'Ver experiência'
    },
    stats: [
      { value: YEARS_EXP, suffix: '+', label: 'anos de experiência' },
      { value: 3, suffix: '', label: 'empresas' },
      { value: 30, suffix: '+', label: 'tecnologias' },
      { value: 2, suffix: '', label: 'idiomas' }
    ],
    about: {
      eyebrow: '// sobre mim',
      title: 'Quem sou eu',
      text: [
        'Sou <b>Engenheiro de Software</b> na <b>Rede</b>, a empresa de meios de pagamento do <b>Itaú Unibanco</b>. Trabalho na jornada que credencia novos lojistas, das telas e regras de negócio em <b>Salesforce</b> às APIs em <b>Go</b> na <b>AWS</b> que ligam o CRM aos sistemas do banco.',
        'Cheguei à engenharia pelos dados. Enquanto cursava Sistemas de Informação na <b>USP</b>, construí sozinho no Inmetro um aplicativo completo de análise estatística em <b>R Shiny</b> e, no Itaú BBA, trabalhei com modelos de <b>risco de crédito</b>. Entrei na Rede como estagiário Salesforce, fui efetivado como engenheiro e hoje conduzo frentes inteiras, como a migração das integrações do credenciamento para a nova governança de APIs do banco.',
        'Dessa trajetória ficou um jeito de trabalhar: entender o problema a fundo antes de escrever código, medir o resultado e deixar tudo documentado para quem vem depois. Também gosto de construir por conta própria: automações e pipelines de dados com <b>n8n</b> e ferramentas de desenvolvimento com <b>IA generativa</b>.'
      ],
      facts: [
        { icon: 'fa-solid fa-location-dot', label: 'Localização', value: 'São Paulo, SP' },
        { icon: 'fa-solid fa-graduation-cap', label: 'Formação', value: 'Sistemas de Informação — USP' },
        { icon: 'fa-solid fa-language', label: 'Idiomas', value: 'Português (nativo) · Inglês (fluente)' },
        { icon: 'fa-solid fa-cake-candles', label: 'Idade', value: `${AGE} anos` },
        { icon: 'fa-solid fa-gamepad', label: 'Interesses', value: 'Origami, games, física, música e design' }
      ]
    },
    skills: {
      eyebrow: '// stack',
      title: 'Habilidades',
      sub: 'Tecnologias que uso no dia a dia, do CRM à nuvem.',
      cats: ['Linguagens', 'Salesforce', 'Cloud & DevOps', 'Bancos de Dados', 'Frameworks', 'Ferramentas']
    },
    experience: {
      eyebrow: '// trajetória',
      title: 'Experiência',
      sub: 'Da análise de dados à engenharia de software.',
      toolsLabel: 'Tecnologias',
      knowledgeLabel: 'Conhecimentos',
      readMore: 'Ver detalhes',
      readLess: 'Mostrar menos',
      moreBtn: 'Experiências anteriores',
      lessBtn: 'Ocultar experiências anteriores',
      items: {
        rede: {
          meta: 'Meios de pagamento · Grupo Itaú Unibanco · <b>100+ entregas</b>',
          roles: [
            {
              title: 'Engenheiro de Software Júnior · Criação e Gestão de Negócios',
              date: 'Jan 2026 — atual',
              current: true,
              bullets: [
                'Liderei a migração do credenciamento na <b>Salesforce</b> para a <b>nova governança de APIs</b> do banco. Mapeei 27 integrações por gateway, implementei as chamadas em <b>Apex</b> com <b>OAuth2/STS</b>, <b>mTLS</b> e headers de rastreabilidade e alinhei a migração com 4 times donos de APIs. Executei o piloto sem nenhuma chamada ao legado e acompanhei o rollout no <b>Datadog</b>: 14 integrações migradas e 8 dispensadas.',
                'Fui o ponto focal do <b>agrupamento de lojistas</b>, o fluxo que espelha taxas entre empresas do mesmo grupo e que quase ninguém no time conhecia. Diagnostiquei 8 problemas e 5 melhorias com causa raiz, corrigi os críticos, desenhei a migração para uma nova <b>API de grupos</b> e entreguei a cadeia societária por CNPJ: os chamados do fluxo caíram <b>67%</b>, de 17 para 5,5 por mês.',
                'Adaptei o credenciamento ao <b>CNPJ alfanumérico</b>, o novo formato definido pela Receita Federal. Ajustei os dados cadastrais e a consulta de propostas em <b>Apex</b> e <b>LWC</b> e testei de ponta a ponta as telas de gestão de propostas, status da conta e acompanhamento dos credenciamentos. A adaptação saiu em etapas entre abril e agosto de 2026.',
                'Desenvolvi o <b>microfrontend em Angular</b> e as <b>APIs em Go</b> de um painel para gestores comerciais com um resumo inteligente gerado por <b>IA generativa</b>. Construí as APIs que alimentam o painel, integrei o front ao portal web da área comercial e levei as duas partes até produção em cerca de um mês.'
              ]
            },
            {
              title: 'Engenheiro de Software Júnior · Jornada Comercial Rede',
              date: 'Dez 2024 — Dez 2025',
              bullets: [
                'Liderei a refatoração da <b>jornada de credenciamento de Máquinas Rede</b> no CRM comercial, reconstruindo telas e integrações de API com <b>Apex</b>, <b>LWC</b> e <b>Flow</b>. Reescrevi a tela de domicílio bancário, troquei o serviço de domicílio por um novo, criei a trava de domicílio e corrigi o preço e a seleção do Pix no fluxo.',
                'Desenvolvi a nova <b>formalização do credenciamento PJ</b>, integrada à <b>abertura de conta PJ</b>: telas em <b>LWC</b> de domicílio bancário, endereço e assinatura em 4 modalidades, a transformação do payload e os gatilhos de status para o serviço em <b>Go</b> que envia a proposta ao cadastro. Entreguei em etapas, da formalização e renegociação em julho à jornada integrada no fim do ano.',
                'Desenvolvi um <b>painel de gestão tática em LWC</b> que centraliza dados de performance (visitas e agendamentos) em gráficos e tabelas, dando aos gestores visibilidade em tempo real das metas. Entreguei a primeira versão e três evoluções entre fevereiro e abril de 2025.',
                'Criei um <b>middleware em Go</b> que permite ao CRM consultar o número lógico dos terminais de cada estabelecimento, num sistema sem integração direta. Exposto pelo <b>AWS API Gateway</b> (VPC endpoint), com segredos no <b>Secrets Manager</b> e deploy em <b>EKS</b>; criei o repositório, testei nos três ambientes e sigo mantendo o serviço.',
                'Participei da remoção do <b>Salesforce CPQ</b>, um pacote crítico da jornada comercial. Mapeei as consultas e gravações no pacote, troquei esse acesso por APIs de proposta nos <b>Flows</b> de formalização PJ e renegociação, refiz a criação do contrato e dei suporte ao go-live; o pacote foi desligado com a jornada funcionando.'
              ]
            },
            {
              title: 'Estagiário — Desenvolvedor Salesforce',
              date: 'Jun 2023 — Dez 2024',
              bullets: [
                'Desenvolvi o novo <b>fluxo de credenciamento para Pessoa Física</b> no Salesforce, com telas em <b>LWC</b> e regras de negócio em <b>Apex</b> e <b>Flow</b>. Acompanhei o fluxo de ponta a ponta, do refinamento das histórias com a área de negócio aos testes e à publicação em produção. O fluxo abriu o credenciamento a clientes pessoa física dentro da mesma jornada comercial.',
                'Criei um <b>sistema de monitoramento de logs</b> da jornada de credenciamento: coletei os eventos do Salesforce, automatizei o tratamento dos dados e o envio para a <b>AWS</b> e montei dashboards de performance para acompanhar volume, erros e tempo de cada etapa da jornada. Os problemas passaram a aparecer nos dashboards, sem depender de consulta manual aos logs.',
                'Colaborei na criação de <b>APIs em Go</b> para integrar serviços externos ao Salesforce, implementando endpoints e testes e publicando por pipelines de <b>CI/CD</b>, em sprints com o time de produto. Foi meu primeiro contato com Go e com integrações entre o CRM e a nuvem, a base do que faço hoje.'
              ]
            }
          ]
        },
        itau: {
          meta: 'Risco de Crédito · Itaú BBA',
          roles: [
            {
              title: 'Estagiário em Risco de Crédito',
              date: 'Dez 2022 — Mai 2023',
              bullets: [
                'Trabalhei com <b>modelos estatísticos de previsão</b> aplicados ao mercado de crédito, usados para estimar perdas e comportamento da carteira e apoiar a calibração dos parâmetros de risco.',
                'Modelei, monitorei e automatizei <b>parâmetros de risco</b> com <b>Python</b>, incluindo a mitigação de <b>LGD (Loss Given Default)</b> em operações garantidas.',
                'Monitorei esteiras de provisão (<b>BRGAAP</b>, <b>IFRS 9</b>, câmbio).',
                'Construí relatórios, dashboards, views e testes estatísticos com <b>SQL</b>, <b>VBA</b> e <b>Excel</b> para apoiar decisões da área.'
              ]
            }
          ]
        },
        inmetro: {
          meta: 'Bolsa de pesquisa',
          roles: [
            {
              title: 'Desenvolvedor de Aplicações (R Shiny)',
              date: 'Abr 2022 — Abr 2023',
              bullets: [
                'Projetei e implementei uma <b>aplicação web full-stack</b> em <b>RShiny</b> para automatizar análises estatísticas e de <b>machine learning</b>: importação de dados, gráficos 2D/3D e relatórios personalizáveis.',
                'Back-end em <b>R</b> e <b>Python</b> automatizando a transformação de dados e testes de hipótese (<b>ANOVA</b>, <b>Teste-T</b>, <b>MANOVA</b>).',
                'Desenvolvi scripts de <b>web scraping (Selenium)</b> para coletar dados de redes sociais sobre o Inmetro.'
              ]
            }
          ]
        },
        dasi: {
          meta: 'Entidade estudantil · USP',
          roles: [
            {
              title: 'Designer',
              date: 'Mar 2020 — Dez 2021',
              bullets: [
                'Criei identidade visual, logos, banners e cartazes para os eventos do <b>Diretório Acadêmico de Sistemas de Informação</b>.',
                'Fiz o <b>design do site da SSI</b> (Semana de Sistemas de Informação), com <b>HTML</b>, <b>CSS</b>, <b>JavaScript</b> e <b>React</b>.',
                'Produzi <b>vídeos</b> e peças de <b>publicidade</b>, e conduzi <b>pesquisas de design</b> para orientar a comunicação da entidade.',
                'Primeiro contato com demandas reais, prazos e trabalho em equipe.'
              ]
            }
          ]
        },
        elite: {
          meta: 'Campinas, SP',
          roles: [
            {
              title: 'Bolsista — Correção de Provas',
              date: 'Fev 2019 — Fev 2020',
              bullets: [
                'Corrigi questões, simulados e provas de vestibular em diversas matérias, junto a professores e plantonistas.',
                'Participei da elaboração de novos testes, avaliando a qualidade e a clareza das questões.'
              ]
            }
          ],
          tools: ['Matemática', 'Física', 'Química', 'Português', 'Inglês']
        }
      }
    },
    projects: {
      eyebrow: '// projetos',
      title: 'Projetos',
      sub: 'O que construí na Rede e meus projetos pessoais e acadêmicos.',
      workLabel: 'Na Rede',
      personalLabel: 'Pessoais e acadêmicos',
      roleLabel: 'Meu papel',
      resultLabel: 'Resultado',
      problemLabel: 'Problema',
      solutionLabel: 'Solução',
      work: [
        {
          title: 'Agrupamento de estabelecimentos: estabilização e nova API de grupos',
          summary: 'Assumi como ponto focal o fluxo que espelha as taxas negociadas entre empresas do mesmo grupo. Ele chegou a 18 chamados num mês e quase ninguém no time o conhecia. Diagnostiquei os erros, corrigi os críticos, desenhei a migração para uma API de grupos e os chamados do fluxo caíram 67%.',
          stats: [
            { value: '−67%', label: 'chamados por mês (17 → 5,5)' },
            { value: '8 + 5', label: 'problemas e melhorias diagnosticados' },
            { value: '6 meses', label: 'como ponto focal' }
          ],
          problem: 'O agrupamento junta estabelecimentos de um mesmo cliente para espelhar as taxas negociadas de um para os demais, o que exige vínculo societário e o mesmo grupo econômico. A lógica estava espalhada entre código legado e vários sistemas, os erros não eram tratados nem medidos e o conhecimento estava com um desenvolvedor que deixava o time. Em junho de 2026 o fluxo chegou a 18 chamados; 70% deles eram de espelhamento de taxa.',
          solution: 'Diagnóstico completo do fluxo, com as correções rápidas separadas das estruturais. A jornada passou a usar uma API de grupos no lugar dos dados desatualizados da conta no CRM, com piloto por feature flag, retry e logs de integração. Entraram também a consulta da cadeia societária por CNPJ e um padrão de tagueamento de erros com códigos de negócio.',
          role: [
            'Fiz a transição com o desenvolvedor que saía e escrevi o diagnóstico: 8 problemas e 5 melhorias, cada um com causa raiz, impacto, volume e opções de solução com prazo.',
            'Corrigi o reagrupamento após desagrupamento, a efetivação do grupo, o redirecionamento incorreto, as mensagens de erro e o campo de razão social.',
            'Conduzi o inception da nova API de grupos, organizei a reunião com o time dono da API e documentei a migração. O documento virou a base das regras de negócio da PO.',
            'Analisei a intersecção de CNPJs entre grupos e entreguei a cadeia societária por CNPJ no back-end e no front-end.',
            'Representei a jornada no kick-off de problemas recorrentes, com cerca de 22 pessoas de outros times.',
            'Defini o padrão de tagueamento e os códigos de erro, fiz code review e pareamento com quem implementou a migração e documentei o domínio para o time.'
          ],
          result: 'Os chamados do fluxo caíram de 17 para 5,5 por mês (−67%), comparando maio–junho com julho–agosto de 2026. O resultado é do time, com o diagnóstico e as correções críticas sob minha condução. A área de negócio agradeceu por escrito pela rapidez, meu mapeamento virou o modelo pedido para a renegociação e a migração para a API de grupos está em piloto por feature flag.'
        },
        {
          title: 'Migração para a nova governança de APIs',
          summary: 'Liderei a migração das integrações do credenciamento na Salesforce para os novos gateways de APIs do banco, com autenticação forte.',
          problem: 'O banco passou a exigir que todas as integrações passassem por novos gateways com autenticação forte e marcou o desligamento do gateway legado. A frente de credenciamento não tinha um mapa das rotas que usava.',
          solution: 'Inventário de 27 integrações, com a classe Apex de origem e o equivalente novo de cada uma. Chamadas reescritas com STS (OAuth2), mTLS e headers de rastreabilidade, validadas num piloto controlado e acompanhadas no rollout pelo Datadog.',
          role: [
            'Mapeei as rotas por gateway e classifiquei cada uma em migrar, dispensar ou pendente.',
            'Implementei as novas chamadas no CRM.',
            'Alinhei a migração com 4 times donos de APIs e propus um serviço intermediário para um gateway em descontinuação.',
            'Executei o piloto e investiguei chamadas residuais ao legado por perfil, fila e horário.'
          ],
          result: '14 integrações migradas, 8 dispensadas e 5 pendentes. O piloto rodou 4 credenciamentos, 2 renegociações e 1 agrupamento reais sem nenhuma chamada ao legado.'
        },
        {
          title: 'Remoção do Salesforce CPQ',
          summary: 'Participei da remoção de um pacote gerenciado crítico do CRM, trocando o acesso ao pacote por APIs nos fluxos da jornada comercial.',
          problem: 'A formalização e a renegociação dependiam do pacote Salesforce CPQ, que seria desligado. A operação comercial não podia parar.',
          solution: 'Mapeamento das consultas e gravações feitas nos objetos do pacote, substituição por APIs de proposta (consulta e upsert) e refatoração dos Flows e da criação do contrato.',
          role: [
            'Mapeei as consultas e gravações que os fluxos faziam no pacote, inclusive na criação do contrato.',
            'Troquei esse acesso pelas APIs de proposta e refatorei os Flows de formalização PJ e renegociação.',
            'Removi o código que deixou de ser usado.',
            'No go-live, ajudei a corrigir permissões de classes Apex por perfil de usuário.'
          ],
          result: 'Pacote desligado com a formalização e a renegociação funcionando.'
        },
        {
          title: 'Logging seguro com mascaramento de PII',
          summary: 'Idealizei e coordenei uma camada que mascara dados sensíveis nos logs, 3º lugar num hackathon interno de segurança.',
          problem: 'Cada time reimplementava o mascaramento de CPF, CNPJ, e-mail, telefone e tokens nos logs, sem um padrão comum.',
          solution: 'Uma camada reutilizável que mascara dados sensíveis antes de os logs chegarem à ferramenta de observabilidade, sem substituí-la. O MVP foi uma SDK em Python demonstrada num job AWS Glue com CloudWatch, usando dados fictícios.',
          role: [
            'Escrevi sozinho o case de inscrição; ele foi selecionado para a fase de MVP e escolhido pelo time numa votação entre 3 propostas.',
            'Coordenei o time de 5 pessoas e, na metade do prazo, cortei o escopo para entregar só o mascaramento funcionando.',
            'Testei o componente numa aplicação Node, apoiei a documentação e abri o pitch.',
            'A SDK foi escrita por colegas do time.'
          ],
          result: '3º lugar. O projeto foi levado para avaliação de continuidade.'
        }
      ],
      personalWork: [
        {
          title: 'Plataforma de dados com n8n: ERP, horas, chamados e tarefas num só banco',
          summary: 'Construí no n8n uma plataforma de integração que reúne num banco PostgreSQL os dados de um ERP, do Clockify, do GLPI e do Microsoft Planner. Um orquestrador agenda as cargas, cada fonte tem o próprio sub-fluxo de ETL e toda rodada fica registrada rota a rota, pronta para relatórios e para um painel de acompanhamento.',
          stats: [
            { value: '4', label: 'fontes num só banco: ERP, horas, chamados e tarefas' },
            { value: '30 min', label: 'entre sincronizações automáticas' },
            { value: '6 anos', label: 'de histórico de horas carregado' }
          ],
          problem: 'Os dados financeiros, de horas trabalhadas, de chamados de TI e de tarefas estavam espalhados por quatro sistemas, sem um lugar único para cruzá-los. Cada API tinha as próprias regras: paginação, limites de volume, autenticação por sessão, anos de histórico. E não dava para saber se uma carga tinha rodado inteira, falhado no meio ou gravado só uma parte dos dados.',
          solution: 'Um workflow orquestrador roda a cada 30 minutos em dias úteis e chama um sub-fluxo por fonte, no modo completo ou só com os últimos 3 meses. Cada sub-fluxo marca a rota como pendente, busca a API com paginação, achata o JSON em colunas, monta um UPSERT dinâmico e grava só o que mudou, registrando numa tabela de controle quantos registros recebeu e quantos alterou. Um roteador único por webhook, com token e fallback 404, atende as chamadas externas e responde 202 nas rotas longas, que seguem em segundo plano.',
          role: [
            'Desenhei a orquestração: agendamento por cron, modo completo e modo dos últimos 3 meses, e uma trava que impede duas rodadas ao mesmo tempo.',
            'ERP: 15 rotas, entre elas pedidos, clientes, contas a pagar e a receber, extratos, centros de custo, notas fiscais, ordens de compra e de serviço, produtos e categorias. Paginação de 250 registros, filtro por data de modificação e um UPSERT que só altera linhas novas ou diferentes.',
            'Clockify: usuários, projetos, clientes e tags, mais o relatório detalhado de horas com 6 anos de histórico, fatiado em blocos de 2 meses e paginado em 1.000 registros. Depois ampliei a integração para tarefas, grupos, presença e taxas por hora, com remoção segura de lançamentos apagados na origem.',
            'GLPI: handshake de sessão (initSession) antes das consultas e normalização das respostas, que chegam em formatos diferentes.',
            'Microsoft Planner e Teams pelo Microsoft Graph, com client credentials do Entra ID: usuários, licenças, grupos, membros, canais, planos, buckets, tarefas, responsáveis, checklists e comentários em 11 tabelas. Os detalhes vêm em lotes de 400 tarefas e a gravação é um único comando de INSERT, UPDATE e DELETE.',
            'Tabela de controle com status, registros recebidos, registros alterados e mensagem de erro de cada rota. Ela alimenta a barra de progresso e a lista de detalhes do painel.',
            'Tabelas auxiliares com CTE e UPSERT, como o status de processamento de cada centro de custo, para que as integrações seguintes não reprocessem o que já foi lido.',
            'Testei mudanças de schema localmente com PGlite antes de aplicar. Também recriei uma tabela de produção com backup e restore, conferindo o resultado contra o snapshot.',
            'Escrevi a documentação técnica de cada workflow, com arquitetura, payloads, nós e guia de debug, num site em Docusaurus.'
          ],
          result: 'Os dados das quatro fontes passaram a ficar num só banco, atualizados sozinhos a cada 30 minutos em dias úteis, com cada rodada auditável rota a rota. Quando uma rota falha, o painel mostra qual foi e por quê, e dá para disparar uma nova rodada só com os últimos 3 meses.'
        },
        {
          title: 'Plataforma de análise estatística e visualização de dados em R Shiny',
          summary: 'Um aplicativo web completo para analisar dados sem programar. O usuário envia uma planilha e tem 16 tipos de gráfico interativo em 2D e 3D, a checagem dos pressupostos e 14 testes de hipótese, cada um com a interpretação do resultado escrita automaticamente. Desenvolvi sozinho todo o código, em três versões, até a publicação na web.',
          stats: [
            { value: '16', label: 'tipos de gráfico interativo, em 2D, 3D e mesh' },
            { value: '14', label: 'testes de hipótese com interpretação automática' },
            { value: '81 páginas', label: 'de manual do usuário' }
          ],
          problem: 'Pesquisadores e laboratórios de metrologia precisavam visualizar medições e comparar grupos com rigor estatístico, mas dependiam de programar em R ou de ferramentas caras e pouco flexíveis. Escolher o teste certo, checar os pressupostos e interpretar o p-valor também exigia um conhecimento que nem todo usuário tinha.',
          solution: 'Um aplicativo em R Shiny organizado em três áreas, gráficos básicos, avaliação dos dados e testes de hipótese, além de superfícies 3D em mesh. Os dados entram por arquivo Excel, por uma planilha editável na própria tela ou por conjuntos de exemplo. O app checa os pressupostos, calcula o teste escolhido sem precisar de botões e explica o resultado em texto. A arquitetura é modular: uma função por tela, layouts genéricos reutilizados e as funções de gráfico separadas da interface.',
          role: [
            'Desenvolvi sozinho todo o código, em cerca de 100 commits e três versões: um protótipo, uma reescrita completa com arquitetura modular e uma versão final com layouts genéricos, interface própria e tratamento de erros.',
            'Gráficos interativos com plotly. Em 2D: histograma (inclusive acumulado), densidade, ridges, box plot, violino, beeswarm, pontos, gráfico de erro (desvio padrão, erro padrão ou intervalo de confiança), linhas e vários gráficos lado a lado. Em 3D: histograma, densidade, pontos, beeswarm e barras, além de superfícies em mesh montadas a partir de planilhas com várias abas. Todos com controle de título, eixos, legenda e cores, e download em PNG.',
            'Avaliação dos dados: normalidade com Shapiro-Wilk, Kolmogorov-Smirnov, QQ plot, assimetria e curtose; homogeneidade das variâncias com Levene, Bartlett, Fligner-Killeen e teste F; transformações para a normalidade; esfericidade de Mauchly; e identificação e remoção de outliers.',
            'Testes de hipótese: t de uma amostra, independente e pareado; Wilcoxon nas mesmas três formas; teste do sinal; ANOVA de um fator com post hoc de Tukey, de medidas repetidas e mista; ANCOVA com médias ajustadas; MANOVA com M de Box; Kruskal-Wallis com post hoc de Dunn; e Friedman. Cada teste traz tamanho de efeito (d de Cohen, r de Wilcoxon, eta²) e a interpretação automática do p-valor.',
            'Entrada de dados por Excel, por uma planilha editável que descarta sozinha linhas e colunas vazias, ou por 8 conjuntos de exemplo. Configurações globais de nível de significância, arredondamento e cores dos gráficos.',
            'Experiência de uso: indicador de carregamento em todas as telas, alertas de erro claros, cálculo automático, tutorial dentro do app e navegação por menus numerados.',
            'Escrevi o manual do usuário, com 81 páginas, 122 imagens e diagramas de cada fluxo, em coautoria com um pesquisador.',
            'Publiquei o app na web pelo shinyapps.io.'
          ],
          result: 'Uma ferramenta que leva o usuário da planilha ao resultado estatístico já interpretado, reunindo mais de 30 bibliotecas de R numa interface única. O app foi publicado na web e documentado de ponta a ponta, inclusive para quem nunca programou.'
        },
        {
          title: 'Extensão de Chrome que coleta dados de um ERP e alimenta o n8n',
          summary: 'Uma extensão Manifest V3 em React e TypeScript que lê relatórios do ERP com a sessão do usuário, envia tudo ao n8n e acompanha cada sincronização num painel lateral. Deixei a extensão estável em produção, criei a suíte de testes e montei a esteira de CI/CD com releases automáticas.',
          problem: 'Parte dos dados do ERP, como os relatórios de centro de custo, as notas fiscais e os dados de funcionários, só existe nas telas do sistema, sem API. A versão anterior dependia de um servidor intermediário em Flask e não tinha testes. Em uso real, ela travava o servidor do n8n, rodava serviços em duplicidade e marcava como concluídas cargas que tinham falhado.',
          solution: 'A extensão passou a falar direto com o roteador do n8n, sem o servidor intermediário. Ela lê páginas, JSONs internos e a API REST do ERP com o cookie de login, decodifica ISO-8859-1 e envia os dados em lotes, sempre com token. O painel lateral mostra o andamento de cada serviço, a data da última execução e o motivo de cada falha. Uma suíte de testes offline e uma esteira no GitHub Actions validam cada versão.',
          role: [
            'Serviços do painel: relatório de centro de custo, despesas recorrentes, funcionários com benefícios e dependentes, notas fiscais de venda e de serviço, sincronização do Planner e o card de população de APIs. Esse card tem barra de progresso, rotas com falha, detalhes por rota e um botão para encerrar uma rodada travada.',
            'Relatório de centro de custo como um worker guiado pelo servidor: o n8n entrega a próxima URL, a extensão busca e devolve os dados, com pausa entre chamadas e parada após 3 falhas seguidas.',
            'Robustez em produção: o polling foi de 3 para 15 segundos quando ocioso, sem requisições sobrepostas, o que acabou com o travamento do banco do n8n. Uma trava exclusiva com Web Locks impede execuções duplicadas, resposta vazia do n8n passou a contar como falha, os acentos foram corrigidos com ISO-8859-1 e a extensão passou a ler o novo paginador do ERP.',
            'Testes: 23 suítes e cerca de 190 testes com Vitest, todos offline, com uma rede falsa que reprova qualquer chamada não simulada, APIs do Chrome em memória e timers falsos.',
            'CI/CD no GitHub Actions: PR automático de fix e feature para develop e de develop para main, type check, cobertura mínima de 80%, build do pacote e GitHub Release no merge, resumo detalhado de cada job e aviso no Microsoft Teams.',
            'Re-run só dos jobs que falharam, testes pulados quando nada da extensão mudou, Dependabot mensal em grupos seguros e a versão lida de uma única fonte, o package.json.',
            'README, um AGENTS.md com regras para agentes de IA e a documentação técnica de cada serviço.'
          ],
          result: 'Duas versões publicadas pela esteira automática e uma terceira pronta. A extensão ficou estável em produção: sem travar o servidor, sem execuções duplicadas e sem cargas falsamente concluídas. Toda mudança passa pelos testes e pela cobertura mínima antes de virar release.'
        },
        {
          title: 'lc: agente de código do LibreChat no terminal',
          summary: 'Uma CLI em TypeScript que liga o terminal a um agente do LibreChat. O agente decide o que fazer e as ferramentas rodam na máquina do desenvolvedor, com aprovação de cada escrita e de cada comando, e qualquer tarefa pode ser desfeita com git.',
          problem: 'Pela API de agentes do LibreChat, as ferramentas do servidor que pedem aprovação são bloqueadas, sem pausa para um humano. Isso impedia um agente de código seguro: ou ele não fazia nada, ou fazia tudo sem confirmação.',
          solution: 'As ferramentas passaram para o cliente. A CLI conversa com o agente pela Responses API em streaming (SSE), executa localmente cada chamada de ferramenta e devolve o resultado. A leitura roda livre; a escrita mostra o diff e os comandos mostram a linha antes de rodar. O usuário aprova, nega ou libera aquele tipo de ação até o fim da sessão.',
          role: [
            'Loop do agente com limite de passos, parser de SSE no padrão Open Responses e os modos interativo, execução direta, continuação da última conversa e trace do stream bruto para diagnóstico.',
            'Ferramentas de leitura (listar, ler, grep, glob, git status e git diff) e de escrita (edição por trecho exato, escrita de arquivo e execução de comandos).',
            'Undo com git: antes da primeira escrita de cada tarefa, um commit solto guarda o estado da pasta sem tocar no branch, no índice nem no stash. O próprio undo pode ser desfeito.',
            'Sandbox: caminhos presos à raiz do projeto, inclusive por symlink; .env, chaves e credenciais bloqueados; uma lista de comandos destrutivos que nunca rodam, como rm -rf, git push --force e curl | sh; e comandos executados sem as variáveis de ambiente que guardam chaves e tokens.',
            '23 testes com Vitest cobrindo o parser de SSE, as ferramentas, o sandbox, a lista de comandos bloqueados, o undo e o loop contra um servidor simulado.'
          ],
          result: 'Um agente de código que trabalha no repositório do desenvolvedor, com aprovação humana e desfazer seguro, sem depender de ferramentas no servidor. São cerca de 1.560 linhas de TypeScript.'
        }
      ],
      code: 'Código',
      all: 'Ver todos no GitHub',
      items: {
        ShinyHealthCare: 'Aplicação Shiny para testes estatísticos de independência (Qui-Quadrado e Exato de Fisher) em dados de saúde.',
        InmetroAnalize: 'Web scraping de redes sociais para análise de dados sobre o Inmetro.',
        generatorTools: 'Gerador de RG, CPF e CNPJ válidos para testes de software.',
        BashChat: 'Chat cliente-servidor entre terminais, escrito inteiramente em Bash.',
        EstruturasDeDados: 'Implementações próprias de estruturas de dados clássicas em Java.',
        x86_prime_numbers: 'Cálculo de números primos em Assembly x86, manipulando ponteiros e endereços diretamente.'
      }
    },
    education: {
      eyebrow: '// formação',
      title: 'Formação',
      degree: 'Bacharelado em Sistemas de Informação',
      school: 'Universidade de São Paulo (USP) · EACH · 2020 — 2024',
      text: [
        'Formação em computação com base sólida em <b>algoritmos e estruturas de dados</b>, <b>banco de dados</b>, <b>sistemas operacionais</b>, <b>redes</b>, <b>sistemas distribuídos</b> e <b>inteligência artificial</b>, somada a estatística e análise multivariada.',
        'O curso também tem um lado de <b>negócio e produto</b>, com gestão de projetos de TI, empreendedorismo, administração e economia, e design de interfaces (IHC): a base para transformar requisitos em produtos que as pessoas querem usar.'
      ],
      groups: [
        { label: 'Computação', items: ['Algoritmos e Estruturas de Dados I e II', 'Análise de Algoritmos', 'Orientação a Objetos', 'Banco de Dados I e II', 'Sistemas Operacionais', 'Redes de Computadores', 'Arquitetura de Computadores', 'Sistemas Distribuídos', 'Inteligência Artificial', 'Teoria da Computação', 'Estatística e Análise Multivariada', 'Desafios de Programação'] },
        { label: 'Negócios & produto', items: ['Engenharia de Sistemas de Informação', 'Gestão de Projetos de TI', 'Empreendedorismo em Informática', 'Administração e Economia', 'IHC e Design de Interfaces', 'Cultura Digital'] }
      ],
      salesforce: {
        title: 'Salesforce Trailhead',
        meta: 'Trailblazer Ranger · 108 badges · 83.225 pontos · 23 trilhas',
        text: 'Aprendizado contínuo na plataforma da Salesforce, com <b>2 superbadges</b> (desafios práticos avaliados) e <b>2 certificações oficiais</b>.',
        highlights: ['Superbadge: LWC Specialist', 'Superbadge: Prompt Builder Templates', 'Certified JavaScript Developer', 'Certified AI Associate'],
        groups: [
          { label: 'Desenvolvimento', items: ['Apex (Triggers, Testes, Integrações)', 'Lightning Web Components', 'Testes de LWC', 'JavaScript moderno', 'SOQL', 'Salesforce CLI / VS Code', 'Apex Replay Debugger', 'APIs & Postman', 'Lightning Design System', 'Acessibilidade web'] },
          { label: 'Automação & integração', items: ['Flow (Screen, Record-Triggered, Scheduled)', 'Flow Orchestration', 'External Services', 'MuleSoft Composer', 'OmniStudio', 'Approval Processes'] },
          { label: 'IA & Agentforce', items: ['Agentforce', 'Agent Actions', 'Prompt Builder', 'Data 360', 'Trust Layer', 'IA Generativa', 'NLP'] }
        ],
        cta: 'Ver perfil no Trailhead'
      },
      english: {
        title: 'Curso de Língua Inglesa',
        meta: 'Cultura Inglesa · Campinas, SP · 2013 — 2017',
        text: 'Quatro anos de curso, do nível <b>Intermediate</b> ao <b>Upper Advanced</b>. A base que me permite usar o inglês no dia a dia profissional: documentação técnica, cursos e certificações internacionais.',
        tags: ['Intermediate → Upper Advanced', 'Inglês fluente', 'Proficiência profissional plena']
      },
      credsTitle: 'Certificações',
      awardsTitle: 'Reconhecimentos',
      awards: [
        { icon: 'fa-solid fa-medal', name: 'Reconhecimento por mérito · Itaú Unibanco', year: '2026' },
        { icon: 'fa-solid fa-trophy', name: 'Prêmio "Time de Fenômenos" (equipe) · Rede', year: '2024' }
      ]
    },
    contact: {
      eyebrow: '// contato',
      title: 'Vamos conversar?',
      text: 'Aberto a oportunidades, projetos e conversas sobre engenharia de software, Salesforce e cloud.',
      email: 'Enviar e-mail',
      cv: 'Baixar Currículo',
      location: 'Localização',
      locationValue: 'São Paulo, SP — Brasil',
      emailLabel: 'E-mail',
      beacons: 'Todos os links',
      share: 'Compartilhar'
    },
    footer: { rights: 'Todos os direitos reservados.', privacy: 'Privacidade', terms: 'Termos' },
    toTop: 'Voltar ao topo',
    skip: 'Pular para o conteúdo',
    copied: 'E-mail copiado!'
  },

  en: {
    htmlLang: 'en',
    nav: { home: 'Home', experienceShort: 'Career', about: 'About', skills: 'Skills', experience: 'Experience', projects: 'Projects', education: 'Education', contact: 'Contact' },
    hero: {
      badge: 'Software Engineer #ituber',
      greeting: "Hi, I'm",
      roles: ['Software Engineer', 'Salesforce Developer', 'Go & Python Back-end', 'Data Analyst'],
      desc: 'I build full-stack <b>Salesforce</b> solutions and <b>AWS</b> microservices with <b>Go</b> and <b>Python</b>, backed by a data analysis background and an Information Systems degree from <b>USP</b>.',
      ctaPrimary: 'View experience'
    },
    stats: [
      { value: YEARS_EXP, suffix: '+', label: 'years of experience' },
      { value: 3, suffix: '', label: 'companies' },
      { value: 30, suffix: '+', label: 'technologies' },
      { value: 2, suffix: '', label: 'languages' }
    ],
    about: {
      eyebrow: '// about me',
      title: 'Who I am',
      text: [
        `I'm a <b>Software Engineer</b> at <b>Rede</b>, the payments company of <b>Itaú Unibanco</b>. I work on the journey that onboards new merchants, from screens and business rules in <b>Salesforce</b> to the <b>Go</b> APIs on <b>AWS</b> that connect the CRM to the bank's systems.`,
        `I came to engineering through data. While studying Information Systems at <b>USP</b>, I single-handedly built a full statistical analysis app in <b>R Shiny</b> at Inmetro, and at Itaú BBA I worked with <b>credit risk</b> models. I joined Rede as a Salesforce intern, was hired as an engineer, and today I lead entire workstreams, such as moving the onboarding integrations to the bank's new API governance.`,
        'That path left me with a way of working: understand the problem deeply before writing code, measure the result and leave everything documented for whoever comes next. I also like building on my own: automations and data pipelines with <b>n8n</b>, and developer tools powered by <b>generative AI</b>.'
      ],
      facts: [
        { icon: 'fa-solid fa-location-dot', label: 'Location', value: 'São Paulo, Brazil' },
        { icon: 'fa-solid fa-graduation-cap', label: 'Education', value: 'Information Systems — USP' },
        { icon: 'fa-solid fa-language', label: 'Languages', value: 'Portuguese (native) · English (fluent)' },
        { icon: 'fa-solid fa-cake-candles', label: 'Age', value: `${AGE} years old` },
        { icon: 'fa-solid fa-gamepad', label: 'Interests', value: 'Origami, games, physics, music and design' }
      ]
    },
    skills: {
      eyebrow: '// stack',
      title: 'Skills',
      sub: 'Technologies I use every day, from CRM to the cloud.',
      cats: ['Languages', 'Salesforce', 'Cloud & DevOps', 'Databases', 'Frameworks', 'Tools']
    },
    experience: {
      eyebrow: '// journey',
      title: 'Experience',
      sub: 'From data analysis to software engineering.',
      toolsLabel: 'Technologies',
      knowledgeLabel: 'Knowledge',
      readMore: 'Show details',
      readLess: 'Show less',
      moreBtn: 'Earlier experience',
      lessBtn: 'Hide earlier experience',
      items: {
        rede: {
          meta: 'Payments · Itaú Unibanco group · <b>100+ deliveries</b>',
          roles: [
            {
              title: 'Junior Software Engineer · Business Creation and Management',
              date: 'Jan 2026 — present',
              current: true,
              bullets: [
                'Led the migration of merchant onboarding in <b>Salesforce</b> to the bank\'s <b>new API governance</b>. I mapped 27 integrations by gateway, implemented the calls in <b>Apex</b> with <b>OAuth2/STS</b>, <b>mTLS</b> and tracing headers, and aligned the migration with 4 API-owning teams. I ran the pilot with no legacy calls, then monitored the rollout in <b>Datadog</b>: 14 integrations migrated and 8 retired.',
                'Was the focal point for <b>merchant grouping</b>, the flow that mirrors rates across companies in the same group and that almost no one on the team knew. I diagnosed 8 issues and 5 improvements with root causes, fixed the critical ones, designed the move to a new <b>grouping API</b> and delivered the ownership chain by CNPJ: the flow\'s tickets dropped <b>67%</b>, from 17 to 5.5 per month.',
                'Adapted onboarding to the <b>alphanumeric CNPJ</b>, the new company ID format set by the Brazilian tax authority. I updated registration data and the proposal lookup in <b>Apex</b> and <b>LWC</b>, and tested end to end the proposal management, account status and onboarding tracking screens. The work shipped in stages between April and August 2026.',
                'Built the <b>Angular micro-frontend</b> and the <b>Go APIs</b> of a dashboard for sales managers with a smart summary generated by <b>generative AI</b>. I built the APIs that feed the dashboard, integrated the front end into the sales web portal and took both parts to production in about a month.'
              ]
            },
            {
              title: 'Junior Software Engineer · Rede Sales Journey',
              date: 'Dec 2024 — Dec 2025',
              bullets: [
                'Led the refactoring of the <b>Rede card machine onboarding journey</b> in the sales CRM, rebuilding screens and API integrations with <b>Apex</b>, <b>LWC</b> and <b>Flow</b>. I rewrote the bank account screen, switched to a new bank account service, added the bank account lock and fixed Pix pricing and selection in the flow.',
                'Built the new <b>business onboarding formalization</b>, integrated with <b>business account opening</b>: <b>LWC</b> screens for bank account, address and signature in 4 modes, the payload transformation and the status triggers for the <b>Go</b> service that sends the proposal to registration. I shipped it in stages, from formalization and renegotiation in July to the integrated journey at year end.',
                'Built a <b>tactical management dashboard in LWC</b> that centralizes performance data (visits and appointments) in charts and tables, giving managers real-time visibility into goals. I shipped the first version and three iterations between February and April 2025.',
                'Created a <b>Go middleware</b> that lets the CRM look up the logical number of each merchant\'s terminals in a system with no direct integration. Exposed through <b>AWS API Gateway</b> (VPC endpoint), with secrets in <b>Secrets Manager</b>, deployed on <b>EKS</b>; I created the repository, tested it across three environments and still maintain it.',
                'Took part in removing <b>Salesforce CPQ</b>, a critical package in the sales journey. I mapped the package queries and writes, replaced them with proposal APIs in the business formalization and renegotiation <b>Flows</b>, rebuilt contract creation and supported the go-live; the package was shut down with the journey working.'
              ]
            },
            {
              title: 'Salesforce Developer Intern',
              date: 'Jun 2023 — Dec 2024',
              bullets: [
                'Developed the new <b>onboarding flow for individual customers</b> in Salesforce, with <b>LWC</b> screens and business rules in <b>Apex</b> and <b>Flow</b>. I followed the flow end to end, from refining stories with the business team to testing and release to production. The flow opened onboarding to individual customers within the same sales journey.',
                'Built a <b>log monitoring system</b> for the onboarding journey: I collected Salesforce events, automated data processing and delivery to <b>AWS</b>, and built performance dashboards to track volume, errors and time spent at each step. Problems started showing up on the dashboards instead of requiring manual log searches.',
                'Helped build <b>Go APIs</b> integrating external services with Salesforce, implementing endpoints and tests and shipping through <b>CI/CD</b> pipelines, in sprints with the product team. It was my first contact with Go and with CRM-to-cloud integrations, the base of what I do today.'
              ]
            }
          ]
        },
        itau: {
          meta: 'Credit Risk · Itaú BBA',
          roles: [
            {
              title: 'Credit Risk Intern',
              date: 'Dec 2022 — May 2023',
              bullets: [
                'Worked with <b>statistical forecasting models</b> applied to the credit market, used to estimate losses and portfolio behavior and to support the calibration of risk parameters.',
                'Modeled, monitored and automated <b>risk parameters</b> with <b>Python</b>, including <b>LGD (Loss Given Default)</b> mitigation for secured operations.',
                'Monitored provisioning pipelines (<b>BRGAAP</b>, <b>IFRS 9</b>, FX).',
                'Built reports, dashboards, views and statistical tests with <b>SQL</b>, <b>VBA</b> and <b>Excel</b> to support business decisions.'
              ]
            }
          ]
        },
        inmetro: {
          meta: 'Research grant',
          roles: [
            {
              title: 'Application Developer (R Shiny)',
              date: 'Apr 2022 — Apr 2023',
              bullets: [
                'Designed and built a <b>full-stack web application</b> in <b>RShiny</b> to automate statistical and <b>machine learning</b> analyses: data import, 2D/3D charts and customizable reports.',
                'Back-end in <b>R</b> and <b>Python</b> automating data transformation and hypothesis tests (<b>ANOVA</b>, <b>T-Test</b>, <b>MANOVA</b>).',
                'Wrote <b>web scraping (Selenium)</b> scripts to collect social media data about Inmetro.'
              ]
            }
          ]
        },
        dasi: {
          meta: 'Student organization · USP',
          roles: [
            {
              title: 'Designer',
              date: 'Mar 2020 — Dec 2021',
              bullets: [
                'Created visual identity, logos, banners and posters for <b>Information Systems Student Association</b> events.',
                'Designed the website for <b>SSI</b> (Information Systems Week), with <b>HTML</b>, <b>CSS</b>, <b>JavaScript</b> and <b>React</b>.',
                'Produced <b>videos</b> and <b>advertising</b> pieces, and ran <b>design research</b> to guide the association’s communication.',
                'First experience with real requests, deadlines and teamwork.'
              ]
            }
          ]
        },
        elite: {
          meta: 'Campinas, Brazil',
          roles: [
            {
              title: 'Scholarship — Exam Reviewer',
              date: 'Feb 2019 — Feb 2020',
              bullets: [
                'Reviewed university entrance exam questions, mock tests and exams across subjects, alongside teachers and tutors.',
                'Helped write new tests, assessing question quality and clarity.'
              ]
            }
          ],
          tools: ['Math', 'Physics', 'Chemistry', 'Portuguese', 'English']
        }
      }
    },
    projects: {
      eyebrow: '// projects',
      title: 'Projects',
      sub: 'What I built at Rede, plus my personal and academic projects.',
      workLabel: 'At Rede',
      personalLabel: 'Personal and academic',
      roleLabel: 'My role',
      resultLabel: 'Result',
      problemLabel: 'Problem',
      solutionLabel: 'Solution',
      work: [
        {
          title: 'Merchant grouping: stabilization and a new grouping API',
          summary: 'I became the focal point for the flow that mirrors negotiated rates across companies in the same group. It reached 18 support tickets in a month and almost no one on the team knew it. I diagnosed the failures, fixed the critical ones, designed the move to a grouping API, and the flow\'s tickets dropped 67%.',
          stats: [
            { value: '−67%', label: 'tickets per month (17 → 5.5)' },
            { value: '8 + 5', label: 'issues and improvements diagnosed' },
            { value: '6 months', label: 'as focal point' }
          ],
          problem: 'Grouping links a customer\'s merchants so the rates negotiated for one are mirrored to the others, which requires a shareholding link and the same economic group. The logic was spread across legacy code and several systems, errors were neither handled nor measured, and the knowledge sat with a developer who was leaving. In June 2026 the flow reached 18 tickets; 70% of them were about rate mirroring.',
          solution: 'A full diagnosis of the flow, separating quick fixes from structural ones. The journey moved from stale account data in the CRM to a grouping API, with a feature-flag pilot, retries and integration logs. It also gained a corporate ownership chain lookup by CNPJ and an error-tagging standard with business error codes.',
          role: [
            'Took over from the departing developer and wrote the diagnosis: 8 issues and 5 improvements, each with root cause, impact, volume and fix options with estimates.',
            'Fixed regrouping after ungrouping, group activation, a wrong redirect, the error messages and the company name field.',
            'Led the inception of the new grouping API, organized the meeting with the API-owning team and documented the migration. The document became the basis for the PO\'s business rules.',
            'Analyzed CNPJ overlap across groups and delivered the ownership chain by CNPJ on back end and front end.',
            'Represented the journey at the recurring-issues kick-off with about 22 people from other teams.',
            'Defined the tagging standard and error codes, did code review and pairing with the developers who built the migration, and documented the domain for the team.'
          ],
          result: 'The flow\'s tickets dropped from 17 to 5.5 per month (−67%), comparing May–June with July–August 2026. It was a team result, with the diagnosis and critical fixes led by me. The business area thanked us in writing for the speed, my mapping became the model requested for renegotiation, and the migration to the grouping API is in a feature-flag pilot.'
        },
        {
          title: 'Migration to the new API governance',
          summary: 'Led the migration of the onboarding integrations in Salesforce to the bank\'s new API gateways, with strong authentication.',
          problem: 'The bank started requiring every integration to go through new gateways with strong authentication and scheduled the legacy gateway shutdown. The onboarding front had no map of the routes it used.',
          solution: 'An inventory of 27 integrations, with the source Apex class and the new equivalent for each. Calls rewritten with STS (OAuth2), mTLS and tracing headers, validated in a controlled pilot and monitored in Datadog during rollout.',
          role: [
            'Mapped the routes by gateway and classified each one as migrate, retire or pending.',
            'Implemented the new calls in the CRM.',
            'Aligned the migration with 4 API-owning teams and proposed an intermediate service for a gateway being retired.',
            'Ran the pilot and investigated residual legacy calls by profile, queue and time of day.'
          ],
          result: '14 integrations migrated, 8 retired and 5 pending. The pilot ran 4 onboardings, 2 renegotiations and 1 grouping with real data and no legacy calls.'
        },
        {
          title: 'Salesforce CPQ removal',
          summary: 'Took part in removing a critical managed package from the CRM, replacing package access with APIs in the sales journey flows.',
          problem: 'Formalization and renegotiation depended on the Salesforce CPQ package, which was being shut down. Sales operations could not stop.',
          solution: 'Mapping of the queries and writes on the package objects, replacement with proposal APIs (lookup and upsert) and refactoring of the Flows and of contract creation.',
          role: [
            'Mapped the queries and writes the flows made on the package, including contract creation.',
            'Replaced that access with the proposal APIs and refactored the business formalization and renegotiation Flows.',
            'Removed the code that was no longer used.',
            'At go-live, helped fix Apex class permissions by user profile.'
          ],
          result: 'Package shut down with formalization and renegotiation working.'
        },
        {
          title: 'Secure logging with PII masking',
          summary: 'Came up with and coordinated a layer that masks sensitive data in logs, 3rd place in an internal security hackathon.',
          problem: 'Every team re-implemented masking of personal IDs, company IDs, e-mails, phone numbers and tokens in logs, with no common standard.',
          solution: 'A reusable layer that masks sensitive data before logs reach the observability tool, without replacing it. The MVP was a Python SDK shown in an AWS Glue job with CloudWatch, using fake data.',
          role: [
            'Wrote the entry case on my own; it was selected for the MVP phase and chosen by the team in a vote among 3 proposals.',
            'Coordinated the 5-person team and, halfway through, cut the scope to deliver working masking only.',
            'Tested the component in a Node application, supported the documentation and opened the pitch.',
            'The SDK was written by teammates.'
          ],
          result: '3rd place. The project was taken forward for evaluation.'
        }
      ],
      personalWork: [
        {
          title: 'Data platform on n8n: ERP, time tracking, tickets and tasks in one database',
          summary: 'I built an integration platform on n8n that brings data from an ERP, Clockify, GLPI and Microsoft Planner into one PostgreSQL database. An orchestrator schedules the loads, each source has its own ETL sub-workflow, and every run is logged route by route, ready for reports and a monitoring panel.',
          stats: [
            { value: '4', label: 'sources in one database: ERP, time, tickets and tasks' },
            { value: '30 min', label: 'between automatic syncs' },
            { value: '6 years', label: 'of time-tracking history loaded' }
          ],
          problem: 'Financial data, hours worked, IT tickets and tasks were spread across four systems, with no single place to cross them. Each API had its own rules: pagination, volume limits, session-based authentication, years of history. And there was no way to tell whether a load had run in full, failed halfway or saved only part of the data.',
          solution: 'An orchestrator workflow runs every 30 minutes on business days and calls one sub-workflow per source, either in full mode or for the last 3 months only. Each sub-workflow marks its route as pending, pages through the API, flattens the JSON into columns, builds a dynamic UPSERT and writes only what changed, logging how many records it received and changed in a control table. A single webhook router, with a token and a 404 fallback, handles outside calls and answers 202 on long routes, which keep running in the background.',
          role: [
            'Designed the orchestration: cron scheduling, a full mode and a last-3-months mode, and a lock that prevents two runs at the same time.',
            'ERP: 15 routes, including orders, customers, payables and receivables, bank statements, cost centers, invoices, purchase and service orders, products and categories. Pages of 250 records, a filter by modification date and an UPSERT that only touches new or changed rows.',
            'Clockify: users, projects, clients and tags, plus the detailed time report with 6 years of history, split into 2-month chunks and paged at 1,000 records. Later I extended it to tasks, user groups, attendance and hourly rates, with safe removal of entries deleted at the source.',
            'GLPI: a session handshake (initSession) before the queries, and normalization of responses that come in different shapes.',
            'Microsoft Planner and Teams through Microsoft Graph, with Entra ID client credentials: users, licenses, groups, members, channels, plans, buckets, tasks, assignees, checklists and comments across 11 tables. Details are fetched in batches of 400 tasks and saved in a single INSERT, UPDATE and DELETE statement.',
            'A control table with the status, records received, records changed and error message of each route. It feeds the progress bar and the details list in the panel.',
            'Auxiliary tables built with CTEs and UPSERT, such as the processing status of each cost center, so later integrations do not reprocess what was already read.',
            'Tested schema changes locally with PGlite before applying them. I also rebuilt a production table with backup and restore, checking the result against the snapshot.',
            'Wrote the technical documentation for every workflow, with architecture, payloads, nodes and a debugging guide, on a Docusaurus site.'
          ],
          result: 'Data from all four sources now lives in one database, refreshed on its own every 30 minutes on business days, with every run auditable route by route. When a route fails, the panel shows which one and why, and a new run can be started for the last 3 months only.'
        },
        {
          title: 'Statistical analysis and data visualization platform in R Shiny',
          summary: 'A full web app for analyzing data without writing code. The user uploads a spreadsheet and gets 16 kinds of interactive 2D and 3D charts, assumption checks and 14 hypothesis tests, each with an automatically written interpretation of the result. I wrote all of the code myself, across three versions, up to its release on the web.',
          stats: [
            { value: '16', label: 'interactive chart types, in 2D, 3D and mesh' },
            { value: '14', label: 'hypothesis tests with automatic interpretation' },
            { value: '81 pages', label: 'of user manual' }
          ],
          problem: 'Metrology researchers and labs needed to visualize measurements and compare groups with statistical rigor, but relied on coding in R or on expensive, rigid tools. Picking the right test, checking its assumptions and reading the p-value also required knowledge that not every user had.',
          solution: 'An R Shiny app organized into three areas, basic charts, data assessment and hypothesis tests, plus 3D mesh surfaces. Data comes in from an Excel file, from an editable spreadsheet on the screen itself or from sample datasets. The app checks the assumptions, runs the chosen test with no buttons to press and explains the result in plain text. The architecture is modular: one function per screen, reusable generic layouts and chart functions kept apart from the interface.',
          role: [
            'Wrote all of the code myself, in about 100 commits and three versions: a prototype, a full rewrite with a modular architecture and a final version with generic layouts, its own styling and error handling.',
            'Interactive charts with plotly. In 2D: histogram (cumulative included), density, ridges, box plot, violin, beeswarm, dot plot, error chart (standard deviation, standard error or confidence interval), line chart and several charts side by side. In 3D: histogram, density, scatter, beeswarm and bar charts, plus mesh surfaces built from multi-sheet spreadsheets. All with control over title, axes, legend and colors, and PNG download.',
            'Data assessment: normality with Shapiro-Wilk, Kolmogorov-Smirnov, QQ plots, skewness and kurtosis; homogeneity of variances with Levene, Bartlett, Fligner-Killeen and the F test; transformations toward normality; Mauchly\'s sphericity test; and outlier detection and removal.',
            'Hypothesis tests: one-sample, independent and paired t tests; Wilcoxon in the same three forms; the sign test; one-way ANOVA with Tukey post hoc, repeated measures and mixed ANOVA; ANCOVA with adjusted means; MANOVA with Box\'s M; Kruskal-Wallis with Dunn post hoc; and Friedman. Each test reports effect size (Cohen\'s d, Wilcoxon r, eta squared) and an automatic reading of the p-value.',
            'Data input from Excel, from an editable spreadsheet that drops empty rows and columns on its own, or from 8 sample datasets. Global settings for significance level, rounding and chart colors.',
            'User experience: loading indicators on every screen, clear error alerts, automatic calculation, an in-app tutorial and numbered menus.',
            'Wrote the user manual, 81 pages with 122 images and diagrams of every flow, co-authored with a researcher.',
            'Published the app on the web through shinyapps.io.'
          ],
          result: 'A tool that takes the user from a spreadsheet to an already interpreted statistical result, bringing more than 30 R libraries together in a single interface. The app was published on the web and documented end to end, including for people who have never coded.'
        },
        {
          title: 'Chrome extension that collects ERP data and feeds n8n',
          summary: 'A Manifest V3 extension in React and TypeScript that reads ERP reports with the user\'s session, sends everything to n8n and tracks each sync in a side panel. I made it stable in production, wrote its test suite and built the CI/CD pipeline with automatic releases.',
          problem: 'Part of the ERP data, such as cost center reports, invoices and employee records, only exists on the system\'s screens, with no API. The previous version depended on an intermediate Flask server and had no tests. In real use it locked up the n8n server, ran services twice and marked failed loads as done.',
          solution: 'The extension now talks straight to the n8n router, with no intermediate server. It reads pages, internal JSON and the ERP REST API with the login cookie, decodes ISO-8859-1 and sends data in batches, always with a token. The side panel shows each service\'s progress, its last run and the reason for every failure. An offline test suite and a GitHub Actions pipeline validate every version.',
          role: [
            'Panel services: cost center report, recurring expenses, employees with benefits and dependents, sales and service invoices, Planner sync and the API population card. That card has a progress bar, failed routes, per-route details and a button to end a stuck run.',
            'Cost center report as a server-driven worker: n8n hands out the next URL, the extension fetches it and sends the data back, pausing between calls and stopping after 3 failures in a row.',
            'Production hardening: polling went from 3 to 15 seconds when idle, with no overlapping requests, which ended the n8n database lockups. An exclusive Web Locks lock prevents duplicate runs, empty n8n responses now count as failures, accents were fixed with ISO-8859-1, and the extension reads the ERP\'s new pager.',
            'Tests: 23 suites and about 190 tests with Vitest, all offline, with a fake network that fails any unmocked call, in-memory Chrome APIs and fake timers.',
            'CI/CD on GitHub Actions: automatic PRs from fix and feature branches to develop and from develop to main, type checking, an 80% coverage gate, package build and GitHub Release on merge, a detailed summary of every job and a Microsoft Teams notice.',
            'Re-running only the failed jobs, skipping tests when nothing in the extension changed, monthly Dependabot updates in safe groups, and a single source for the version number, package.json.',
            'README, an AGENTS.md with rules for AI agents, and technical documentation for every service.'
          ],
          result: 'Two versions shipped through the automated pipeline and a third one ready. The extension became stable in production: no more server lockups, duplicate runs or loads falsely marked as done. Every change goes through the tests and the coverage gate before becoming a release.'
        },
        {
          title: 'lc: a LibreChat coding agent in the terminal',
          summary: 'A TypeScript CLI that connects the terminal to a LibreChat agent. The agent decides what to do and the tools run on the developer\'s machine, with approval for every write and every command, and any task can be undone with git.',
          problem: 'Through LibreChat\'s agents API, server tools that need approval are blocked, with no pause for a human. That ruled out a safe coding agent: it either did nothing or did everything without confirmation.',
          solution: 'The tools moved to the client. The CLI talks to the agent through the streaming Responses API (SSE), runs each tool call locally and sends back the result. Reads run freely; writes show the diff and commands show the line before running. The user approves, denies or allows that kind of action for the rest of the session.',
          role: [
            'Agent loop with a step limit, an SSE parser following the Open Responses format, and interactive, one-shot, continue-last-conversation and raw-stream trace modes.',
            'Read tools (list, read, grep, glob, git status and git diff) and write tools (exact-match edits, file writes and command execution).',
            'Undo with git: before the first write of each task, a detached commit stores the folder\'s state without touching the branch, the index or the stash. The undo itself can be undone.',
            'Sandbox: paths locked to the project root, symlinks included; .env files, keys and credentials blocked; a list of destructive commands that never run, such as rm -rf, git push --force and curl | sh; and commands run without the environment variables that hold keys and tokens.',
            '23 Vitest tests covering the SSE parser, the tools, the sandbox, the blocked commands list, undo and the loop against a mock server.'
          ],
          result: 'A coding agent that works in the developer\'s repository, with human approval and safe undo, without relying on server tools. About 1,560 lines of TypeScript.'
        }
      ],
      code: 'Code',
      all: 'See all on GitHub',
      items: {
        ShinyHealthCare: "Shiny app for statistical independence tests (Chi-Square and Fisher's Exact) on health data.",
        InmetroAnalize: 'Social media web scraping for data analysis about Inmetro.',
        generatorTools: 'Generator of valid Brazilian RG, CPF and CNPJ numbers for software testing.',
        BashChat: 'Client-server chat between terminals, written entirely in Bash.',
        EstruturasDeDados: 'My own implementations of classic data structures in Java.',
        x86_prime_numbers: 'Prime number calculation in x86 Assembly, handling pointers and addresses directly.'
      }
    },
    education: {
      eyebrow: '// education',
      title: 'Education',
      degree: "Bachelor's in Information Systems",
      school: 'University of São Paulo (USP) · EACH · 2020 — 2024',
      text: [
        'A computing degree with a solid foundation in <b>algorithms and data structures</b>, <b>databases</b>, <b>operating systems</b>, <b>networks</b>, <b>distributed systems</b> and <b>artificial intelligence</b>, plus statistics and multivariate analysis.',
        'The program also has a <b>business and product</b> side, with IT project management, entrepreneurship, business administration and economics, and interface design (HCI): the foundation for turning requirements into products people want to use.'
      ],
      groups: [
        { label: 'Computing', items: ['Algorithms & Data Structures I and II', 'Algorithm Analysis', 'Object-Oriented Programming', 'Databases I and II', 'Operating Systems', 'Computer Networks', 'Computer Architecture', 'Distributed Systems', 'Artificial Intelligence', 'Theory of Computation', 'Statistics & Multivariate Analysis', 'Programming Challenges'] },
        { label: 'Business & product', items: ['Information Systems Engineering', 'IT Project Management', 'Entrepreneurship in Computing', 'Business Administration & Economics', 'HCI & Interface Design', 'Digital Culture'] }
      ],
      salesforce: {
        title: 'Salesforce Trailhead',
        meta: 'Trailblazer Ranger · 108 badges · 83,225 points · 23 trails',
        text: 'Continuous learning on the Salesforce platform, with <b>2 superbadges</b> (graded hands-on challenges) and <b>2 official certifications</b>.',
        highlights: ['Superbadge: LWC Specialist', 'Superbadge: Prompt Builder Templates', 'Certified JavaScript Developer', 'Certified AI Associate'],
        groups: [
          { label: 'Development', items: ['Apex (Triggers, Testing, Integrations)', 'Lightning Web Components', 'LWC Testing', 'Modern JavaScript', 'SOQL', 'Salesforce CLI / VS Code', 'Apex Replay Debugger', 'APIs & Postman', 'Lightning Design System', 'Web Accessibility'] },
          { label: 'Automation & integration', items: ['Flow (Screen, Record-Triggered, Scheduled)', 'Flow Orchestration', 'External Services', 'MuleSoft Composer', 'OmniStudio', 'Approval Processes'] },
          { label: 'AI & Agentforce', items: ['Agentforce', 'Agent Actions', 'Prompt Builder', 'Data 360', 'Trust Layer', 'Generative AI', 'NLP'] }
        ],
        cta: 'View Trailhead profile'
      },
      english: {
        title: 'English Language Course',
        meta: 'Cultura Inglesa · Campinas, Brazil · 2013 — 2017',
        text: 'Four years of study, from <b>Intermediate</b> to <b>Upper Advanced</b>. The foundation that lets me use English every day at work: technical documentation, courses and international certifications.',
        tags: ['Intermediate → Upper Advanced', 'Fluent English', 'Full professional proficiency']
      },
      credsTitle: 'Certifications',
      awardsTitle: 'Recognition',
      awards: [
        { icon: 'fa-solid fa-medal', name: 'Merit recognition · Itaú Unibanco', year: '2026' },
        { icon: 'fa-solid fa-trophy', name: '"Team of Phenomena" award (team) · Rede', year: '2024' }
      ]
    },
    contact: {
      eyebrow: '// contact',
      title: "Let's talk?",
      text: 'Open to opportunities, projects and conversations about software engineering, Salesforce and cloud.',
      email: 'Send an email',
      cv: 'Download CV',
      location: 'Location',
      locationValue: 'São Paulo — Brazil',
      emailLabel: 'Email',
      beacons: 'All my links',
      share: 'Share'
    },
    footer: { rights: 'All rights reserved.', privacy: 'Privacy', terms: 'Terms' },
    toTop: 'Back to top',
    skip: 'Skip to content',
    copied: 'Email copied!'
  }
};
