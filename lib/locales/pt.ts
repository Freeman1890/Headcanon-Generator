import type { LocaleBundle } from "./types";

export const PT_BUNDLE: LocaleBundle = {
  ui: {
    code: "pt",
    langTag: "pt-BR",
    nativeName: "Português",
    shortLabel: "PT",
    homeLabel: "Início",
    freeBadge: "Gerador grátis na hora · Sem cadastro",
    modeLabels: {
      character: "Personagem",
      relationship: "Ship / Casal",
      oc: "OC Original",
    },
    firstLabel: {
      character: "Nome do personagem",
      relationship: "Primeiro personagem",
      oc: "Nome do seu OC",
    },
    secondLabel: "Segundo personagem",
    fandomLabel: "Fandom ou história (opcional)",
    firstPlaceholder: {
      character: "Ex. Gojo Satoru",
      relationship: "Ex. Gojo Satoru",
      oc: "Ex. Helena",
    },
    secondPlaceholder: "Ex. Geto Suguru",
    fandomPlaceholder: "Ex. Jujutsu Kaisen, Ordem Paranormal",
    rollButton: "Gerar 2 headcanons grátis",
    aiUpsellButton: "5 ideias com IA em inglês · 1 crédito",
    ideaPrefix: "Ideia grátis",
    copyLabel: "Copiar",
    copiedLabel: "Copiado",
    savePngLabel: "Baixar card PNG",
    lockedTitle: "3 ideias extras com IA sob medida",
    lockedHints: [
      "Cena personalizada com detalhes fiéis ao fandom",
      "Diálogo curto alinhado à voz do personagem",
      "Virada leve ou dramática pronta para sua fanfic",
    ],
    lockedCta: "Gerar 5 ideias em inglês com IA",
    toolsSectionTitle: "Geradores grátis em português",
    toolsSectionSubtitle:
      "Escolha uma ferramenta dedicada para ships, casais, OCs, fluff, angst ou universos alternativos (AU).",
    tipsSectionTitle: "Dicas para criar headcanons marcantes",
    faqSectionTitle: "Perguntas frequentes",
    moreToolsTitle: "Mais geradores de headcanons em português",
    englishVersionLabel: "Ver versão em inglês",
    cardBadge: {
      character: "HEADCANON",
      relationship: "SHIP HEADCANON",
      oc: "OC HEADCANON",
    },
    sceneGuide: {
      heading: "Como transformar um headcanon em uma cena completa",
      intro:
        "Uma frase gerada é o ponto de partida, não o texto final. Use este roteiro prático em quatro passos para transformar qualquer ideia em diálogo natural, ficha de RPG ou abertura de capítulo de fanfic.",
      steps: [
        {
          title: "1. Prenda o hábito a um objeto concreto",
          body: "Troque descrições genéricas por algo que o leitor consiga ver: um casaco emprestado, uma caneca lascada, uma anotação na geladeira ou um bilhete antigo guardado no bolso.",
        },
        {
          title: "2. Coloque uma testemunha ou interrupção",
          body: "Um costume silencioso ganha tensão assim que outro personagem percebe o gesto sem querer ou quebra a rotina habitual. A reação inesperada é o que faz a cena andar.",
        },
        {
          title: "3. Preserve a voz original do personagem",
          body: "Se o personagem costuma ser fechado ou orgulhoso, evite discursos emocionais imediatos. Mostre o cuidado por meio de uma desculpa prática, ironia leve ou um gesto discreto.",
        },
        {
          title: "4. Encerre em uma mudança sutil",
          body: "Você não precisa resolver toda a história em um único trecho. Termine a cena logo depois de um pequeno avanço na confiança, um favor aceito ou uma pergunta que fica no ar.",
        },
      ],
      canonNoteTitle: "Diferença entre cânone, headcanon e AU",
      canonNoteBody:
        "Um headcanon é uma interpretação pessoal de fã, não um fato oficial da obra original. Se você mudar acontecimentos confirmados do cânone ou levar o elenco para um universo alternativo (AU), vale avisar no início para alinhar as expectativas de quem lê.",
    },
  },
  home: {
    metaTitle: "Gerador de Headcanons Grátis em Português (Personagens, Ships e OCs)",
    metaDescription:
      "Crie headcanons grátis na hora para personagens, ships, casais e OCs em português. Gere ideias para fanfics, RPG e baixe cards PNG sem precisar de conta.",
    eyebrow: "Gerador de headcanons em português",
    h1: "Gerador de Headcanons Grátis para Personagens, Ships e OCs",
    intro:
      "Digite um nome, escolha personagem, ship ou OC e gere headcanons criativos em português instantaneamente. Copie o texto ou baixe cards PNG 4:5 prontos para TikTok, Pinterest, X e Tumblr.",
    generatorHeading: "Teste o gerador de headcanons grátis",
    generatorSubheading:
      "Sem login nem cadastro. Alterne entre modos e gere quantas combinações quiser.",
    prompts: {
      character: [
        "{a} guarda bilhetes, guardanapos e lembranças de dias bons dentro de um livro antigo e jura que são apenas marcadores de página.",
        "{a} finge que não presta atenção na conversa do grupo, mas lembra exatamente como cada amigo toma café ou chá.",
        "{a} ensaia respostas brilhantes no banho, mas trava completamente quando recebe um elogio sincero de surpresa.",
        "{a} tem uma playlist secreta para dias chuvosos e troca de música na hora se alguém chega perto demais.",
        "{a} confere duas vezes se a porta está trancada, mas insiste com orgulho que nunca fica ansioso.",
        "{a} conserta objetos delicados com uma calma admirável, mas perde a paciência em três segundos com um fone embolado.",
        "{a} anota ideias de madrugada com uma letra tão caótica que nem ele mesmo consegue decifrar na manhã seguinte.",
        "{a} jura que vai descansar só cinco minutos depois de um dia longo e apaga no sofá com a luz acesa.",
      ],
      relationship: [
        "{a} sempre pede comida extra sabendo que {b} vai jurar que está sem fome e roubar metade do prato.",
        "{a} reconhece os passos de {b} no corredor e relaxa os ombros antes mesmo da porta abrir.",
        "Quando começa a chover, {a} entrega o guarda-chuva para {b} sem discutir, mas os dois acabam andando tão perto que se molham igual.",
        "{a} e {b} têm um olhar combinado para escapar de festas ou reuniões cansativas em menos de dois minutos.",
        "{a} guarda até os bilhetes rabiscados que {b} deixa na geladeira, mesmo quando só dizem para comprar pão.",
        "{b} finge se irritar com as piadas de {a}, mas fica preocupado na hora no primeiro dia em que {a} está quieto demais.",
        "{a} sempre cochila apoiado no ombro de {b}, e {b} prefere ficar imóvel com câimbra do que acordá-lo.",
        "{a} tenta cozinhar algo especial para {b}, quase queima a panela e {b} come tudo dizendo que ficou perfeito.",
      ],
      oc: [
        "{a} carrega um objeto gasto da infância no bolso e toca nele sem perceber sempre que precisa esconder nervosismo.",
        "{a} consegue imitar a postura de qualquer pessoa, mas nunca disfarça quando algo realmente o emociona.",
        "{a} mantém um caderno cheio de mapas tortos, nomes riscados e promessas antigas que ainda pretende cumprir.",
        "{a} evita fazer promessas grandes porque leva cada palavra ao pé da letra, mesmo quando custa caro.",
        "{a} acorda antes do sol nascer só para ter dez minutos de silêncio antes que o mundo comece a cobrar respostas.",
        "{a} tem uma cicatriz pequena com uma história totalmente comum, mas inventa uma lenda diferente cada vez que perguntam.",
        "{a} decora o nome de todos os animais da rua muito antes de aprender o nome das pessoas importantes.",
        "{a} sempre observa onde ficam as saídas de qualquer sala, mesmo quando está entre amigos de confiança.",
      ],
    },
    guideSections: [
      {
        title: "O que é um headcanon?",
        body: "Headcanon é uma ideia pessoal que você cria sobre um personagem, casal ou história além do que está confirmado na obra original. Pode ser um hábito engraçado, uma memória antiga ou um detalhe que deixa sua fanfic ou mesa de RPG muito mais viva.",
      },
      {
        title: "Como transformar um headcanon em cena",
        body: "Pegue um hábito pequeno, coloque outra pessoa para testemunhar e decida como o personagem reage. Um simples guarda-chuva emprestado ou um café preparado em silêncio cria diálogo natural sem forçar drama.",
      },
      {
        title: "Feito para fanfics, RPG e redes sociais",
        body: "Copie qualquer resultado em um clique ou baixe um card PNG vertical 4:5 pronto para compartilhar seus headcanons no TikTok, Pinterest, Tumblr ou no Discord da sua mesa.",
      },
    ],
    faqs: [
      {
        q: "O gerador de headcanons em português é gratuito?",
        a: "Sim. Você pode gerar headcanons ilimitados em português para personagens, ships e OCs e baixar cards PNG sem criar conta.",
      },
      {
        q: "Qual a diferença entre o gerador grátis e o gerador com IA?",
        a: "O gerador grátis combina modelos curados instantaneamente no navegador. Para cinco ideias escritas sob medida com contexto profundo do fandom e da cena, você pode usar o gerador com IA por créditos avulsos, sem assinatura.",
      },
      {
        q: "Funciona para animes, jogos, livros e RPG de mesa?",
        a: "Sim. Basta digitar qualquer nome de personagem ou OC e, se quiser, incluir o nome do fandom ou da campanha no campo opcional.",
      },
      {
        q: "Os headcanons gerados são oficiais?",
        a: "Não. Todas as sugestões são ideias criativas de fãs para escrita e RPG, sem vínculo com o cânone oficial.",
      },
    ],
  },
  tools: {
    "ship-headcanon-generator": {
      slug: "ship-headcanon-generator",
      mode: "relationship",
      title: "Gerador de Headcanons de Ships",
      metaTitle: "Gerador de Headcanons de Ships e OTP Grátis em Português",
      metaDescription:
        "Gere headcanons de ships, slow burn, ciúmes bobos e momentos fofos para seu OTP grátis na hora em português, com download de card PNG.",
      eyebrow: "Ships, OTP e química de casal",
      intro:
        "Digite os nomes do seu ship favorito para criar cenas de slow burn, provocações carinhosas e gestos silenciosos prontos para fanfic.",
      prompts: [
        "{a} sempre escolhe o assento mais próximo da porta sem nunca explicar para {b} que é puro instinto protetor.",
        "{b} vive pegando o casaco de {a} emprestado, e {a} passou a comprar um número maior de propósito.",
        "O grupo inteiro já sabe que {a} e {b} se gostam, menos os dois, que ainda debatem se dividir sobremesa conta como encontro.",
        "{a} guarda uma foto tremida de {b} rindo no celular e olha para ela sempre que o dia desanda.",
        "{b} percebe em segundos quando {a} está fingindo que está tudo bem porque o sorriso some rápido demais.",
        "Numa viagem longa, {a} finge estar dormindo só para ver se {b} ajeita o cobertor em silêncio.",
        "{a} e {b} raramente dizem 'estou com saudade'; em vez disso mandam fotos de coisas bobas que lembram o outro.",
        "Quando alguém fala mal de {b}, {a} sai do modo brincalhão para defender o outro com uma seriedade que assusta todo mundo.",
      ],
      tips: [
        {
          title: "Mostre carinho nos detalhes",
          body: "Em um bom slow burn, o sentimento aparece primeiro em pequenos favores que ambos juram não significar nada.",
        },
        {
          title: "Equilibre humor e vulnerabilidade",
          body: "Uma provocação leve seguida de um gesto genuíno dá química imediata ao casal.",
        },
      ],
      faqs: [
        {
          q: "Posso gerar headcanons de qualquer ship de anime ou livro?",
          a: "Sim. O gerador funciona para qualquer dupla de anime, jogos, séries, livros ou OCs.",
        },
        {
          q: "Preciso fazer login para baixar o card PNG?",
          a: "Não. Tanto a geração quanto o download em PNG 4:5 são gratuitos e imediatos.",
        },
        {
          q: "Serve para enemies to lovers?",
          a: "Sim. Muitas dinâmicas funcionam tanto para amigos quanto para rivais que ainda resistem aos sentimentos.",
        },
      ],
    },
    "couple-headcanon-generator": {
      slug: "couple-headcanon-generator",
      mode: "relationship",
      title: "Gerador de Headcanons de Casais",
      metaTitle: "Gerador de Headcanons de Casais Grátis em Português",
      metaDescription:
        "Crie headcanons domésticos, encontros improvisados e rotinas fofas para casais já juntos. Grátis na hora em português com card PNG.",
      eyebrow: "Vida a dois e encontros",
      intro:
        "Perfeito para casais já estabelecidos: cafés da manhã preguiçosos, brigas bobas no mercado e cumplicidade no fim do dia.",
      prompts: [
        "{a} e {b} transformam qualquer ida rápida ao mercado numa discussão séria sobre qual biscoito merece ir para casa.",
        "{a} faz o café ouvindo música baixa enquanto {b} aparece meio sonolento só para abraçá-lo pelas costas.",
        "{a} e {b} têm uma regra fixa: quem perder a aposta da semana escolhe o filme de sexta sem ninguém poder reclamar.",
        "{b} esconde bilhetinhos nos bolsos de {a} antes de dias difíceis e finge surpresa quando {a} encontra.",
        "{a} jura que não sente ciúmes do pet da casa, mas disputa abertamente o espaço no sofá com {b}.",
        "{a} e {b} sempre acabam conversando na cozinha até duas da manhã sobre viagens que ainda nem marcaram.",
        "{b} aprendeu a fazer a bebida favorita de {a} no ponto exato apenas observando durante semanas.",
        "Quando {a} chega exausto, {b} dispensa perguntas longas: só prepara algo quente e coloca a série de conforto.",
      ],
      tips: [
        {
          title: "Explore o cotidiano",
          body: "Pequenas manias dentro de casa deixam o casal muito mais real e apaixonante.",
        },
        {
          title: "Misture leveza e apoio",
          body: "Casais marcantes riem das próprias manias e viram porto seguro nos dias difíceis.",
        },
      ],
      faqs: [
        {
          q: "Qual a diferença entre este gerador e o de ships?",
          a: "Aqui o foco são casais já namorando ou morando juntos, com foco em convivência, encontros e carinho diário.",
        },
        {
          q: "Posso usar para meus OCs casados?",
          a: "Sim, basta inserir os nomes dos seus OCs e gerar quantas cenas quiser.",
        },
        {
          q: "É grátis?",
          a: "Sim, totalmente gratuito e sem limite de usos.",
        },
      ],
    },
    "relationship-headcanon-generator": {
      slug: "relationship-headcanon-generator",
      mode: "relationship",
      title: "Gerador de Headcanons de Relacionamentos",
      metaTitle: "Gerador de Headcanons de Relacionamentos, Amizade e Rivais",
      metaDescription:
        "Gere dinâmicas entre dois personagens: melhores amigos, irmãos, rivais ou parceiros de equipe. Grátis em português para fanfic e RPG.",
      eyebrow: "Amizade, rivalidade e duplas",
      intro:
        "Crie química instantânea para melhores amigos, parceiros de missão, irmãos ou rivais que se conhecem bem demais.",
      prompts: [
        "{a} e {b} conseguem passar horas em silêncio na mesma sala e sair achando que tiveram a melhor conversa da semana.",
        "{a} vive criticando os planos impulsivos de {b}, mas é sempre o primeiro a ir junto quando algo dá errado.",
        "Existe uma disputa silenciosa entre {a} e {b} para ver quem chega primeiro, embora nenhum admita que está competindo.",
        "{b} emprestou algo importante para {a} anos atrás e nunca pediu de volta porque prefere saber que está com ele.",
        "Se alguém de fora subestimar {a}, {b} compra a briga na hora mesmo tendo discutido com {a} cinco minutos antes.",
        "{a} sabe exatamente quando {b} está mentindo porque {b} começa a alinhar objetos na mesa sem perceber.",
        "{a} e {b} dividem uma piada interna tão antiga que ninguém entende por que caem na risada em momentos sérios.",
        "{b} conserta pequenos deslizes de {a} em silêncio e guarda a lembrança só para cobrar um favor semanas depois.",
      ],
      tips: [
        {
          title: "Defina o nível de confiança",
          body: "Pense no favor que fariam sem hesitar e no segredo que ainda evitam tocar.",
        },
        {
          title: "Mostre ação e reação",
          body: "A graça de uma dupla aparece quando o hábito de um provoca uma resposta imediata no outro.",
        },
      ],
      faqs: [
        {
          q: "Funciona para amizades platônicas?",
          a: "Sim. As dinâmicas foram pensadas para amigos, família escolhida, colegas e rivais.",
        },
        {
          q: "Posso usar para criar vínculos de RPG de mesa?",
          a: "Sim, é excelente para criar história compartilhada entre dois jogadores antes da sessão zero.",
        },
        {
          q: "Posso levar os nomes para o gerador com IA?",
          a: "Sim, o botão secundário envia os nomes preenchidos direto para o gerador principal com IA.",
        },
      ],
    },
    "oc-headcanon-generator": {
      slug: "oc-headcanon-generator",
      mode: "oc",
      title: "Gerador de Headcanons para OC",
      metaTitle: "Gerador de Headcanons para OC Grátis em Português",
      metaDescription:
        "Crie manias, contradições, hábitos e detalhes únicos para o seu OC (personagem original). Grátis na hora em português com card PNG.",
      eyebrow: "Criação de personagens originais",
      intro:
        "Dê vida ao seu OC em segundos com hábitos cotidianos, manias inesperadas e pequenos segredos que funcionam em qualquer história.",
      prompts: [
        "{a} coleciona chaves velhas, moedas ou botões achados pelo caminho, convencido de que um dia terão utilidade.",
        "{a} fala com firmeza diante de estranhos, mas fica sem jeito se alguém pergunta o que quer ganhar de aniversário.",
        "{a} memoriza os horários mais vazios dos lugares que frequenta e sempre sabe qual cadeira tem a melhor vista.",
        "{a} nunca joga fora uma roupa remendada porque sente que cada conserto guarda uma memória importante.",
        "{a} tem um talento inesperado para cozinhar ou consertar coisas, mas prefere deixar todo mundo achar que é desastrado.",
        "{a} lembra cada detalhe de uma discussão de cinco anos atrás, mas esquece onde deixou a própria mochila há dez minutos.",
        "{a} copia gestos das pessoas que admira sem perceber até alguém apontar o hábito.",
        "{a} escreve cartas que nunca envia só para organizar o que sente quando uma escolha tira o sono.",
      ],
      tips: [
        {
          title: "Aposte em contradições",
          body: "Um OC durão com um cuidado delicado ou um OC bagunceiro super metódico com uma única coisa chama atenção rápido.",
        },
        {
          title: "Teste o hábito em cena",
          body: "Se o detalhe muda o jeito que seu OC age sob pressão, vale entrar na ficha definitiva.",
        },
      ],
      faqs: [
        {
          q: "O que é um OC?",
          a: "OC vem de Original Character, ou seja, um personagem original criado por você para livros, quadrinhos, fanfics ou RPG.",
        },
        {
          q: "Funciona para personagens de RPG como D&D ou Ordem Paranormal?",
          a: "Sim. Basta colocar o nome do personagem e o nome do cenário ou campanha no campo opcional.",
        },
        {
          q: "Posso usar as ideias livremente na minha história?",
          a: "Sim. Use cada resultado como ponto de partida criativo e adapte como preferir.",
        },
      ],
    },
    "oc-questions-generator": {
      slug: "oc-questions-generator",
      mode: "oc",
      title: "Gerador de Perguntas para OC",
      metaTitle: "Gerador de Perguntas para OC Grátis em Português",
      metaDescription:
        "Responda perguntas criativas sobre seu OC para aprofundar personalidade, passado, medos e escolhas. Grátis em português.",
      eyebrow: "Perguntas para desenvolver OC",
      intro:
        "Descubra como seu personagem realmente pensa respondendo perguntas rápidas sobre limites, lealdades e pequenas fraquezas.",
      prompts: [
        "Qual pequena mentira {a} repete sobre si mesmo para evitar perguntas indiscretas?",
        "Se {a} precisasse sair de casa em cinco minutos, qual objeto sem valor financeiro levaria primeiro?",
        "Que mania dos outros irrita {a} na hora, mesmo sendo algo que ele próprio faz quando está cansado?",
        "Para quem {a} ligaria às três da manhã se cometesse um erro grande que não consegue resolver sozinho?",
        "Qual elogio deixa {a} mais desconfortável porque ele sente que ainda não merece ouvir?",
        "Que promessa antiga {a} quebrou e tenta compensar hoje sem nunca falar sobre o assunto?",
        "Qual sinal pequeno entrega que {a} finalmente passou a confiar em alguém novo?",
        "Se {a} ganhasse um dia inteiro sem perigo nem obrigação, o que faria quando ninguém estivesse olhando?",
      ],
      tips: [
        {
          title: "Responda duas vezes",
          body: "Anote primeiro o que seu OC responderia em público e depois a verdade que ele guarda para si.",
        },
        {
          title: "Compartilhe no grupo de escrita",
          body: "Baixe o card PNG e use a pergunta como desafio diário com amigos ou na mesa de RPG.",
        },
      ],
      faqs: [
        {
          q: "Como essas perguntas ajudam a criar um personagem?",
          a: "Elas tiram o OC da lista de adjetivos genéricos e revelam escolhas concretas que aparecem nos diálogos.",
        },
        {
          q: "É gratuito?",
          a: "Sim, gere quantas perguntas quiser sem login.",
        },
        {
          q: "Posso baixar em imagem?",
          a: "Sim, clique em Baixar card PNG para salvar no formato 4:5.",
        },
      ],
    },
    "oc-backstory-generator": {
      slug: "oc-backstory-generator",
      mode: "oc",
      title: "Gerador de Backstory para OC",
      metaTitle: "Gerador de Backstory e Passado para OC Grátis em Português",
      metaDescription:
        "Gere ganchos de passado, segredos, promessas antigas e viradas de história para o backstory do seu OC grátis na hora.",
      eyebrow: "Passado, segredos e viradas",
      intro:
        "Crie um passado que ainda cobra respostas no presente: acordos inacabados, escolhas difíceis e laços que podem voltar a qualquer momento.",
      prompts: [
        "{a} assumiu a culpa por um erro de outra pessoa anos atrás para protegê-la, e ela nunca soube a verdade.",
        "Antes da vida atual, {a} aprendeu um ofício totalmente diferente que ainda aparece nos seus reflexos sob pressão.",
        "{a} guarda metade de um objeto ou acordo quebrado; a outra metade está com alguém que jurou nunca mais encontrar.",
        "Um fracasso público obrigou {a} a ir embora e recomeçar longe com uma reputação construída do zero.",
        "{a} cresceu sob regras tão rígidas que até hoje confunde pedir ajuda com falhar.",
        "Um desconhecido salvou {a} em um momento decisivo e sumiu antes que ele pudesse retribuir o favor.",
        "{a} abriu mão de um sonho antigo por lealdade à família e ainda se pergunta como teria sido escolher diferente.",
        "Existe uma cidade ou bairro para onde {a} evita voltar por causa de uma conversa que ficou pela metade.",
      ],
      tips: [
        {
          title: "Ligue o passado à trama",
          body: "Os melhores backstories trazem pessoas ou consequências que podem bater à porta no meio da história.",
        },
        {
          title: "Deixe pontas soltas",
          body: "Mistérios abertos dão espaço para descobertas surpreendentes ao longo da narrativa.",
        },
      ],
      faqs: [
        {
          q: "Todo backstory precisa ser trágico?",
          a: "Não. Escolhas difíceis, mudanças de cidade e promessas inacabadas geram ótima tensão sem exageros.",
        },
        {
          q: "Funciona para fichas de RPG?",
          a: "Sim. Cada resultado funciona como gancho pronto para o mestre conectar à campanha.",
        },
        {
          q: "Preciso pagar ou criar conta?",
          a: "Não, é 100% gratuito e instantâneo.",
        },
      ],
    },
    "random-headcanon-generator": {
      slug: "random-headcanon-generator",
      mode: "character",
      title: "Gerador de Headcanons Aleatórios",
      metaTitle: "Gerador de Headcanons Aleatórios Grátis em Português",
      metaDescription:
        "Sorteie headcanons aleatórios, engraçados e inesperados para qualquer personagem na hora. Grátis em português, sem login e com card PNG.",
      eyebrow: "Ideias aleatórias na hora",
      intro:
        "Quebre o bloqueio criativo em um clique com manias inesperadas, hábitos engraçados e cenas rápidas para qualquer personagem.",
      prompts: [
        "{a} leva jogos de tabuleiro absurdamente a sério e guarda rancor brincalhão por meses se perder na sorte.",
        "{a} tem uma opinião surpreendentemente forte sobre a temperatura exata em que o café ou chá deve ser servido.",
        "{a} conhece atalhos improváveis pela cidade inteira, mas se perde sempre que tenta seguir um mapa oficial.",
        "{a} conversa baixinho com plantas, bichos ou aparelhos travados e jura que assim tudo funciona melhor.",
        "{a} vive esquecendo que dia da semana é, mas lembra o aniversário de cada amigo próximo sem olhar agenda.",
        "{a} coleciona canecas diferentes porque fica com pena de deixar a última sozinha na prateleira.",
        "{a} tenta fazer cara séria em fotos em grupo, mas sempre acaba piscando ou rindo no último segundo.",
        "{a} espia a última página de um livro emprestado antes de começar só para ter certeza de que não vai sofrer demais.",
      ],
      tips: [
        {
          title: "Abrace o contraste",
          body: "Aplicar um hábito banal a um personagem sério ou épico gera comédia instantânea.",
        },
        {
          title: "Junte duas ideias",
          body: "Role duas vezes seguidas e misture os resultados na mesma cena para criar algo único.",
        },
      ],
      faqs: [
        {
          q: "Posso testar sem colocar nome de fandom?",
          a: "Sim, o campo de fandom é opcional e você pode gerar ideias com qualquer nome.",
        },
        {
          q: "As ideias repetem o tempo todo?",
          a: "O gerador evita repetir os modelos anteriores imediatamente para variar cada clique.",
        },
        {
          q: "Posso postar o card no TikTok ou X?",
          a: "Sim, basta clicar em Baixar card PNG para gerar a imagem vertical 4:5.",
        },
      ],
    },
    "fluff-headcanon-generator": {
      slug: "fluff-headcanon-generator",
      mode: "relationship",
      title: "Gerador de Headcanons Fluff",
      metaTitle: "Gerador de Headcanons Fluff e Momentos Fofos em Português",
      metaDescription:
        "Crie headcanons fluff, acolhedores e cheios de carinho para ships, casais e amigos. Grátis na hora em português com download PNG.",
      eyebrow: "Conforto, carinho e cenas fofas",
      intro:
        "Tardes de chuva, cobertores quentes e gestos de cuidado silencioso para dar um respiro aconchegante aos seus personagens.",
      prompts: [
        "{a} sempre aquece a caneca entre as mãos antes de entregar para {b} nas manhãs frias.",
        "Quando {b} pega no sono lendo, {a} marca a página com cuidado, apaga o abajur e cobre os ombros dele sem fazer barulho.",
        "{a} aprende a cantarolar a música favorita de {b} e nem percebe quando começa a cantá-la na cozinha.",
        "Em dias de chuva, {a} e {b} fazem chocolate quente e revezam a leitura em voz alta perto da janela.",
        "{b} sempre guarda o último pedaço do doce para {a}, mesmo sabendo que {a} vai insistir em dividir ao meio.",
        "{a} junta pequenas lembranças que sabe que vão arrancar um sorriso de {b}: uma flor prensada, um adesivo ou uma pedra bonita.",
        "Depois de uma semana pesada, {b} monta uma pilha de almofadas no sofá para {a} e proíbe falar de problemas até a noite.",
        "{a} abre um sorriso diferente sempre que ouve {b} falar animado do assunto favorito, mesmo sem entender metade.",
      ],
      tips: [
        {
          title: "Use detalhes sensoriais",
          body: "Cheiro de café fresco, chuva na janela e cobertor macio dão clima imediato à cena.",
        },
        {
          title: "Mantenha a calma",
          body: "O charme do fluff está justamente em deixar os personagens baixarem a guarda sem urgência.",
        },
      ],
      faqs: [
        {
          q: "O que significa fluff em fanfics?",
          a: "Fluff descreve cenas leves, fofas e reconfortantes, focadas em afeto e bem-estar sem grande conflito.",
        },
        {
          q: "Serve para amizades fofas também?",
          a: "Sim, os prompts funcionam tanto para casais quanto para melhores amigos ou família escolhida.",
        },
        {
          q: "É grátis?",
          a: "Sim, totalmente gratuito e sem cadastro.",
        },
      ],
    },
    "angst-headcanon-generator": {
      slug: "angst-headcanon-generator",
      mode: "relationship",
      title: "Gerador de Headcanons Angst",
      metaTitle: "Gerador de Headcanons Angst e Drama Emocional em Português",
      metaDescription:
        "Gere headcanons de angst, tensão emocional, sacrifícios silenciosos e hurt/comfort para suas fanfics e ships. Grátis em português.",
      eyebrow: "Tensão emocional e hurt/comfort",
      intro:
        "Explore palavras não ditas, promessas pesadas e momentos em que a armadura emocional dos personagens finalmente racha.",
      prompts: [
        "{a} ainda guarda uma mensagem não enviada para {b} porque nunca achou um jeito de pedir desculpas sem piorar tudo.",
        "{b} sorri dizendo que já superou aquela briga antiga com {a}, mas ainda muda de calçada perto do lugar onde aconteceu.",
        "{a} protege {b} de longe sabendo que, se {b} descobrir o preço pago, nunca vai perdoá-lo.",
        "{a} e {b} lembram do mesmo dia como o momento em que tudo quebrou, mas cada um acredita que a culpa foi só sua.",
        "{a} só admite o quanto teve medo quando {b} já está fora de perigo e a adrenalina passa de vez.",
        "{b} guarda um objeto quebrado que era de {a} porque jogar fora seria admitir que aquela fase acabou.",
        "Quando {a} finalmente toma coragem para dizer a verdade, {b} corta o assunto com uma piada para não ouvir.",
        "Mesmo no auge do afastamento, {a} ainda lembra os horários, alergias e medos de {b} por pura memória afetiva.",
      ],
      tips: [
        {
          title: "Mostre o afeto por baixo da dor",
          body: "O angst impacta de verdade quando fica claro o quanto os dois ainda se importam.",
        },
        {
          title: "Combine com hurt/comfort",
          body: "Abrir uma brecha para reconciliação ou cuidado deixa a cena ainda mais marcante.",
        },
      ],
      faqs: [
        {
          q: "O que é angst em fanfiction?",
          a: "É um estilo focado em conflito emocional, saudade, sacrifícios e conversas difíceis entre personagens.",
        },
        {
          q: "Funciona para rivais e amigos afastados?",
          a: "Sim, serve para qualquer dupla com história marcante e pendências emocionais.",
        },
        {
          q: "Precisa criar conta?",
          a: "Não, você pode gerar e baixar os cards PNG grátis na hora.",
        },
      ],
    },
    "au-prompt-generator": {
      slug: "au-prompt-generator",
      mode: "relationship",
      title: "Gerador de Prompts AU (Universo Alternativo)",
      metaTitle: "Gerador de Prompts AU (Universo Alternativo) Grátis em Português",
      metaDescription:
        "Crie ideias de Coffee Shop AU, Soulmate AU, Realeza AU e universos alternativos para seus ships e personagens grátis em português.",
      eyebrow: "Coffee Shop, Soulmate e Realeza AU",
      intro:
        "Leve seus personagens para cafeterias, cortes reais, fios vermelhos do destino ou livrarias misteriosas sem perder a essência deles.",
      prompts: [
        "Coffee Shop AU: {a} trabalha no turno da noite de uma cafeteria tranquila e {b} sempre entra dez minutos antes de fechar pedindo algo complicado.",
        "Soulmate AU: {a} e {b} escutam a música que o outro cantarola, mas passam anos achando que é só coisa da própria cabeça.",
        "Realeza AU: {a} é o guarda-costas que detesta protocolos e {b} é o herdeiro que foge pela janela da biblioteca.",
        "Livraria AU: {a} e {b} trocam recados sarcásticos nas margens do mesmo livro de sebo há meses sem nunca terem se visto.",
        "Fantasia Urbana AU: {a} cuida de uma loja de itens mágicos defeituosos e {b} é o fiscal encarregado de fechá-la.",
        "Universidade AU: {a} e {b} disputam a mesma bolsa até uma queda de energia trancá-los na biblioteca antes da entrega final.",
        "Viagem no Tempo AU: {a} descobre que toda vez que tenta corrigir um detalhe do passado acaba reencontrando {b} em outra época.",
        "Floricultura e Tatuagem AU: {a} trabalha na floricultura cheia de sol e {b} no estúdio de tatuagem em frente; eles conversam deixando café na porta.",
      ],
      tips: [
        {
          title: "Mantenha a voz original",
          body: "O melhor de um AU é reconhecer imediatamente o jeito dos personagens mesmo em uma profissão ou época diferente.",
        },
        {
          title: "Comece pelo encontro",
          body: "Apresente as regras do universo aos poucos durante a primeira conversa entre os dois.",
        },
      ],
      faqs: [
        {
          q: "O que significa AU em fanfics?",
          a: "AU significa Alternate Universe (Universo Alternativo), quando personagens conhecidos vivem em um cenário diferente do original.",
        },
        {
          q: "Quais temas de AU aparecem no gerador?",
          a: "Coffee Shop, Soulmate, Realeza, Universidade, Livraria, Fantasia Urbana e Viagem no Tempo.",
        },
        {
          q: "Posso gerar grátis?",
          a: "Sim, com gerações ilimitadas e download em PNG grátis.",
        },
      ],
    },
  },
};
