'use strict';
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  function initHeroTypewriter() {
    const output = $('.hero-typewriter-output');
    const reserve = $('.hero-typewriter-reserve');
    if (!output || !reserve) return;
    const parts = [...reserve.childNodes];
    const length = parts.reduce((total, part) => total + part.textContent.length, 0);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let count = 0;
    let deleting = false;
    let timer;

    function render(visible, cursor = true) {
      const content = document.createDocumentFragment();
      let remaining = visible;
      for (const part of parts) {
        if (!remaining) break;
        if (part.nodeName === 'BR') {
          content.append(part.cloneNode());
          continue;
        }
        const text = part.textContent.slice(0, remaining);
        const node = part.cloneNode(false);
        node.textContent = text;
        content.append(node);
        remaining -= text.length;
      }
      if (cursor) {
        const caret = document.createElement('span');
        caret.className = 'hero-typewriter-cursor';
        content.append(caret);
      }
      output.replaceChildren(content);
    }

    function tick() {
      if (motion.matches || document.hidden) return;
      count += deleting ? -1 : 1;
      render(count);
      let delay = deleting ? 45 : 95;
      if (count === length) {
        deleting = true;
        delay = 2400;
      } else if (count === 0) {
        deleting = false;
        delay = 650;
      }
      timer = setTimeout(tick, delay);
    }

    function start() {
      clearTimeout(timer);
      count = 0;
      deleting = false;
      render(motion.matches ? length : 0, !motion.matches);
      if (!motion.matches && !document.hidden) timer = setTimeout(tick, 500);
    }

    motion.addEventListener('change', start);
    document.addEventListener('visibilitychange', () => {
      clearTimeout(timer);
      if (!document.hidden && !motion.matches) timer = setTimeout(tick, 500);
    });
    start();
  }
  initHeroTypewriter();

  const PROJECTS = {
    mbrf: {"title": "Jantar de Premiação MBRF S.A.", "category": "Evento corporativo & premiação", "scope": "Produção de evento", "description": "A Conexão K assinou a produção do Jantar de Premiação da MBRF S.A., em um hotel sofisticado. Um evento elegante e acolhedor, pensado nos detalhes para homenagear os convidados e criar uma experiência memorável.", "images": ["mbrf-jantar-1.webp", "mbrf-jantar-2.webp", "mbrf-jantar-3.webp"], "alts": ["Convidados reunidos no salão do jantar de premiação", "Mesa de frios e ambientação do jantar de premiação", "Painel Nossa gente, nossa história com iluminação cênica"]},
    heineken: {"title": "Confra Heineken Happiness", "category": "Evento corporativo & confraternização", "scope": "Ambientação e estrutura", "description": "A XK Eventos cuidou da ambientação e da estrutura da confraternização da Heineken. O espaço recebeu os colaboradores para um momento de celebração no encerramento do ano.", "images": ["heineken-confra-foto-5.webp", "heineken-confra-foto-4.webp", "heineken-confra-foto-2.webp", "heineken-confra-foto-6.webp", "heineken-confra-foto-3.webp"], "alts": ["Entrada com pórtico de estrela vermelha da Heineken", "Convidados jogam tênis de mesa na confraternização", "Mesas e convidados no salão decorado", "Participantes sorrindo durante a confraternização", "Espaço de descanso com redes coloridas"]},
    patteoferias: {
      "title": "Shopping Patteo · Espaço de Férias",
      "category": "Ativação de marca",
      "scope": "Experiência de marcas e trade marketing",
      "description": "A XK Eventos criou a decoração e a cenografia do Espaço de Férias do Shopping Patteo. Fachadas coloridas, mesas de atividades e um palco receberam as crianças e suas famílias.",
      "images": [
            "patteoferias-1.webp",
            "patteoferias-2.webp",
            "patteoferias-3.webp",
            "patteoferias-4.webp",
            "patteoferias-5.webp"
      ],
      "alts": [
            "Mesas e bancos diante de fachadas coloridas",
            "Vista geral do espaço de férias",
            "Entrada do Espaço Massa de Férias",
            "Palco Patteo é Show",
            "Equipamentos de som no shopping"
      ]
},
    heinekenjuntos: {
      "title": "Heineken · Juntos e Misturados",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A XK Eventos assinou a produção geral da confraternização Juntos e Misturados, da Heineken. A equipe cuidou da estrutura, da decoração e das atrações musicais no espaço de lazer.",
      "images": [
            "heinekenjuntos-1.webp",
            "heinekenjuntos-2.webp",
            "heinekenjuntos-3.webp",
            "heinekenjuntos-4.webp",
            "heinekenjuntos-5.webp"
      ],
      "alts": [
            "Painel Juntos e Misturados com balões",
            "Bebidas da confraternização",
            "Banda se apresenta à beira da piscina",
            "Piscina e área de lazer",
            "Colaboradores reunidos ao ar livre"
      ]
},
    heinekennatal: {
      "title": "Heineken · Gente Feliz Brinda Mais",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "Em Natal (RN), a XK Eventos produziu a confraternização Gente Feliz Brinda Mais, da Heineken. A equipe planejou o espaço, criou a cenografia e coordenou as atrações para os colaboradores.",
      "images": [
            "heinekennatal-1.webp",
            "heinekennatal-2.webp",
            "heinekennatal-3.webp",
            "heinekennatal-4.webp",
            "heinekennatal-5.webp"
      ],
      "alts": [
            "Participante diante do painel Gente Feliz Brinda Mais",
            "Mesas e tendas no gramado",
            "Torneiras de chope Heineken",
            "Vista aérea do espaço de lazer",
            "Colaboradores participam de atividade sob a tenda"
      ]
},
    patteocarnaval: {
      "title": "Carnaval Shopping Patteo · Nossos Quatro Cantos de Patteo",
      "category": "Ativação de marca",
      "scope": "Experiência de marcas e trade marketing",
      "description": "A XK Eventos produziu Nossos Quatro Cantos de Patteo no Shopping Patteo Olinda. A equipe montou o palco e cuidou da cenografia, do som e da iluminação dos shows de Carnaval.",
      "images": [
            "patteocarnaval-1.webp",
            "patteocarnaval-2.webp",
            "patteocarnaval-3.webp",
            "patteocarnaval-4.webp"
      ],
      "alts": [
            "Cantor diante da plateia no shopping",
            "Cantora com sombrinha de frevo",
            "Apresentação no palco Nossos Quatro Cantos de Patteo",
            "Participantes reunidos após o show"
      ]
},
    sipatmaasa: {
      "title": "SIPATMA · Fábrica ASA Indústria",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A XK Eventos produziu a SIPATMA da ASA Indústria. Personagens temáticos e desafios interativos envolveram os colaboradores em atividades sobre segurança no trabalho e preservação ambiental.",
      "images": [
            "sipatmaasa-1.webp",
            "sipatmaasa-2.webp",
            "sipatmaasa-3.webp",
            "sipatmaasa-4.webp"
      ],
      "alts": [
            "Equipe reunida na fábrica ASA",
            "Colaborador participa de um desafio com personagens",
            "Participante em jogo de coordenação",
            "Trabalhadores acompanham a programação na fábrica"
      ]
},
    amazonrec3: {
      "title": "Amazon · Safety Week REC3 2022",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "Na Safety Week REC3 2022 da Amazon, a XK Eventos cuidou da estrutura, da cenografia e das atividades educativas. Personagens e dinâmicas aproximaram os colaboradores do tema da prevenção de acidentes.",
      "images": [
            "amazonrec3-1.webp",
            "amazonrec3-2.webp",
            "amazonrec3-3.webp",
            "amazonrec3-4.webp"
      ],
      "alts": [
            "Personagens no painel da Safety Week",
            "Plateia acompanha a programação no galpão",
            "Equipe reunida com faixa de agradecimento",
            "Recepção com personagens na entrada do evento"
      ]
},
    seara: {
      title: 'Super Mix – Seara', category: 'Feira, demonstração & relacionamento', scope: 'Experiência de marcas e trade marketing',
      description: 'A presença da Seara na Super Mix colocou produtos, demonstrações e relacionamento em evidência. A galeria registra o espaço gastronômico, o público acompanhando a programação e a equipe no estande.',
      images: ['seara-1.webp', 'seara-2.webp', 'seara-3.webp'],
      alts: ['Demonstração de produtos no espaço Seara na Super Mix', 'Público acompanha a programação no estande Seara', 'Equipe reunida no estande Seara na Super Mix']
    },
    fepaf: {
      "title": "FEPAF — Feira Paraibana da Agricultura Familiar",
      "category": "Feira de agricultura familiar",
      "scope": "Produção de evento",
      "description": "A XK Eventos produziu a FEPAF. A feira conectou produtores e público da cidade para valorizar a agricultura familiar, o empreendedorismo rural e a cultura nordestina.",
      "images": [
            "fepaf-1.webp",
            "fepaf-2.webp",
            "fepaf-3.webp",
            "fepaf-4.webp"
      ],
      "alts": [
            "Equipe da XK Eventos na entrada da FEPAF",
            "Expositora apresenta duas garrafas na feira",
            "Participante abre um coco na FEPAF",
            "Visitantes em uma banca de artesanato"
      ]
},
    expoagro: {
      "title": "4ª Expoagro Nordeste",
      "category": "Feira de agronegócio",
      "scope": "Produção de evento",
      "description": "A 4ª Expoagro Nordeste reuniu criadores e produtores no Parque de Exposições Cordeiro, no Recife. A programação incluiu julgamentos de animais, atividades técnicas, negócios e cultura.",
      "images": [
            "expoagro-1.webp",
            "expoagro-2.webp",
            "expoagro-3.webp",
            "expoagro-4.webp"
      ],
      "alts": [
            "Bovino premiado na pista de julgamento",
            "Dois participantes na Expoagro Nordeste",
            "Entrega de placa durante a Expoagro Nordeste",
            "Apresentação de bovinos na pista da feira"
      ]
},
    sipatma: {
      "title": "Unilever · SIPATMA 2023",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "Na SIPATMA da Unilever, a Conexão K produziu atividades recreativas e ações de educação ambiental que reuniram colaboradores e suas famílias.",
      "images": [
            "sipatma-1.webp",
            "sipatma-2.webp",
            "sipatma-3.webp"
      ],
      "alts": [
            "Público diante do letreiro SIPATMA",
            "Colaboradores reunidos no auditório",
            "Entrada decorada para receber as famílias"
      ]
},
    ice51: {
      "title": "Ação Ice 51 de Carnaval",
      "category": "Ativação de marca",
      "scope": "Experiência de marcas e trade marketing",
      "description": "A Conexão K foi responsável pela produção da ação de 51 Ice no Carnaval, com entrega de brindes e ativações estratégicas que levaram diversão e visibilidade à marca durante a folia.",
      "images": [
            "ice51-carnaval-1.webp",
            "ice51-carnaval-2.webp",
            "ice51-carnaval-3.webp",
            "ice51-carnaval-4.webp",
            "ice51-carnaval-5.webp",
            "ice51-carnaval-6.webp"
      ],
      "alts": [
            "Promotora de viseira rosa mostra uma lata amarela de 51 ICE Balada",
            "Equipe da 51 ICE entre as tendas da ação",
            "Foliã apresenta uma lata de 51 ICE Maracujá",
            "Participante com máscara preta exibe uma lata de 51 ICE",
            "Foliã com óculos verdes durante o Carnaval",
            "Equipe reunida com as placas da 51 ICE"
      ]
},
    academias: {
      "title": "Congresso Nacional das Academias de Letras",
      "category": "Cultura",
      "scope": "Eventos, shows e projetos culturais",
      "description": "A XK Eventos participou da produção do Congresso Nacional das Academias de Letras, reunindo escritores e representantes da literatura em um encontro de valorização da cultura e do conhecimento.",
      "images": [
            "academias-1.webp",
            "academias-2.webp",
            "academias-3.webp",
            "academias-4.webp",
            "academias-5.webp",
            "academias-6.webp"
      ],
      "alts": [
            "Participantes no salão do congresso",
            "Orador com microfone e medalha",
            "Bolsas e materiais do congresso",
            "Vista do salão com a mesa e o público do congresso",
            "Painel de identificação do congresso na entrada",
            "Filmagem da mesa do congresso ao lado do telão"
      ]
},
    fenaess: {
      "title": "X Congresso Brasileiro da FENAESS",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A Conexão K participou da produção do X Congresso Brasileiro da FENAESS, um importante encontro do setor de saúde, reunindo profissionais e lideranças para debater desafios, compartilhar conhecimentos e fortalecer o futuro da saúde brasileira.",
      "images": [
            "fenaess-1.webp",
            "fenaess-2.webp",
            "fenaess-3.webp"
      ],
      "alts": [
            "Equipe diante do painel do congresso",
            "Montagem com recepção, música e serviço de buffet",
            "Plateia acompanha o debate no auditório"
      ]
},
    pmc: {
      "title": "Setembro Amarelo · PMC Automotive",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A Conexão K participou do Setembro Amarelo 2025 na PMC Automotive, com atividades interativas, teatro e palestra, promovendo conscientização sobre saúde mental, autocuidado e valorização da vida.",
      "images": [
            "pmc-1.webp",
            "pmc-2.webp",
            "pmc-3.webp"
      ],
      "alts": [
            "Colaboradores reunidos na ação de Setembro Amarelo",
            "Participante experimenta um jogo de coordenação",
            "Integrantes da ação na PMC Automotive"
      ]
},
    ferias: {
      "title": "Diversão de Férias · Sítio do Picapau Amarelo",
      "category": "Cultura",
      "scope": "Eventos, shows e projetos culturais",
      "description": "Na programação de férias do Sítio do Picapau Amarelo, as crianças exploraram a Astronave e a Casa da Árvore. A galeria também registra a apresentação no palco e as brincadeiras entre bandeirinhas coloridas.",
      "images": [
            "ferias-1.webp",
            "ferias-2.webp",
            "ferias-3.webp",
            "ferias-4.webp"
      ],
      "alts": [
            "Criança na entrada da atração Astronave",
            "Crianças acompanham a apresentação no palco",
            "Crianças brincam no circuito com redes",
            "Participantes na Casa da Árvore"
      ]
},
    pirelli: {
      "title": "SIPAT Safety Week · Pirelli",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "Segurança, conscientização e integração. A SIPAT Safety Week da Pirelli contou com ambientação personalizada, painel temático e decoração em balões, reforçando a importância da segurança no ambiente de trabalho.",
      "images": [
            "pirelli-1.webp",
            "pirelli-2.webp",
            "pirelli-3.webp"
      ],
      "alts": [
            "Painel da SIPAT com mesa de atividades",
            "Detalhe do painel com balões verdes e brancos",
            "Vista da ambientação da Safety Week"
      ]
},
    mixmateus: {
      "title": "Carrinho de compras · Mix Mateus",
      "category": "Ativação de marca",
      "scope": "Experiência de marcas e trade marketing",
      "description": "A Conexão K criou o carrinho gigante do Mix Mateus com todas as marcas parceiras. Ele percorreu as principais avenidas de PE durante inaugurações, gerando alto impacto visual e reforço de marca.",
      "images": [
            "mixmateus-1.webp",
            "mixmateus-2.webp",
            "mixmateus-3.webp"
      ],
      "alts": [
            "Carrinho gigante iluminado com embalagens das marcas parceiras",
            "Duas mulheres junto ao carrinho iluminado",
            "Detalhe da marca Mix Mateus no carrinho"
      ]
},
    bananeiras: {
      "title": "São João de Bananeiras",
      "category": "Show e cultura",
      "scope": "Eventos, shows e projetos culturais",
      "description": "A XK Eventos participou da produção do São João de Bananeiras. A ambientação junina, os espaços personalizados e as ativações de marca deram forma à festa.",
      "images": [
            "bananeiras-1.webp",
            "bananeiras-2.webp",
            "bananeiras-3.webp",
            "bananeiras-4.webp"
      ],
      "alts": [
            "Palco do São João de Bananeiras",
            "Sacolas do evento com lenços coloridos",
            "Público sob bandeirinhas no espaço da festa",
            "Espaço de fotos com decoração junina"
      ]
},
    amstel: {
      "title": "Amstel · Evento corporativo",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "Um evento de integração e capacitação da Amstel, com estrutura personalizada, comunicação visual da marca e apresentações interativas. Uma experiência voltada ao engajamento dos colaboradores, à troca de conhecimentos e ao fortalecimento da equipe.",
      "images": [
            "amstel-1.webp",
            "amstel-2.webp",
            "amstel-3.webp",
            "amstel-4.webp"
      ],
      "alts": [
            "Colaboradores acompanham a apresentação",
            "Detalhe da comunicação visual Amstel Lager",
            "Equipe reunida perto da tela e do caminhão Amstel",
            "Vista da plateia no galpão"
      ]
},
    ligapromo: {
      "title": "Conexão K · Agência premiada · Liga Brasil Promo 2025",
      "category": "Premiação",
      "scope": "Produção de evento",
      "description": "A Conexão K recebeu o Prêmio Operacional da Liga Brasil Promo 2025 pelo trabalho da agência na execução de projetos promocionais.",
      "images": [
            "ligapromo-1.webp",
            "ligapromo-2.webp",
            "ligapromo-3.webp",
            "ligapromo-4.webp"
      ],
      "alts": [
            "Representante da Conexão K com o troféu",
            "Entrega da premiação da Liga Brasil Promo",
            "Grupo reunido diante do painel da premiação",
            "Certificado de Menção Destaque BR da Conexão K"
      ]
},
    festa15: {
      "title": "Festa de 15 anos",
      "category": "Evento social",
      "scope": "Produção de evento",
      "description": "A XK Eventos participou da realização de uma sofisticada festa de 15 anos, marcada por uma decoração elegante, iluminação cênica e uma atmosfera encantadora. Cada detalhe contribuiu para transformar essa celebração em uma experiência única e memorável.",
      "images": [
            "festa15-1.webp",
            "festa15-2.webp",
            "festa15-3.webp",
            "festa15-4.webp"
      ],
      "alts": [
            "Mesa de bolo decorada com balões azuis e prateados",
            "Debutante junto à entrada do salão",
            "Convidados reunidos na festa",
            "Dois convidados com acessórios luminosos"
      ]
},
    shein: {
      "title": "SHEIN Pop-Up Store · Pernambuco",
      "category": "Ativação de marca",
      "scope": "Experiência de marcas e trade marketing",
      "description": "A XK Eventos participou da produção da pop-up da SHEIN em Pernambuco. Cenários para fotos e um túnel com iluminação cênica receberam os visitantes.",
      "images": [
            "shein-1.webp",
            "shein-2.webp",
            "shein-3.webp",
            "shein-4.webp"
      ],
      "alts": [
            "Painel de entrada da SHEIN Pop-Up Store Pernambuco",
            "Manequim em cenário amarelo",
            "Passagem iluminada por linhas roxas",
            "Mural gráfico colorido da SHEIN"
      ]
},
    panasonic: {
      "title": "Panasonic · Ativação de marca no PDV",
      "category": "Ativação de marca",
      "scope": "Experiência de marcas e trade marketing",
      "description": "A XK Eventos levou inovação e interatividade ao ponto de venda da Panasonic com a presença do nosso robô LED, uma atração tecnológica que chamou a atenção do público e deu ainda mais destaque à marca.",
      "images": [
            "panasonic-1.webp",
            "panasonic-2.webp"
      ],
      "alts": [
            "Promotora e robô LED no interior da loja",
            "Robô com placa Panasonic na entrada do ponto de venda"
      ]
},
    monster: {
      "title": "Monster Energy · Ativação de marca",
      "category": "Ativação de marca",
      "scope": "Experiência de marcas e trade marketing",
      "description": "A XK Eventos participou da ativação da Monster Energy. Uma picape gigante e motos personalizadas compuseram o cenário das ações promocionais junto ao público.",
      "images": [
            "monster-1.webp",
            "monster-2.webp",
            "monster-3.webp"
      ],
      "alts": [
            "Equipe diante da picape Monster Energy",
            "Equipe da marca entre duas motos",
            "Símbolo da Monster Energy e latas em exposição"
      ]
},
    tapioca: {
      "title": "5º Festival da Tapioca · Olinda – PE",
      "category": "Show e cultura",
      "scope": "Eventos, shows e projetos culturais",
      "description": "A XK Eventos e a Prefeitura de Olinda realizaram o 5º Festival da Tapioca. O encontro reuniu gastronomia pernambucana, música ao vivo e tradições locais.",
      "images": [
            "tapioca-1.webp",
            "tapioca-2.webp",
            "tapioca-3.webp",
            "tapioca-4.webp"
      ],
      "alts": [
            "Equipe do festival em Olinda",
            "Artistas no palco diante da multidão",
            "Participantes reunidos diante do painel",
            "Entrada do festival e público em Olinda"
      ]
},
    gestores: {
      "title": "Congresso Regional de Gestores Públicos",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A Conexão K participou da produção do congresso da Legis, dedicado à capacitação de gestores públicos. A equipe cuidou da cenografia, da comunicação visual, do som e do suporte técnico.",
      "images": [
            "gestores-1.webp",
            "gestores-2.webp",
            "gestores-3.webp"
      ],
      "alts": [
            "Auditório do congresso",
            "Painel do Congresso Regional de Gestores Públicos",
            "Equipe diante do painel da Legis"
      ]
},
    arraia: {
      "title": "Festival Arraiá da Juventude 2024 · Serra Talhada – PE",
      "category": "Show e cultura",
      "scope": "Eventos, shows e projetos culturais",
      "description": "Em Serra Talhada, a XK Eventos participou da produção com a RMS Produções e Eventos e a Diferentte Eventos. O festival reuniu música, dança, teatro, oficinas culturais e uma feira criativa.",
      "images": [
            "arraia-1.webp",
            "arraia-2.webp",
            "arraia-3.webp"
      ],
      "alts": [
            "Grupo em trajes de cangaço diante do palco",
            "Oficina cultural sob a tenda",
            "Músicos se apresentam no festival"
      ]
},
    saojoaoala: {
      "title": "São João ALA",
      "category": "Ativação de marca",
      "scope": "Experiência de marcas e trade marketing",
      "description": "A Conexão K realizou a produção do São João ALA com uma entrega completa que envolveu desde a cenografia até a ambientação do espaço. Um projeto que reforçou a identidade da marca com um toque regional e festivo típico da temporada junina.",
      "images": [
            "saojoaoala-1.webp",
            "saojoaoala-2.webp",
            "saojoaoala-3.webp"
      ],
      "alts": [
            "Entrada com bandeirinhas e painel ALA",
            "Painel da campanha junina ALA",
            "Mesa com comidas típicas"
      ]
},
    seuantonio: {
      "title": "Camarote Seu Antônio · Carnaval de Olinda",
      "category": "Show e cultura",
      "scope": "Eventos, shows e projetos culturais",
      "description": "A Conexão K foi responsável por toda a operação da Casa de Seu Antônio no Carnaval de Olinda, da captação de patrocinadores à produção completa, unindo estrutura, experiência e identidade ao evento.",
      "images": [
            "seuantonio-1.webp",
            "seuantonio-2.webp",
            "seuantonio-3.webp",
            "seuantonio-4.webp",
            "seuantonio-5.webp"
      ],
      "alts": [
            "Participantes com camisetas do camarote",
            "Vista dos foliões a partir da janela",
            "Show no palco do camarote",
            "Fachada decorada e multidão na rua",
            "Foliões no salão do camarote"
      ]
},
    ype: {
      "title": "Inauguração da fábrica Ypê · Igarassu – PE",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A XK Eventos produziu a inauguração da fábrica da Ypê em Igarassu. Do planejamento à montagem das estruturas, a equipe preparou o espaço para receber colaboradores, convidados e autoridades.",
      "images": [
            "ype-1.webp",
            "ype-2.webp",
            "ype-3.webp"
      ],
      "alts": [
            "Cadeiras e comunicação visual da Ypê",
            "Equipe de montagem no galpão",
            "Montagem do espaço de exposição dos produtos Ypê"
      ]
},
    carrefour: {
      "title": "São João Carrefour · Ativação de PDV",
      "category": "Ativação de marca",
      "scope": "Experiência de marcas e trade marketing",
      "description": "A XK Eventos produziu a ação de São João do Carrefour. O estande ganhou cenografia junina e comunicação visual temática, com promotoras caracterizadas para receber os clientes.",
      "images": [
            "carrefour-1.webp",
            "carrefour-2.webp",
            "carrefour-3.webp"
      ],
      "alts": [
            "Promotora com chapéu de palha no estande",
            "Estande junino do Carrefour",
            "Promotora exibe a caneca da ação"
      ]
},
    campinagrande: {
      "title": "São João de Campina Grande · Paraíba",
      "category": "Show e cultura",
      "scope": "Eventos, shows e projetos culturais",
      "description": "A XK Eventos participou da produção e operação do São João de Campina Grande, com estrutura, soluções técnicas e suporte às equipes durante os festejos.",
      "images": [
            "campinagrande-1.webp",
            "campinagrande-2.webp",
            "campinagrande-3.webp",
            "campinagrande-4.webp",
            "campinagrande-5.webp"
      ],
      "alts": [
            "Multidão diante do palco iluminado",
            "Estrutura de palco e comunicação visual",
            "Participantes em um espaço da festa",
            "Encontro nos bastidores do evento",
            "Grupo no palco do São João"
      ]
},
    hnklinha: {
      "title": "Heineken · Inauguração da nova linha de produção",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "Na fábrica da Heineken em Igarassu, a XK Eventos assinou a produção e decoração da inauguração da nova linha de produção, com montagem de estruturas, ambientação e comunicação visual.",
      "images": [
            "hnklinha-1.webp",
            "hnklinha-2.webp",
            "hnklinha-3.webp",
            "hnklinha-4.webp",
            "hnklinha-5.webp",
            "hnklinha-6.webp"
      ],
      "alts": [
            "Corte da fita na inauguração",
            "Equipe reunida na fábrica",
            "Montagem do painel externo da unidade",
            "Pronunciamento durante a inauguração",
            "Escada com mensagens de segurança",
            "Grupo visita a área de produção"
      ]
},
    hnkagua: {
      "title": "Semana da Água · Heineken",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A XK Eventos produziu a Semana da Água na fábrica da Heineken. Com um mascote em forma de gota e um painel temático, a ação convidou os colaboradores a refletir sobre o consumo de água.",
      "images": [
            "hnkagua-1.webp",
            "hnkagua-2.webp",
            "hnkagua-3.webp"
      ],
      "alts": [
            "Painel Semana da Água decorado com balões",
            "Equipe e mascote em frente ao painel",
            "Colaborador ao lado do mascote em forma de gota"
      ]
},
    hnkmotorista: {
      "title": "Heineken · Dia do Motorista",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "No Dia do Motorista, a XK Eventos homenageou os profissionais da Heineken com personagens, brindes e um espaço para fotos. A ação reforçou a importância da direção responsável.",
      "images": [
            "hnkmotorista-1.webp",
            "hnkmotorista-2.webp",
            "hnkmotorista-3.webp"
      ],
      "alts": [
            "Participantes com a moldura do Dia do Motorista",
            "Grupo diante do arco de balões",
            "Motorista recebe brindes na ação"
      ]
},
    hnkqualidade: {
      "title": "Heineken · Semana da Qualidade",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A XK Eventos produziu a Semana da Qualidade na fábrica da Heineken em Igarassu. Robô de LED, roleta, caça-palavras gigante e totem de fotos envolveram os colaboradores na programação.",
      "images": [
            "hnkqualidade-1.webp",
            "hnkqualidade-2.webp",
            "hnkqualidade-3.webp",
            "hnkqualidade-4.webp",
            "hnkqualidade-5.webp",
            "hnkqualidade-6.webp",
            "hnkqualidade-7.webp",
            "hnkqualidade-8.webp",
            "hnkqualidade-9.webp",
            "hnkqualidade-10.webp"
      ],
      "alts": [
            "Entrada decorada para a Semana da Qualidade",
            "Sinalização da campanha na fábrica",
            "Colaboradores com robô de LED e roleta",
            "Caça-palavras gigante no espaço da ação",
            "Totem de fotos da campanha",
            "Entrada decorada com balões",
            "Dinâmica junto ao painel da qualidade",
            "Participante e personagem da campanha",
            "Equipe diante do painel Heineken",
            "Sinalização externa da Semana da Qualidade"
      ]
},
    hnkambiente: {
      "title": "Heineken · CDA · Dia Mundial do Meio Ambiente",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "No Dia Mundial do Meio Ambiente, a ação da Heineken no CDA colocou a poluição plástica em pauta. Uma personagem conduziu a atividade com os colaboradores diante do painel da campanha.",
      "images": [
            "hnkambiente-1.webp",
            "hnkambiente-2.webp",
            "hnkambiente-3.webp",
            "hnkambiente-4.webp"
      ],
      "alts": [
            "Personagem diante do painel sobre poluição plástica",
            "Interação com participante junto ao painel",
            "Espaço da campanha ambiental",
            "Grupo participa da atividade educativa"
      ]
},
    hnklimpeza: {
      "title": "Heineken · Dia Mundial da Limpeza",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A XK Eventos produziu o Dia Mundial da Limpeza na Heineken. Com uma personagem e lixeiras coloridas, os colaboradores praticaram a coleta seletiva e conversaram sobre voluntariado.",
      "images": [
            "hnklimpeza-1.webp",
            "hnklimpeza-2.webp",
            "hnklimpeza-3.webp",
            "hnklimpeza-4.webp"
      ],
      "alts": [
            "Equipe junto ao painel da campanha",
            "Participante separa resíduos",
            "Colaboradores acompanham a dinâmica",
            "Grupo junto às lixeiras de coleta seletiva"
      ]
},
    hnksipatma23: {
      "title": "Heineken · SIPATMA 2023 · Natal",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A XK Eventos produziu a SIPATMA 2023 da Heineken em Natal. Uma roleta e jogos educativos aproximaram os colaboradores dos temas de saúde ocupacional, prevenção de acidentes e meio ambiente.",
      "images": [
            "hnksipatma23-1.webp",
            "hnksipatma23-2.webp",
            "hnksipatma23-3.webp",
            "hnksipatma23-4.webp"
      ],
      "alts": [
            "Painel da SIPATMA na unidade de Natal",
            "Roleta e jogos educativos",
            "Painel da campanha de cuidado e respeito",
            "Faixa da SIPATMA 2023"
      ]
},
    hnksuperq: {
      "title": "Heineken · Heróis Super Q de Qualidade 2022",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "Na Heineken, a XK Eventos produziu a ação Heróis Super Q. Personagens e dinâmicas abordaram a movimentação de cargas, o uso de empilhadeiras e a prevenção de acidentes.",
      "images": [
            "hnksuperq-1.webp",
            "hnksuperq-2.webp",
            "hnksuperq-3.webp",
            "hnksuperq-4.webp",
            "hnksuperq-5.webp",
            "hnksuperq-6.webp"
      ],
      "alts": [
            "Cenário com painéis de super-heróis",
            "Personagens diante dos colaboradores",
            "Equipe em atividade ao ar livre",
            "Personagens com roleta educativa",
            "Colaboradores participam do jogo",
            "Registro do grupo com os personagens"
      ]
},
    hnkagua22: {
      "title": "Heineken · Dia Mundial da Água 2022",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "No Dia Mundial da Água de 2022, a XK Eventos montou um pórtico e painéis na Heineken em Igarassu. Um mascote convidou a equipe a refletir sobre o uso da água na produção e o combate ao desperdício.",
      "images": [
            "hnkagua22-1.webp",
            "hnkagua22-2.webp",
            "hnkagua22-3.webp",
            "hnkagua22-4.webp"
      ],
      "alts": [
            "Mascote junto ao pórtico O amanhã é hoje",
            "Mascote e participante junto ao painel",
            "Entrada temática do Dia Mundial da Água",
            "Participantes no espaço da ação"
      ]
},
    hnksipatma22: {
      "title": "Heineken · SIPATMA 2022 · Igarassu",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "Na SIPATMA 2022 da Heineken em Igarassu, a XK Eventos levou personagens, uma roleta e um jogo da vida gigante para conversar com a equipe sobre prevenção, saúde e meio ambiente.",
      "images": [
            "hnksipatma22-1.webp",
            "hnksipatma22-2.webp",
            "hnksipatma22-3.webp",
            "hnksipatma22-4.webp",
            "hnksipatma22-5.webp",
            "hnksipatma22-6.webp"
      ],
      "alts": [
            "Personagem e participante na entrada",
            "Equipe na mesa de brindes",
            "Conversa com os colaboradores",
            "Dinâmica com roleta",
            "Grupo diante do painel da SIPATMA",
            "Distribuição de brindes"
      ]
},
    neoenergianoronha: {
      "title": "Neoenergia · Fernando de Noronha · 2025",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A XK Eventos produziu o encontro da Neoenergia no Forte de Nossa Senhora dos Remédios. A cenografia, a iluminação e o mobiliário integraram o espaço à paisagem de Fernando de Noronha.",
      "images": [
            "neoenergianoronha-1.webp",
            "neoenergianoronha-2.webp",
            "neoenergianoronha-3.webp",
            "neoenergianoronha-4.webp",
            "neoenergianoronha-5.webp",
            "neoenergianoronha-6.webp"
      ],
      "alts": [
            "Painel de recepção em Noronha",
            "Instalação com painéis solares e plantas",
            "Entrada com folhagens e marca Neoenergia",
            "Apresentação diante dos convidados",
            "Sinalização de boas-vindas ao forte",
            "Plateia sob luminárias de fibras naturais"
      ]
},
    hnknatalfamilia: {
      "title": "Heineken · Natal em Segurança com sua Família",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A XK Eventos produziu a ação de Natal da Heineken. Papai Noel e outros personagens distribuíram brindes e levaram aos colaboradores a mensagem da campanha Regras que Salvam Vidas.",
      "images": [
            "hnknatalfamilia-1.webp",
            "hnknatalfamilia-2.webp",
            "hnknatalfamilia-3.webp",
            "hnknatalfamilia-4.webp",
            "hnknatalfamilia-5.webp",
            "hnknatalfamilia-6.webp"
      ],
      "alts": [
            "Personagens natalinos com brindes",
            "Colaboradores e personagens no pátio",
            "Interação com colaborador",
            "Papai Noel recebe participante",
            "Equipe diante da placa da campanha",
            "Placa de Natal com orientação de segurança"
      ]
},
    pmcsipatma: {
      "title": "PMC Automotive · SIPATMA 2023",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A XK Eventos montou a estrutura, a decoração e a comunicação visual da SIPATMA 2023 na PMC Automotive. Os colaboradores se reuniram na fábrica para discutir saúde, segurança e meio ambiente.",
      "images": [
            "pmcsipatma-1.webp",
            "pmcsipatma-2.webp",
            "pmcsipatma-3.webp",
            "pmcsipatma-4.webp"
      ],
      "alts": [
            "Palco e poltronas da SIPATMA",
            "Mesa com equipamentos de proteção",
            "Colaboradores conversam no palco",
            "Plateia acompanha o encontro na fábrica"
      ]
},
    mdiasplr: {
      "title": "M. Dias Branco · Endomarketing · PLR 2023",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A XK Eventos criou a ambientação e os espaços de fotos da campanha de PLR 2023 na M. Dias Branco. A ação celebrou com os colaboradores o adiantamento da participação nos lucros e resultados.",
      "images": [
            "mdiasplr-1.webp",
            "mdiasplr-2.webp",
            "mdiasplr-3.webp"
      ],
      "alts": [
            "Colaborador posa com moldura da ação",
            "Participantes junto ao painel da campanha",
            "Painel de PLR decorado com balões"
      ]
},
    utalks: {
      "title": "U-Talks · Unilever",
      "category": "Evento corporativo",
      "scope": "Produção de evento",
      "description": "A XK Eventos assinou a produção e a decoração do U-Talks da Unilever. Iluminação cênica, sonorização e cadeiras em roda prepararam o espaço para a troca de experiências entre colaboradores.",
      "images": [
            "utalks-1.webp",
            "utalks-2.webp",
            "utalks-3.webp",
            "utalks-4.webp",
            "utalks-5.webp"
      ],
      "alts": [
            "Colaboradores reunidos em roda",
            "Vista do espaço e da iluminação",
            "Mesa de som do evento",
            "Roda de conversa U-Talks",
            "Participantes durante o coffee break"
      ]
},
    zelezin: {
      title: 'Show de Zé Lezin', category: 'Show, cultura & encontro', scope: 'Eventos, shows e projetos culturais',
      description: 'O humor de Zé Lezin ganhou o palco em um encontro com o público. As fotografias do portfólio registram o espetáculo, a presença do artista e a experiência de quem acompanhou a apresentação.',
      images: ['ze-lezin-1.webp', 'ze-lezin-2.webp', 'ze-lezin-3.webp'],
      alts: ['Palco e plateia do Show de Zé Lezin', 'Zé Lezin durante sua apresentação no palco', 'Público assiste ao Show de Zé Lezin']
    }
  };
  const form = $('#briefing-form');
  const dialog = $('#project-dialog');
  const cultureDialog = $('#culture-dialog');
  const rentalDialog = $('#rental-dialog');
  const rentalCards = $$('[data-rental-item]', rentalDialog);
  const refs = new Set();
  const catalogItems = new Map($$('[data-catalog-item]').map(card => [card.dataset.catalogItem, {
    name: card.dataset.catalogName,
    service: card.dataset.catalogService,
    card
  }]));
  rentalCards.forEach(card => {
    const id = card.dataset.rentalItem;
    if (!catalogItems.has(id)) {
      catalogItems.set(id, { name: $('h3', card).textContent, service: 'Locação de equipamentos', card: null });
    }
  });
  const selectedCatalog = new Set();
  let activeProject = 'seara';
  let imageIndex = 0;
  let currentStep = 1;
  let toastTimer;
  let menuOpen = false;
  let resetArmed = false;

  function toast(message) {
    const element = $('#toast');
    element.textContent = message;
    element.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { element.hidden = true; }, 4200);
  }
  function setMenu(open) {
    menuOpen = open;
    $('#mobile-menu').hidden = !open;
    $('#menu-toggle').setAttribute('aria-expanded', String(open));
    $('#menu-toggle').setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  $('#menu-toggle').addEventListener('click', () => setMenu(!menuOpen));
  $$('#mobile-menu a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuOpen) { setMenu(false); $('#menu-toggle').focus(); }
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 900 && menuOpen) setMenu(false); });
  document.addEventListener('click', event => {
    if (menuOpen && !event.target.closest('.header')) setMenu(false);
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          $$('.desktop-nav a').forEach(link => link.classList.toggle('is-active', link.hash === '#' + entry.target.id));
        }
      });
    }, { rootMargin: '-18% 0px -62% 0px' });
    ['sobre', 'servicos', 'locacao-brindes', 'portfolio', 'contato'].forEach(id => observer.observe(document.getElementById(id)));
  }

  $$('#portfolio [data-filter]').forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    $$('#portfolio [data-filter]').forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    let count = 0;
    $$('#project-grid > .project').forEach(project => {
      const visible = category === 'todos' || project.dataset.category === category;
      project.hidden = !visible;
      if (visible) count++;
    });
    $('#filter-status').textContent = count + (count === 1 ? ' projeto encontrado.' : ' projetos encontrados.');
  }));

  function updateGallery() {
    const project = PROJECTS[activeProject];
    const image = $('#gallery-image');
    image.src = 'assets/' + project.images[imageIndex];
    image.alt = project.alts[imageIndex];
    $('#gallery-count').textContent = (imageIndex + 1) + ' / ' + project.images.length;
    $$('#gallery-thumbs button').forEach((button, index) => button.setAttribute('aria-pressed', String(index === imageIndex)));
  }
  function showProject(id) {
    if (!PROJECTS[id]) return;
    activeProject = id;
    dialog.dataset.event = id;
    imageIndex = 0;
    const project = PROJECTS[id];
    $('#dialog-title').textContent = project.title;
    $('#dialog-category').textContent = project.category;
    $('#dialog-description').textContent = project.description;
    $('#dialog-title').replaceChildren(document.getElementById(id + '-heading').content.cloneNode(true));
    $('#dialog-description').replaceChildren(document.getElementById(id + '-story').content.cloneNode(true));
    $('#dialog-scope').textContent = project.scope;
    const thumbs = $('#gallery-thumbs');
    thumbs.replaceChildren();
    project.images.forEach((file, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', 'Ver fotografia ' + (index + 1) + ': ' + project.alts[index]);
      button.setAttribute('aria-pressed', String(index === 0));
      const img = document.createElement('img');
      img.src = 'assets/' + file;
      img.alt = '';
      button.append(img);
      button.addEventListener('click', () => { imageIndex = index; updateGallery(); });
      thumbs.append(button);
    });
    updateGallery();
    dialog.showModal();
    document.body.classList.add('modal-open');
  }
  $$('[data-project]').forEach(button => button.addEventListener('click', () => showProject(button.dataset.project)));
  $('#close-project').addEventListener('click', () => dialog.close());
  $('#gallery-prev').addEventListener('click', () => { imageIndex = (imageIndex + PROJECTS[activeProject].images.length - 1) % PROJECTS[activeProject].images.length; updateGallery(); });
  $('#gallery-next').addEventListener('click', () => { imageIndex = (imageIndex + 1) % PROJECTS[activeProject].images.length; updateGallery(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); $('#gallery-prev').click(); }
    if (event.key === 'ArrowRight') { event.preventDefault(); $('#gallery-next').click(); }
  });
  [dialog, cultureDialog, rentalDialog].forEach(element => {
    element.addEventListener('close', () => document.body.classList.remove('modal-open'));
    element.addEventListener('click', event => {
      if (event.target !== element) return;
      const rect = element.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) element.close();
    });
  });
  $('#junino-open').addEventListener('click', () => { cultureDialog.showModal(); document.body.classList.add('modal-open'); });
  $$('[data-rental-open]').forEach(button => button.addEventListener('click', () => {
    if (menuOpen) { setMenu(false); $('#menu-toggle').focus(); }
    rentalDialog.showModal();
    document.body.classList.add('modal-open');
  }));
  $('#close-rental').addEventListener('click', () => rentalDialog.close());
  $('#rental-category').addEventListener('change', event => {
    const category = event.target.value;
    rentalCards.forEach(card => { card.hidden = !!category && card.dataset.rentalCategory !== category; });
  });
  $('#rental-briefing').addEventListener('click', () => {
    rentalDialog.close();
    document.body.classList.remove('modal-open');
    goToBriefing();
    $('#form-step-1').focus({preventScroll: true});
  });
  rentalCards.forEach(card => $('[data-rental-add]', card).addEventListener('click', () => {
    const id = card.dataset.rentalItem;
    if (selectedCatalog.has(id)) selectedCatalog.delete(id);
    else {
      selectedCatalog.add(id);
      selectService(catalogItems.get(id).service);
    }
    updateCatalogSelection();
  }));
  $('#close-culture').addEventListener('click', () => cultureDialog.close());
  $('#culture-briefing').addEventListener('click', () => {
    selectService('Eventos, shows e projetos culturais');
    refs.add('Projetos de São João');
    updateRefs();
    cultureDialog.close();
    goToBriefing();
    toast('Projeto cultural incluído no seu briefing.');
  });

  function selectService(service) {
    const input = $$('input[name="services"]', form).find(input => input.value === service);
    if (input) input.checked = true;
    $('#services-error').hidden = true;
  }
  function goToBriefing() {
    showStep(1, false);
    document.getElementById('orcamento').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  $$('[data-service]').forEach(button => button.addEventListener('click', () => {
    selectService(button.dataset.service);
    goToBriefing();
    toast('Solução incluída. Conte mais sobre o seu projeto.');
  }));

  $$('[data-catalog-filter]').forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.catalogFilter;
    $$('[data-catalog-filter]').forEach(filter => {
      filter.classList.toggle('active', filter === button);
      filter.setAttribute('aria-pressed', String(filter === button));
    });
    let count = 0;
    catalogItems.forEach(item => {
      if (!item.card) return;
      item.card.hidden = category !== 'todos' && item.card.dataset.catalogCategory !== category;
      if (!item.card.hidden) count++;
    });
    $('#catalog-filter-status').textContent = count + (count === 1 ? ' solução encontrada.' : ' soluções encontradas.');
  }));

  function updateCatalogSelection() {
    const container = $('#catalog-selection-chips');
    container.replaceChildren();
    $('#catalog-selection').hidden = selectedCatalog.size === 0;
    catalogItems.forEach((item, id) => {
      if (!item.card) return;
      const selected = selectedCatalog.has(id);
      const button = $('[data-catalog-add]', item.card);
      button.dataset.selected = String(selected);
      button.setAttribute('aria-label', (selected ? 'Ver ' : 'Incluir ') + item.name + ' no orçamento');
      $('.catalog-add-text', button).textContent = selected ? 'No seu orçamento ✓' : 'Incluir no orçamento';
    });
    let rentalCount = 0;
    rentalCards.forEach(card => {
      const selected = selectedCatalog.has(card.dataset.rentalItem);
      const button = $('[data-rental-add]', card);
      button.setAttribute('aria-pressed', String(selected));
      button.textContent = selected ? 'Selecionado ✓' : 'Adicionar ao orçamento';
      if (selected) rentalCount++;
    });
    $('#rental-count').textContent = rentalCount + (rentalCount === 1 ? ' item selecionado' : ' itens selecionados');
    $('#rental-briefing').disabled = rentalCount === 0;
    selectedCatalog.forEach(id => {
      const item = catalogItems.get(id);
      const chip = document.createElement('span');
      chip.className = 'reference-chip';
      chip.append(document.createTextNode(item.name));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '×';
      remove.setAttribute('aria-label', 'Remover ' + item.name + ' do orçamento');
      remove.addEventListener('click', () => {
        selectedCatalog.delete(id);
        updateCatalogSelection();
        (container.querySelector('button') || $('#form-step-1')).focus();
      });
      chip.append(remove);
      container.append(chip);
    });
  }
  $$('[data-catalog-add]').forEach(button => button.addEventListener('click', () => {
    const id = button.closest('[data-catalog-item]').dataset.catalogItem;
    const item = catalogItems.get(id);
    selectedCatalog.add(id);
    selectService(item.service);
    updateCatalogSelection();
    goToBriefing();
    $('#form-step-1').focus({preventScroll: true});
    toast(item.name + ' incluído no orçamento. Informe as quantidades e preferências nos detalhes.');
  }));
  function updateRefs() {
    const container = $('#reference-chips');
    container.replaceChildren();
    $('#project-references').hidden = refs.size === 0;
    refs.forEach(reference => {
      const chip = document.createElement('span');
      chip.className = 'reference-chip';
      chip.append(document.createTextNode(reference));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '×';
      remove.setAttribute('aria-label', 'Remover referência ' + reference);
      remove.addEventListener('click', () => { refs.delete(reference); updateRefs(); });
      chip.append(remove);
      container.append(chip);
    });
  }
  $('#add-project-reference').addEventListener('click', () => {
    const project = PROJECTS[activeProject];
    refs.add(project.title);
    selectService(project.scope);
    updateRefs();
    dialog.close();
    goToBriefing();
    toast('Referência adicionada ao seu briefing.');
  });
  const briefingDate = form.elements.date;
  function syncDateAppearance() {
    briefingDate.classList.toggle('has-value', Boolean(briefingDate.value));
  }
  briefingDate.addEventListener('input', syncDateAppearance);
  window.addEventListener('pageshow', syncDateAppearance);
  function selectedServices() { return $$('input[name="services"]:checked', form).map(input => input.value); }
  function showStep(step, focus = true) {
    currentStep = step;
    $$('.form-step').forEach(element => { element.hidden = Number(element.dataset.step) !== step; });
    $$('[data-step-label]').forEach(element => {
      const index = Number(element.dataset.stepLabel);
      element.classList.toggle('current', index === step);
      element.classList.toggle('done', index < step);
      if (index === step) element.setAttribute('aria-current', 'step');
      else element.removeAttribute('aria-current');
    });
    if (focus) $('#form-step-' + step).focus();
  }
  function clearErrors(step) {
    $('#step-' + step + '-error').hidden = true;
    $$('.form-step[data-step="' + step + '"] [aria-invalid]').forEach(field => field.removeAttribute('aria-invalid'));
  }
  function validateStep(step) {
    clearErrors(step);
    const section = $('.form-step[data-step="' + step + '"]');
    const errors = [];
    let firstInvalid = null;
    if (step === 1) {
      const missing = selectedServices().length === 0;
      $('#services-error').hidden = !missing;
      if (missing) { errors.push('Selecione uma solução.'); firstInvalid = $('input[name="services"]'); }
    }
    $$('input,select,textarea', section).forEach(field => {
      if (field.type === 'checkbox') return;
      if (field.required && !field.value.trim()) {
        field.setAttribute('aria-invalid', 'true');
        if (!firstInvalid) firstInvalid = field;
        if (field.name === 'project') errors.push('Informe o nome ou tipo do projeto.');
        else if (field.name === 'city') errors.push('Informe a cidade e o estado.');
        else if (field.name === 'name') errors.push('Informe seu nome.');
      } else if (!field.checkValidity()) {
        field.setAttribute('aria-invalid', 'true');
        if (!firstInvalid) firstInvalid = field;
        if (field.type === 'email') errors.push('Confira o formato do e-mail.');
        else if (field.name === 'guests') errors.push('Informe um público entre 1 e 10.000.000 de pessoas.');
        else errors.push('Confira o campo destacado.');
      }
    });
    if (errors.length) {
      const error = $('#step-' + step + '-error');
      error.textContent = errors.join(' ');
      error.hidden = false;
      firstInvalid?.focus();
      return false;
    }
    return true;
  }
  $$('[data-next]').forEach(button => button.addEventListener('click', () => {
    if (validateStep(currentStep)) showStep(Number(button.dataset.next));
  }));
  $$('[data-back]').forEach(button => button.addEventListener('click', () => showStep(Number(button.dataset.back))));
  form.addEventListener('input', event => {
    if (event.target.hasAttribute('aria-invalid')) event.target.removeAttribute('aria-invalid');
    if (event.target.name === 'services' && selectedServices().length) $('#services-error').hidden = true;
    if (event.target.name === 'services' && !event.target.checked) {
      catalogItems.forEach((item, id) => {
        if (item.service === event.target.value) selectedCatalog.delete(id);
      });
      updateCatalogSelection();
    }
    resetArmed = false;
    $('#reset-briefing').textContent = 'Novo briefing';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (currentStep === 1) { if (validateStep(1)) showStep(2); return; }
    if (!validateStep(1)) { showStep(1, false); return; }
    if (!validateStep(2)) { showStep(2, false); return; }
    renderSummary();
    showStep(3);
  });
  function formData() {
    const values = {};
    $$('input,select,textarea', form).forEach(field => {
      if (field.name && field.name !== 'services') values[field.name] = field.value.trim();
    });
    return { values, services: selectedServices(), references: [...refs], items: [...selectedCatalog] };
  }
  function summaryRows() {
    const { values, services, references, items } = formData();
    const date = values.date ? values.date.split('-').reverse().join('/') : 'A definir';
    return [
      ['Projeto', values.project], ['Soluções', services.join(' · ')], ['Cidade / UF', values.city], ['Data prevista', date],
      ['Itens de locação e brindes', items.map(id => catalogItems.get(id).name).join(' · ')],
      ['Nome', values.name], ['Empresa', values.company], ['E-mail', values.email], ['Telefone', values.phone],
      ['Público estimado', values.guests ? values.guests + ' pessoas' : 'A definir'], ['Investimento previsto', values.budget],
      ['Referências do portfólio', references.join(' · ')], ['Sobre o projeto', values.details]
    ].filter(([, value]) => value);
  }
  function renderSummary() {
    const summary = $('#briefing-summary');
    summary.replaceChildren();
    summaryRows().forEach(([label, value]) => {
      const row = document.createElement('div');
      const title = document.createElement('dt');
      const description = document.createElement('dd');
      title.textContent = label;
      description.textContent = value;
      row.append(title, description);
      summary.append(row);
    });
    $('#copy-status').textContent = '';
    $('#copy-fallback').hidden = true;
  }
  function briefingText() {
    return 'XK EVENTOS | BRIEFING DO PROJETO\n\n' + summaryRows().map(([label, value]) => label + ': ' + value).join('\n\n') + '\n\nBriefing preparado pelo visitante. Nenhuma informação foi enviada automaticamente.\n';
  }
  async function copyText(text) {
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
    } catch (_) { /* Continue with a browser-local fallback. */ }
    const area = document.createElement('textarea');
    area.value = text;
    area.className = 'sr-only';
    document.body.append(area);
    area.focus();
    area.select();
    let result = false;
    try { result = document.execCommand('copy'); } catch (_) { /* Let the visitor copy manually. */ }
    area.remove();
    return result;
  }
  $('#copy-briefing').addEventListener('click', async () => {
    const text = briefingText();
    const copied = await copyText(text);
    $('#copy-status').textContent = copied ? 'Briefing copiado. Você decide quando e como compartilhar.' : 'A cópia automática não está disponível. Selecione o texto abaixo para copiar.';
    $('#copy-fallback').hidden = copied;
    if (!copied) { $('#copy-fallback-text').value = text; $('#copy-fallback-text').focus(); $('#copy-fallback-text').select(); }
  });
  function downloadBriefing(blob, filename) {
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = filename;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    $('#copy-status').textContent = 'Briefing preparado para download. Nenhum dado foi enviado.';
  }
  $('#download-briefing').addEventListener('click', () => {
    const blob = new Blob(['\uFEFF' + briefingText()], { type: 'text/plain;charset=utf-8' });
    downloadBriefing(blob, 'briefing-xk-eventos.txt');
  });
  $('#download-briefing-pdf').addEventListener('click', async event => {
    const button = event.currentTarget;
    const status = $('#copy-status');
    button.disabled = true;
    status.textContent = 'Preparando o PDF…';
    try {
      const bytes = await window.createBriefingPdf(summaryRows());
      downloadBriefing(new Blob([bytes], { type: 'application/pdf' }), 'briefing-xk-eventos.pdf');
    } catch (_) {
      status.textContent = 'Não foi possível gerar o PDF. Tente novamente ou use Baixar .txt.';
    } finally {
      button.disabled = false;
    }
  });
  $('#reset-briefing').addEventListener('click', () => {
    if (!resetArmed) {
      resetArmed = true;
      $('#reset-briefing').textContent = 'Confirmar novo briefing';
      toast('Clique novamente para limpar o formulário atual.');
      return;
    }
    form.reset(); refs.clear(); updateRefs(); selectedCatalog.clear(); updateCatalogSelection(); clearErrors(1); clearErrors(2);
    $('#services-error').hidden = true;
    resetArmed = false; $('#reset-briefing').textContent = 'Novo briefing';
    showStep(1);
    toast('Novo briefing iniciado.');
  });
  $$('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    const copied = await copyText(button.dataset.copy);
    toast(copied ? 'Contato copiado. Nenhuma mensagem foi enviada.' : 'Selecione o contato na tela e copie manualmente.');
  }));
  $('#year').textContent = new Date().getFullYear();
})();

(() => {
  const video = document.querySelector('.about-motion');
  const toggle = document.querySelector('.about-motion-toggle');
  if (!video) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let pausedByUser = false;
  let visible = false;
  const sync = () => {
    video.classList.toggle('is-paused', reduced.matches || pausedByUser || !visible || document.hidden);
  };
  toggle?.addEventListener('click', () => {
    pausedByUser = !pausedByUser;
    const label = pausedByUser ? 'Retomar animação' : 'Pausar animação';
    toggle.textContent = label;
    toggle.setAttribute('aria-label', label + ' de fundo');
    sync();
  });
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }).observe(video.parentElement);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  sync();
})();
