export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  updated?: string;
  relatedSlugs?: string[];
  sources?: { label: string; url: string }[];
  destination?: "/servicos" | "/plaquinhas" | "/contato";
  readMinutes: number;
  category: string;
  content: { heading?: string; paragraphs: string[] }[];
}

export const posts: Post[] = [
  {
    slug: "por-que-ter-um-site-profissional",
    title: "Por que sua empresa precisa de um site profissional em 2026",
    description:
      "Um site profissional é o principal canal de credibilidade da sua marca. Veja por que investir em desenvolvimento web dedicado gera mais autoridade e vendas.",
    date: "2026-07-15",
    updated: "2026-12-13",
    readMinutes: 5,
    category: "Estratégia Digital",
    content: [
      {
        paragraphs: [
          "Em 2026, ter presença digital deixou de ser diferencial — virou pré-requisito. Antes de fechar qualquer negócio, o cliente pesquisa sua marca no Google. E o que ele encontra ali define se você entra na disputa ou some da lista.",
        ],
      },
      {
        heading: "Credibilidade que redes sociais não entregam",
        paragraphs: [
          "Um perfil no Instagram é território alugado. Um site profissional é território próprio: domínio, identidade, controle total sobre a experiência.",
          "Um site com informações claras, contatos verificáveis, boa leitura no celular e exemplos de trabalho permite que o cliente avalie a empresa antes de entrar em contato.",
        ],
      },
      {
        heading: "Performance vira conversão",
        paragraphs: [
          "Uma página rápida reduz atritos na navegação. Acompanhe o carregamento e os contatos recebidos antes e depois de mudanças para descobrir o que realmente ajuda o seu público.",
        ],
      },
    ],
  },
  {
    slug: "landing-page-vs-site-institucional",
    title: "Landing Page ou Site Institucional: qual escolher?",
    description:
      "Entenda a diferença entre uma landing page de alta conversão e um site institucional — e descubra qual formato faz mais sentido para o seu negócio.",
    date: "2026-06-28",
    readMinutes: 4,
    category: "Desenvolvimento Web",
    content: [
      {
        paragraphs: [
          "As duas soluções resolvem problemas diferentes. Escolher errado significa perder dinheiro em tráfego pago ou perder autoridade orgânica.",
        ],
      },
      {
        heading: "Landing Page",
        paragraphs: [
          "Uma página única, focada em um objetivo: capturar leads, vender um produto, agendar uma reunião. Ideal para campanhas de Google Ads, Meta Ads e lançamentos.",
        ],
      },
      {
        heading: "Site Institucional",
        paragraphs: [
          "Múltiplas páginas que apresentam sua empresa, serviços, portfólio e conteúdo. Constrói autoridade orgânica no Google ao longo do tempo e sustenta toda a operação comercial.",
        ],
      },
      {
        heading: "O ideal? Os dois trabalhando juntos.",
        paragraphs: [
          "Site institucional como base de autoridade + landing pages específicas para cada campanha. Essa é a arquitetura que gera resultado consistente.",
        ],
      },
    ],
  },
  {
    slug: "seo-tecnico-que-funciona",
    title: "SEO técnico: o que realmente move o ponteiro no Google",
    description:
      "Meta tags, dados estruturados, Core Web Vitals e arquitetura de conteúdo. Um guia prático de SEO técnico para quem quer aparecer na primeira página.",
    date: "2026-06-10",
    updated: "2026-12-13",
    sources: [{label:"Google Search Central — Core Web Vitals",url:"https://developers.google.com/search/docs/appearance/core-web-vitals"},{label:"Google Search Central — Dados estruturados",url:"https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"}],
    readMinutes: 6,
    category: "SEO",
    content: [
      {
        paragraphs: [
          "SEO não é sobre truques. É sobre entregar a melhor resposta para uma busca — e sinalizar isso claramente para o Google.",
        ],
      },
      {
        heading: "Core Web Vitals",
        paragraphs: [
          "As metas de boa experiência são LCP até 2,5 s, INP até 200 ms e CLS até 0,1 no percentil 75 dos dados reais. Bons indicadores ajudam a experiência, mas não garantem uma posição no Google.",
        ],
      },
      {
        heading: "Dados estruturados (Schema.org)",
        paragraphs: [
          "Dados estruturados coerentes com o conteúdo visível ajudam os mecanismos de busca a interpretar páginas e entidades. A exibição de resultados enriquecidos depende dos requisitos de cada tipo e não é garantida.",
        ],
      },
      {
        heading: "Arquitetura semântica",
        paragraphs: [
          "Um H1 por página. Hierarquia clara de H2/H3. URLs limpas. Links internos com âncoras descritivas. O básico bem feito supera qualquer black hat.",
        ],
      },
    ],
  },
  {
    "slug": "quanto-custa-um-site-profissional",
    "title": "Quanto custa criar um site profissional? Guia de preços e orçamento",
    "description": "Entenda o que determina o preço de um site, como comparar propostas e calcular o investimento inicial e os custos de manutenção.",
    "date": "2026-12-13",
    "readMinutes": 2,
    "category": "Preços e contratação",
    "destination": "/contato",
    "relatedSlugs": [
      "quanto-custa-manter-um-site",
      "como-contratar-desenvolvedor-de-sites",
      "landing-page-vs-site-institucional"
    ],
    "content": [
      {
        "paragraphs": [
          "O valor de um site profissional depende do número de páginas, do design, das funcionalidades e do suporte contratado. Uma página simples costuma exigir menos trabalho que um site institucional completo; uma loja virtual ou sistema personalizado exige integrações e testes adicionais. A ReisDevX prepara propostas conforme o escopo, sem prometer um preço único para todos os projetos."
        ]
      },
      {
        "heading": "O que entra no orçamento?",
        "paragraphs": [
          "A criação pode incluir planejamento, identidade visual aplicada ao site, desenvolvimento responsivo, formulário ou WhatsApp, configuração de domínio, metadados de SEO e publicação. Confirme quantas páginas, revisões e integrações estão incluídas e se textos e fotografias serão fornecidos pelo cliente.",
          "Se o projeto precisa de pagamentos, cadastro de usuários, painel administrativo, catálogo com filtros ou gestão de estoque, o trabalho de implementação e manutenção muda. Não compare uma proposta de página única com um sistema completo apenas pelo preço."
        ]
      },
      {
        "heading": "Como calcular o investimento total",
        "paragraphs": [
          "Separe o preço de desenvolvimento dos custos recorrentes de domínio, hospedagem, e-mail profissional e manutenção. Um exemplo puramente ilustrativo: se a criação custasse R$ 1.000, a hospedagem R$ 30 por mês e o domínio R$ 50 por ano, o primeiro ano somaria R$ 1.410, sem incluir manutenção ou ferramentas opcionais. Esses números são apenas uma demonstração de cálculo, não uma tabela de preços ou oferta da ReisDevX."
        ]
      },
      {
        "heading": "Como pedir um orçamento em Itanhém ou em outra cidade",
        "paragraphs": [
          "Descreva sua empresa, objetivo, referências de visual, quantidade de páginas e funções indispensáveis. Informe se já possui domínio e se precisa atualizar o conteúdo por conta própria. Com esse briefing, é possível dimensionar o projeto sem cobrar por recursos que você não usa."
        ]
      },
      {
        "heading": "Como escolher a proposta certa",
        "paragraphs": [
          "Verifique o portfólio, propriedade do domínio, regras de pagamento, prazo, revisões e condições de suporte. Peça uma descrição de como será feito o SEO técnico e lembre-se: criação de site não inclui garantia de primeira posição no Google. A ReisDevX atende remotamente a partir de Itanhém, Bahia, e pode preparar um orçamento para a sua necessidade."
        ]
      },
      {
        "heading": "Como comparar dois orçamentos na prática",
        "paragraphs": [
          "Imagine dois projetos com o mesmo visual: um apresenta cinco páginas e um botão de contato; o outro permite que funcionários editem produtos, recebe pagamentos e controla pedidos. O segundo exige regras de negócio, integração com serviços, testes e manutenção. Solicite uma proposta que separe o que está incluído, o que é opcional e o que será cobrado depois.",
          "Antes de decidir, pergunte quem será titular do domínio, quais arquivos serão entregues, como funcionam as revisões e se existe cobrança de manutenção. Se você já tem um site, inclua a migração de URLs e o cuidado com páginas que já recebem visitas."
        ]
      }
    ]
  },
  {
    "slug": "criacao-de-sites-em-itanhem-bahia",
    "title": "Criação de sites em Itanhém, Bahia: guia para empresas locais",
    "description": "Veja como escolher um site profissional para o comércio e os serviços de Itanhém, com atendimento remoto e soluções adequadas ao seu negócio.",
    "date": "2026-12-13",
    "readMinutes": 2,
    "category": "Itanhém e região",
    "destination": "/servicos",
    "relatedSlugs": [
      "quanto-custa-um-site-profissional",
      "como-contratar-desenvolvedor-de-sites",
      "como-divulgar-empresa-em-itanhem"
    ],
    "content": [
      {
        "paragraphs": [
          "Empresas de Itanhém que precisam de um site podem contratar desenvolvimento web remoto sem depender de uma loja física ou de uma equipe presencial. A ReisDevX é um estúdio de desenvolvimento web de Itanhém, no Extremo Sul da Bahia, com atendimento remoto para negócios locais e de outras regiões do Brasil."
        ]
      },
      {
        "heading": "Qual site faz sentido para cada negócio?",
        "paragraphs": [
          "Para uma barbearia ou assistência técnica, uma página institucional com serviços, horários e WhatsApp pode resolver boa parte das dúvidas dos clientes. Uma clínica pode precisar de páginas para especialidades e contatos, respeitando as regras profissionais aplicáveis. Um comércio com muitos produtos pode começar com um catálogo e evoluir para vendas online quando houver necessidade."
        ]
      },
      {
        "heading": "Como aparecer nas buscas locais",
        "paragraphs": [
          "Inclua o nome real da empresa, a cidade atendida, os serviços e formas de contato no conteúdo visível. Se existir atendimento presencial elegível, mantenha o Perfil da Empresa no Google atualizado. Negócios exclusivamente online devem focar na pesquisa orgânica e não criar um endereço físico fictício. O site deve oferecer uma resposta útil, em vez de repetir a expressão Itanhém em todas as frases."
        ]
      },
      {
        "heading": "O que preparar para começar",
        "paragraphs": [
          "Reúna a identidade visual, lista de serviços, fotografias próprias ou autorizadas, informações de atendimento e exemplos do resultado desejado. Defina se os clientes devem pedir orçamento, consultar produtos ou agendar um serviço. Esses detalhes orientam o design e a estrutura das páginas."
        ]
      },
      {
        "heading": "Como contratar a ReisDevX",
        "paragraphs": [
          "Conheça os serviços e os exemplos do portfólio, envie um briefing pelo formulário de contato e confirme a proposta antes de iniciar. O atendimento remoto permite organizar o projeto, aprovar o design e acompanhar o desenvolvimento sem precisar se deslocar. A posição no Google depende de fatores externos e não pode ser garantida."
        ]
      },
      {
        "heading": "O que avaliar em um site para o público local",
        "paragraphs": [
          "Teste a página em um celular com conexão móvel e confira se o telefone, as formas de contato e os serviços aparecem sem depender de uma animação. Um visitante que pesquisa um serviço perto de casa precisa conseguir entender rapidamente o que a empresa oferece e como iniciar uma conversa.",
          "Se a empresa atende por agendamento, informe as condições reais. Se vende produtos por encomenda, explique como solicitar disponibilidade e entrega. Uma página local útil nasce dessas necessidades, não de uma lista de bairros ou cidades repetidas."
        ]
      }
    ],
    "sources": [
      {
        "label": "Google — diretrizes do Perfil da Empresa",
        "url": "https://support.google.com/business/answer/3038177?hl=pt-BR"
      }
    ]
  },
  {
    "slug": "quanto-custa-manter-um-site",
    "title": "Quanto custa manter um site por mês?",
    "description": "Saiba quais custos recorrentes podem existir depois da publicação de um site e como evitar pagar por serviços desnecessários.",
    "date": "2026-12-13",
    "readMinutes": 2,
    "category": "Preços e contratação",
    "destination": "/contato",
    "relatedSlugs": [
      "quanto-custa-um-site-profissional",
      "como-contratar-desenvolvedor-de-sites"
    ],
    "content": [
      {
        "paragraphs": [
          "Manter um site pode envolver hospedagem, renovação do domínio e serviços opcionais como manutenção, e-mail ou ferramentas de terceiros. O total mensal varia conforme o plano, o volume de acesso e as funcionalidades. Um site estático simples tende a ter menos necessidades de infraestrutura que uma loja ou aplicação com banco de dados."
        ]
      },
      {
        "heading": "Domínio e hospedagem são diferentes",
        "paragraphs": [
          "O domínio é o endereço que o cliente digita; a hospedagem disponibiliza o site na internet. O domínio geralmente é renovado em períodos anuais, enquanto a hospedagem pode ter cobrança mensal ou anual. Confirme a titularidade, os limites de uso e o preço de renovação, não apenas a promoção inicial."
        ]
      },
      {
        "heading": "O que é manutenção?",
        "paragraphs": [
          "Manutenção pode incluir atualização de conteúdo, revisão de links, correções técnicas, backup e acompanhamento de segurança. Pergunte se o serviço inclui alterações de design ou apenas correções. A criação inicial e a manutenção contínua devem aparecer separadas na proposta."
        ]
      },
      {
        "heading": "Exemplo de planejamento",
        "paragraphs": [
          "Se um domínio custasse R$ 60 por ano e a hospedagem R$ 25 por mês, a média mensal seria R$ 30, antes de manutenção e outros recursos. É um exemplo matemático, não uma cotação de fornecedores ou da ReisDevX. Serviços gratuitos também podem ter limites, termos de uso e condições que mudam."
        ]
      },
      {
        "heading": "Como evitar surpresas",
        "paragraphs": [
          "Peça uma lista de custos obrigatórios e opcionais, verifique o que acontece quando um limite é excedido e evite ativar cobrança automática sem entender as condições. Solicite orçamento para o projeto completo, incluindo o que precisará pagar depois da publicação."
        ]
      },
      {
        "heading": "Checklist para avaliar os custos recorrentes",
        "paragraphs": [
          "Liste a data de renovação do domínio, a hospedagem, os limites de armazenamento e tráfego e as integrações realmente necessárias. Registre quem controla cada conta e como cancelar ou migrar. Isso ajuda a evitar perder acesso ao próprio site quando um contrato termina.",
          "Separe também o custo de atualizar informações, corrigir problemas e criar novos conteúdos. Um site sem mensalidade de manutenção contratada pode continuar funcionando, mas ainda precisa de acompanhamento e eventuais correções."
        ]
      }
    ]
  },
  {
    "slug": "como-contratar-desenvolvedor-de-sites",
    "title": "Como contratar um desenvolvedor de sites: o que avaliar antes de pagar",
    "description": "Checklist para contratar desenvolvimento web, comparar propostas, proteger seu domínio e alinhar prazo, escopo e suporte.",
    "date": "2026-12-13",
    "readMinutes": 2,
    "category": "Desenvolvimento Web",
    "destination": "/contato",
    "relatedSlugs": [
      "quanto-custa-um-site-profissional",
      "criacao-de-sites-em-itanhem-bahia",
      "quanto-custa-manter-um-site"
    ],
    "content": [
      {
        "paragraphs": [
          "Para contratar um desenvolvedor de sites, comece pelo objetivo do projeto, compare trabalhos anteriores e solicite uma proposta com escopo definido. O melhor profissional para seu negócio é aquele que entende o problema e explica como o site será entregue, mantido e avaliado, não apenas quem apresenta o menor preço."
        ]
      },
      {
        "heading": "O que verificar no portfólio",
        "paragraphs": [
          "Abra exemplos em um celular, observe a facilidade de leitura, navegação e contato. Pergunte quais funcionalidades foram realmente implementadas e se os exemplos são projetos reais ou demonstrações. Um layout visualmente bonito é importante, mas os fluxos do cliente também precisam funcionar."
        ]
      },
      {
        "heading": "O que deve estar no contrato",
        "paragraphs": [
          "A proposta deve esclarecer páginas, funcionalidades, prazo, revisões, valores, condições de pagamento, publicação, titularidade do domínio e suporte. Confirme se o código-fonte será entregue e quais serviços externos precisam de contratação própria. Evite promessas vagas de tráfego ou vendas garantidas."
        ]
      },
      {
        "heading": "Perguntas técnicas úteis",
        "paragraphs": [
          "O site será responsivo? Existe HTTPS? Os títulos e descrições serão configurados por página? O formulário enviará uma mensagem real? Será possível manter ou atualizar o conteúdo? Como será feita a recuperação de uma versão anterior caso uma alteração cause problema?"
        ]
      },
      {
        "heading": "Contratação remota",
        "paragraphs": [
          "É possível organizar briefing, aprovações e entrega pela internet. A ReisDevX, em Itanhém, Bahia, atende remotamente empresas de diferentes regiões. Antes de contratar, envie seus objetivos e confirme as condições específicas do seu projeto."
        ]
      },
      {
        "heading": "Antes de aprovar a entrega",
        "paragraphs": [
          "Combine critérios de aceite: navegação em celular e computador, links e botões, envio de contato, páginas de erro, conteúdo revisado e acesso à hospedagem conforme o contrato. Peça demonstração de funções que serão usadas diariamente, como atualizar um catálogo ou consultar pedidos.",
          "Mantenha um canal de aprovação e registre mudanças de escopo. Um pedido novo durante o desenvolvimento pode afetar o prazo e o valor; documentar a mudança protege tanto a empresa contratante quanto o desenvolvedor."
        ]
      }
    ]
  },
  {
    "slug": "como-divulgar-empresa-em-itanhem",
    "title": "Como divulgar sua empresa em Itanhém pela internet",
    "description": "Um plano prático de presença digital para empresas locais: site, pesquisa Google, contatos, conteúdo e mensuração.",
    "date": "2026-12-13",
    "readMinutes": 2,
    "category": "Itanhém e região",
    "destination": "/servicos",
    "relatedSlugs": [
      "criacao-de-sites-em-itanhem-bahia",
      "como-conseguir-avaliacoes-google",
      "por-que-ter-um-site-profissional"
    ],
    "content": [
      {
        "paragraphs": [
          "Para divulgar um negócio em Itanhém pela internet, comece por tornar as informações da empresa fáceis de encontrar: o que vende, onde atende, como entrar em contato e quais problemas resolve. Um site próprio pode reunir essas informações e funcionar junto às redes sociais, sem depender exclusivamente de anúncios."
        ]
      },
      {
        "heading": "Organize a presença digital",
        "paragraphs": [
          "Mantenha nome, telefone e descrição coerentes nos canais oficiais. Use fotos reais ou autorizadas e explique os diferenciais com exemplos. Se recebe clientes presencialmente ou realiza atendimento presencial elegível, consulte as regras do Perfil da Empresa no Google. Não cadastre endereços fictícios."
        ]
      },
      {
        "heading": "Crie conteúdo com as perguntas dos clientes",
        "paragraphs": [
          "Uma assistência técnica pode explicar quais serviços realiza e quando vale pedir orçamento. Uma barbearia pode apresentar cortes, formas de agendamento e localização. Uma loja pode publicar informações de produtos e condições de atendimento. Responda dúvidas que realmente surgem no balcão ou no WhatsApp, evitando páginas repetidas só para mencionar cidades."
        ]
      },
      {
        "heading": "Conecte os canais",
        "paragraphs": [
          "Coloque o endereço do site no Instagram e em materiais de divulgação. Use QR Code em materiais físicos e direcione o cliente a uma página que tenha relação com sua necessidade. Solicite avaliações honestas, sem oferecer vantagens em troca de comentários positivos."
        ]
      },
      {
        "heading": "Acompanhe os resultados sem anúncios",
        "paragraphs": [
          "O Search Console permite acompanhar impressões e cliques orgânicos do Google após verificar a propriedade. Observe também os contatos recebidos e pergunte como o cliente encontrou a empresa. A partir disso, melhore as páginas que respondem às pesquisas relevantes. A ReisDevX pode ajudar a estruturar esse site para o seu negócio."
        ]
      },
      {
        "heading": "Um roteiro de quatro semanas",
        "paragraphs": [
          "Na primeira semana, revise nome, serviços, contatos e informações do site. Na segunda, organize imagens próprias e publique um guia que responda a uma pergunta frequente. Na terceira, conecte site e redes sociais com links que levem diretamente ao conteúdo procurado. Na quarta, observe as consultas e contatos recebidos e escolha uma melhoria.",
          "Não confunda impressões com vendas: uma pesquisa pode exibir sua página sem gerar clique. Compare períodos equivalentes e observe se os contatos recebidos têm relação com os serviços oferecidos."
        ]
      }
    ],
    "sources": [
      {
        "label": "Google Search Console",
        "url": "https://search.google.com/search-console/about"
      },
      {
        "label": "Google — diretrizes do Perfil da Empresa",
        "url": "https://support.google.com/business/answer/3038177?hl=pt-BR"
      }
    ]
  },
  {
    "slug": "como-conseguir-avaliacoes-google",
    "title": "Como conseguir mais avaliações no Google de forma ética",
    "description": "Aprenda a facilitar avaliações espontâneas de clientes usando links, QR Code e NFC, sem compra de avaliações ou incentivos.",
    "date": "2026-12-13",
    "readMinutes": 2,
    "category": "Reputação digital",
    "destination": "/plaquinhas",
    "relatedSlugs": [
      "plaquinha-nfc-para-avaliacoes-google",
      "como-divulgar-empresa-em-itanhem"
    ],
    "content": [
      {
        "paragraphs": [
          "A maneira adequada de conseguir avaliações no Google é facilitar o acesso ao link de avaliação e convidar clientes reais a compartilhar sua experiência. Não ofereça descontos, brindes ou pagamentos em troca de avaliações, não peça apenas notas positivas e não crie comentários artificiais."
        ]
      },
      {
        "heading": "Compartilhe o link no momento certo",
        "paragraphs": [
          "Use o link oficial de avaliações do Perfil da Empresa quando o negócio for elegível. O convite pode ser feito depois de concluir um atendimento, por uma mensagem autorizada ou por uma placa de balcão. Uma frase simples funciona: Se quiser, conte como foi sua experiência no Google. O convite deve ser opcional."
        ]
      },
      {
        "heading": "Como uma plaquinha NFC ajuda",
        "paragraphs": [
          "A placa pode ter uma tag NFC programada para o link de avaliação e um QR Code como alternativa. O cliente aproxima um celular compatível ou lê o código pela câmera. O Google pode pedir login para publicar a avaliação. A tecnologia não gera avaliações automaticamente."
        ]
      },
      {
        "heading": "Responda aos comentários com respeito",
        "paragraphs": [
          "Agradeça comentários positivos e responda críticas sem expor informações pessoais, oferecendo uma forma de conversar sobre o problema. Não pressione o cliente a alterar ou excluir uma avaliação. Use o retorno para melhorar o atendimento."
        ]
      },
      {
        "heading": "Como acompanhar",
        "paragraphs": [
          "Observe o número de avaliações autênticas ao longo do tempo e a frequência com que os clientes usam o link, se houver métricas legítimas disponíveis. Uma placa facilita o acesso, mas não garante quantidade de avaliações nem posição no Google. Conheça os modelos de plaquinhas da ReisDevX."
        ]
      },
      {
        "heading": "Como preparar o display para o atendimento",
        "paragraphs": [
          "Confira o link em um celular antes de colocar a placa no balcão. Escolha um local visível, sem bloquear passagem ou exigir que o cliente faça uma avaliação para concluir a compra. Treine a equipe para explicar a aproximação e oferecer o QR Code como alternativa.",
          "Não use um formulário que encaminhe apenas clientes satisfeitos ao Google. Todos devem poder compartilhar experiências genuínas."
        ]
      }
    ],
    "sources": [
      {
        "label": "Google — dicas para conseguir mais avaliações",
        "url": "https://support.google.com/business/answer/3474122?hl=pt-BR"
      },
      {
        "label": "Google Maps — política de conteúdo",
        "url": "https://support.google.com/contributionpolicy/answer/7400114?hl=pt-BR"
      }
    ]
  },
  {
    "slug": "plaquinha-nfc-para-avaliacoes-google",
    "title": "O que é uma plaquinha NFC para avaliações Google?",
    "description": "Entenda como funciona uma placa de acrílico com NFC e QR Code, quais celulares podem ler e como personalizar o destino.",
    "date": "2026-12-13",
    "readMinutes": 2,
    "category": "Tecnologia NFC",
    "destination": "/plaquinhas",
    "relatedSlugs": [
      "como-conseguir-avaliacoes-google",
      "como-divulgar-empresa-em-itanhem"
    ],
    "content": [
      {
        "paragraphs": [
          "Uma plaquinha NFC para avaliações é um display físico de balcão que facilita o acesso ao link de avaliação de uma empresa. A tag NFC guarda um endereço digital e um QR Code pode apresentar uma segunda maneira de abrir o mesmo link. A placa não publica avaliações sozinha."
        ]
      },
      {
        "heading": "Como usar a aproximação",
        "paragraphs": [
          "O cliente aproxima a região de leitura de um celular compatível com NFC da plaquinha. Conforme o aparelho e suas configurações, aparece uma opção para abrir o endereço. O NFC precisa estar disponível e habilitado quando o sistema exigir. Capas ou posicionamento podem influenciar a leitura."
        ]
      },
      {
        "heading": "Como usar o QR Code",
        "paragraphs": [
          "Aponte a câmera ou um leitor de QR Code para o código e abra o endereço indicado. Isso é útil quando o aparelho não suporta NFC ou quando a aproximação não funciona. O código demonstrativo mostrado no catálogo não é um link de avaliação real; a unidade personalizada deve receber o destino correto e ser testada."
        ]
      },
      {
        "heading": "O que verificar antes de comprar",
        "paragraphs": [
          "Confirme o tamanho, modelo, material, link de destino e compatibilidade. Após a configuração, teste os dois métodos de acesso com celulares diferentes. Caso deseje alterar o link no futuro, verifique antes se a tag será regravável ou se existe um redirecionamento administrável."
        ]
      },
      {
        "heading": "Modelos da ReisDevX",
        "paragraphs": [
          "A ReisDevX apresenta modelos claro e escuro, de referência 10 × 15 cm, para personalização do acesso escolhido pelo cliente. Consulte disponibilidade, preço e prazo pelo WhatsApp. As plaquinhas facilitam o acesso, mas as avaliações devem ser voluntárias e autênticas."
        ]
      },
      {
        "heading": "Cuidados na configuração e na entrega",
        "paragraphs": [
          "Solicite o endereço exato que deseja abrir e confira se ele pertence ao perfil correto. Teste o NFC e o QR Code na unidade física antes de utilizar. Se houver um redirecionamento intermediário, mantenha o controle do endereço para evitar links que deixem de funcionar.",
          "A placa deve apresentar instruções legíveis, tamanho adequado ao balcão e uma alternativa para clientes que não utilizam NFC. Não é necessário instalar aplicativos específicos na maioria dos aparelhos com leitura nativa, mas a experiência pode variar."
        ]
      }
    ]
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getAllPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}
