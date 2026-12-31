window.FAMILY_DATA = {
  generations: [
    { level: 1, title: "1ª Geração — Pesquisador", subtitle: "Ponto de partida da árvore materna" },
    { level: 2, title: "2ª Geração — Mãe", subtitle: "Ponte entre os ramos Ferreira e Muniz" },
    { level: 3, title: "3ª Geração — Avós Maternos e Tias-Avós", subtitle: "De Maraial e Sertãozinho para Palmares" },
    { level: 4, title: "4ª Geração — Bisavós e Tios-Bisavós", subtitle: "Engenhos, sítios e lavoura na Mata Sul" },
    { level: 5, title: "5ª Geração — Trisavós", subtitle: "Fim do século XIX em Sertãozinho, Água Preta e Maraial" },
    { level: 6, title: "6ª Geração — Tetravós", subtitle: "Registros mais antigos identificados até agora (séc. XIX)" }
  ],

  people: [
    {
      id: "evandro",
      fsId: "GFW1-WWC",
      name: "Evandro Ferreira Paulino",
      generation: 1,
      branch: "nucleo",
      role: "Pesquisador (Vivo)",
      living: true,
      dates: "Pessoa viva (dados preservados por privacidade)",
      places: "Pesquisa sobre raízes em Pernambuco",
      occupation: "Organizador e pesquisador desta árvore genealógica",
      parentIds: ["socorro"],
      bio: "Iniciou o levantamento documental desta linhagem materna a partir de documentos familiares e registros do FamilySearch.",
      sources: [
        { label: "Árvore no FamilySearch", url: "https://www.familysearch.org/pt/tree/pedigree/landscape/GFW1-WWC" }
      ]
    },
    {
      id: "socorro",
      fsId: "GFW1-ZVK",
      name: "Maria do Socorro Muniz Ferreira",
      generation: 2,
      branch: "nucleo",
      role: "Mãe (Viva)",
      living: true,
      dates: "Nascida em Maraial–PE (pessoa viva; data preservada)",
      places: "Maraial / Palmares, PE",
      occupation: "Registro civil no 2º Distrito de Palmares–PE",
      parentIds: ["cicero", "maria-carmo"],
      bio: "É na geração dela que os sobrenomes 'Muniz' e 'Ferreira' se unem pela primeira vez: 'Ferreira' veio do pai Cícero Augusto Ferreira e 'Muniz' veio da mãe Maria do Carmo Muniz. Sua certidão de nascimento (Cartório do 2º Distrito de Palmares) trouxe o nome da avó materna Josefa Maria da Conceição, mantendo em aberto o avô materno João Caetano Muniz até a busca posterior.",
      sources: [
        { label: "Ficha no FamilySearch", url: "https://www.familysearch.org/pt/tree/person/details/GFW1-ZVK" }
      ]
    },
    {
      id: "cicero",
      fsId: "GLSP-DQD",
      name: "Cícero Augusto Ferreira",
      generation: 3,
      branch: "ferreira",
      role: "Avô materno",
      living: false,
      dates: "Falecido em 09/03/2017",
      places: "Palmares, PE (raízes em Maraial / Sertãozinho)",
      occupation: "Servente (1986); alfabetizado — assinou o próprio nome",
      parentIds: ["manoel-augusto", "alexandrina"],
      partnerIds: ["maria-carmo"],
      siblingIds: ["josefa-irma", "maria-irma", "regina-irma"],
      bio: "Diferente dos pais, que assinaram o casamento de 1934 a rogo por serem analfabetos, Cícero vivia na área urbana de Palmares e assinou de próprio punho em 02/03/1986 como declarante do óbito de sua mãe Alexandrina, declarando-se solteiro e servente.",
      sources: [
        { label: "Ficha GLSP-DQD", url: "https://www.familysearch.org/pt/tree/person/details/GLSP-DQD" },
        { label: "Óbito da mãe Alexandrina (1986)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-D17Q-S5Y?view=fullText&keywords=C%C3%ADcero+Augusto+Ferreira&lang=pt" }
      ]
    },
    {
      id: "maria-carmo",
      fsId: "PV4Q-NG2",
      name: "Maria do Carmo Muniz",
      generation: 3,
      branch: "muniz",
      role: "Avó materna (Viva)",
      living: true,
      dates: "Pessoa viva (dados preservados por privacidade)",
      places: "Região de Maraial / Palmares, PE",
      occupation: "Guardiã da memória viva do ramo Muniz",
      parentIds: ["joao-caetano", "josefa-muniz"],
      partnerIds: ["cicero"],
      siblingIds: ["irene-muniz"],
      bio: "A identificação de seus pais (João Caetano Muniz e Josefa Maria da Conceição) e a confirmação de sua irmã Irene Muniz (1944–1992) permitiram subir mais duas gerações em Maraial até os tetravós Pedro Flôr da Silva e Maria Francisca da Conceição.",
      sources: [
        { label: "Ficha PV4Q-NG2", url: "https://www.familysearch.org/pt/tree/person/details/PV4Q-NG2" }
      ]
    },
    {
      id: "josefa-irma",
      fsId: "PV4W-G9M",
      name: "Josefa Maria Ferreira",
      generation: 3,
      branch: "ferreira",
      isSibling: true,
      siblingOf: "cicero",
      role: "Tia-avó (irmã de Cícero)",
      living: false,
      dates: "01/04/1935 – 03/05/2013",
      places: "Nasceu em Maraial–PE · Faleceu em Palmares–PE",
      occupation: "Morou na Rua Ozório de Almeida, Santo Onofre, Palmares–PE",
      parentIds: ["manoel-augusto", "alexandrina"],
      bio: "Filha mais velha conhecida de Manoel e Alexandrina, nascida quase um ano após o casamento dos pais em Sertãozinho de Baixo. Faleceu no Hospital Regional dos Palmares aos 78 anos; o termo registra que deixou bens e filhos (declarante: Quitéria Ferreira da Silva).",
      sources: [
        { label: "Óbito em Palmares (2013)", url: "https://www.familysearch.org/ark:/61903/1:1:65YD-HMVB?lang=pt" }
      ]
    },
    {
      id: "maria-irma",
      fsId: "PV44-41M",
      name: "Maria",
      generation: 3,
      branch: "ferreira",
      isSibling: true,
      siblingOf: "cicero",
      role: "Tia-avó (irmã de Cícero)",
      living: false,
      dates: "c. 1939 – 14/04/1944",
      places: "Engenho Laranjeiras, Sertãozinho de Baixo, Maraial–PE",
      occupation: "Faleceu na infância aos 5 anos (sarampo)",
      parentIds: ["manoel-augusto", "alexandrina"],
      bio: "Seu óbito foi declarado pelo próprio pai Manoel Augusto Ferreira, então agricultor no Engenho Laranjeiras. Foi sepultada no cemitério público de Sertãozinho.",
      sources: [
        { label: "Óbito em Sertãozinho (1944)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DYC9-KSF?view=fullText&lang=pt" }
      ]
    },
    {
      id: "regina-irma",
      fsId: "PV4W-RDQ",
      name: "Regina",
      generation: 3,
      branch: "ferreira",
      isSibling: true,
      siblingOf: "cicero",
      role: "Tia-avó (irmã de Cícero)",
      living: false,
      dates: "c. 1945 – 25/04/1951",
      places: "Engenho Laranjeiras, Sertãozinho de Baixo, Maraial–PE",
      occupation: "Faleceu na infância aos 6 anos",
      parentIds: ["manoel-augusto", "alexandrina"],
      bio: "Morava com a família no Engenho Laranjeiras quando faleceu em abril de 1951, confirmando que Manoel e Alexandrina permaneceram na zona rural de Sertãozinho até os anos 1950.",
      sources: [
        { label: "Óbito em Sertãozinho (1951)", url: "https://www.familysearch.org/ark:/61903/1:1:65PG-5Q9J?lang=pt" }
      ]
    },
    {
      id: "dulcelene",
      fsId: "PV4H-NVC",
      name: "Dulcelene",
      generation: 3,
      branch: "ferreira",
      isSibling: true,
      siblingOf: "levino-augusto",
      role: "Prima dos avós (filha de Levino)",
      living: false,
      dates: "c. 1948 – 12/11/1951",
      places: "Sítio São Pedro, Sertãozinho de Baixo, Maraial–PE",
      occupation: "Faleceu na infância aos 3 anos",
      parentIds: ["levino-augusto", "margarida-pereira"],
      bio: "Filha de Levino Augusto Ferreira (irmão de Manoel) e Margarida Pereira e Silva, registrada no cartório de Sertãozinho de Baixo.",
      sources: [
        { label: "Óbito em Sertãozinho (1951)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DYC9-6LF?view=fullText&lang=pt" }
      ]
    },
    {
      id: "irene-muniz",
      fsId: "PV41-2HB",
      name: "Irene Muniz",
      generation: 3,
      branch: "muniz",
      isSibling: true,
      siblingOf: "maria-carmo",
      role: "Tia-avó (irmã de Maria do Carmo)",
      living: false,
      dates: "28/06/1944 – 09/06/1992",
      places: "Maraial → Sertãozinho de Cima, Maraial–PE",
      occupation: "Solteira, sem filhos; irmã de Maria do Carmo Muniz",
      parentIds: ["joao-caetano", "josefa-muniz"],
      bio: "Nascida em 28/06/1944 em Maraial (reg. nº 5.731, fls. 29) e falecida em 09/06/1992 em Sertãozinho de Cima aos 48 anos. Sua certidão de óbito comprova integralmente a filiação como filha de João Caetano Muniz e Josefa da Conceição (ambos já falecidos), tendo como declarante Manoel Caetano Muniz.",
      sources: [
        { label: "Ficha PV41-2HB", url: "https://www.familysearch.org/pt/tree/person/details/PV41-2HB" },
        { label: "Óbito em Sertãozinho (1992)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-6XBW-BV4?view=fullText&lang=pt" }
      ]
    },
    {
      id: "manoel-augusto",
      fsId: "PV4Q-LWG",
      name: "Manoel Augusto Ferreira",
      generation: 4,
      branch: "ferreira",
      role: "Bisavô materno",
      living: false,
      dates: "c. 1903–1905 – 06/07/1980",
      places: "Sítio Mumbuca e Eng. Laranjeiras (Sertãozinho/Maraial) → Palmares–PE",
      occupation: "Jornaleiro (1934) e agricultor (1944); assinou a rogo",
      parentIds: ["augusto-ferreira", "francisca-espirito-santo"],
      partnerIds: ["alexandrina"],
      siblingIds: ["maria-francisca-ferreira", "jose-augusto", "joana-espirito-santo", "joao-augusto", "antonio-augusto", "levino-augusto"],
      bio: "Trabalhou como jornaleiro (trabalhador rural pago por dia de serviço) no Sítio Mumbuca e agricultor no Engenho Laranjeiras antes de ir para Palmares, onde faleceu em 1980 na Rua Agamenon Magalhães, nº 96. Declarou o óbito da mãe Francisca em 1932, citando seus 6 irmãos no Engenho Buenos Ayres.",
      sources: [
        { label: "Casamento (1934)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DYC9-HJL?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AX9TT-MBHK&action=view&cc=2016195&lang=pt" },
        { label: "Óbito (1980)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-6LJ9-66W?view=fullText&keywords=Manoel+Augusto+Ferreira&lang=pt" }
      ]
    },
    {
      id: "alexandrina",
      fsId: "GLSP-4LC",
      name: "Alexandrina Maria da Conceição",
      generation: 4,
      branch: "leocadio",
      role: "Bisavó materna",
      living: false,
      dates: "c. 1910–1912 – 02/03/1986",
      places: "Sítio Mumbuca e Sertãozinho de Baixo → Palmares–PE",
      occupation: "Doméstica e trabalhadora aposentada; casada: Alexandrina Maria Ferreira",
      parentIds: ["joaquim-leocadio", "josefa-leocadio"],
      partnerIds: ["manoel-augusto"],
      siblingIds: ["joao-leocadio", "genuina", "adalgisa", "francisca-felisbina", "rozenda", "jose-leocadio", "quiteria", "francisco-leocadio"],
      bio: "Morava no Sítio Mumbuca quando casou aos 22 anos em 1934. Após mudar-se para Palmares, viveu na Rua Santos Dumont, nº 382, onde faleceu viúva em 1986 (sepultada no Cemitério Parque das Palmeiras).",
      sources: [
        { label: "Casamento (1934)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DYC9-HJL?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AX9TT-MBHK&action=view&cc=2016195&lang=pt" },
        { label: "Óbito (1986)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-D17Q-S5Y?view=fullText&keywords=C%C3%ADcero+Augusto+Ferreira&lang=pt" }
      ]
    },
    {
      id: "joao-caetano",
      fsId: "PV44-VYK",
      name: "João Caetano Muniz",
      generation: 4,
      branch: "muniz",
      role: "Bisavô materno",
      living: false,
      dates: "25/08/1907 – 01/05/1983",
      places: "Nasceu no Eng. Batateira (Maraial) · Faleceu no Sítio Elisbão (Sertãozinho, Maraial–PE)",
      occupation: "Trabalhador rural aposentado; não alfabetizado",
      parentIds: ["maria-josefa"],
      partnerIds: ["josefa-muniz"],
      bio: "Nasceu em 25/08/1907 no Engenho Batateira e fez seu registro tardio em novembro de 1972 sem nome paterno declarado — apesar de sua mãe (Maria Josefa da Conceição) e avós (Pedro Flôr da Silva e Maria Francisca) não assinarem 'Muniz'. Em 26/12/1976, em Maraial, o próprio João Caetano Muniz declarou o óbito de Antonio Caetano Muniz (c. 1916–1976), também filho natural sem pai declarado usando o mesmo composto 'Caetano Muniz'. Já o batismo de 1902 em Palmares cujo OCR lia 'João Caetano Munez' foi corrigido visualmente como 'Jozé Caetano Muniz' (homônimo ou parente próximo).",
      sources: [
        { label: "Registro Tardio de Nascimento (1972)", url: "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSN9-R97S-J?view=fullText&keywords=Jo%C3%A3o+Caetano+Muniz&lang=pt" },
        { label: "Óbito de Antonio Caetano Muniz (decl. 1976)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-6X1F-TW?view=fullText&lang=pt" },
        { label: "Óbito em Sertãozinho (1983)", url: "https://www.familysearch.org/ark:/61903/1:1:65V8-Y9CC?lang=pt" }
      ]
    },
    {
      id: "josefa-muniz",
      fsId: "PV44-Z2Z",
      name: "Josefa Maria da Conceição (Muniz)",
      generation: 4,
      branch: "muniz",
      role: "Bisavó materna",
      living: false,
      dates: "Falecida (século XX)",
      places: "Região de Maraial / Sertãozinho, PE",
      occupation: "Matriarca citada na certidão de 1962 da neta",
      partnerIds: ["joao-caetano"],
      bio: "Consta como única avó materna na certidão de nascimento da neta Maria do Socorro (1962). Não deve ser confundida com a trisavó homônima de mesmo nome (esposa de Joaquim Leocádio da Silva).",
      sources: [
        { label: "Ficha PV44-Z2Z", url: "https://www.familysearch.org/pt/tree/person/details/PV44-Z2Z" }
      ]
    },
    // Irmãos de Manoel Augusto Ferreira (Gen 4 colaterais)
    {
      id: "maria-francisca-ferreira",
      fsId: "PV4C-2SF",
      name: "Maria Francisca Ferreira",
      generation: 4,
      branch: "ferreira",
      isSibling: true,
      siblingOf: "manoel-augusto",
      role: "Tia-bisavó (irmã de Manoel)",
      living: false,
      dates: "c. março/1903 (bat. 04/10/1903) – séc. XX",
      places: "Capela de Sertãozinho / Eng. Buenos Ayres",
      occupation: "Citada entre os 7 filhos de Francisca em 1932",
      parentIds: ["francisca-espirito-santo"],
      bio: "Batizada na Capela do Povoado Sertãozinho em 04/10/1903 com 7 meses de idade, como filha natural de Francisca Maria do Espírito Santo.",
      sources: [
        { label: "Batismo (1903)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-D1ZQ-D7N?view=fullText&keywords=Augusto%2CFrancisca&lang=pt" }
      ]
    },
    {
      id: "jose-augusto",
      fsId: "PV4C-7G1",
      name: "José Augusto Ferreira",
      generation: 4,
      branch: "ferreira",
      isSibling: true,
      siblingOf: "manoel-augusto",
      role: "Tio-bisavô (irmão de Manoel)",
      living: false,
      dates: "c. 1908 – após 06/07/1980",
      places: "Eng. Buenos Ayres → Palmares–PE",
      occupation: "Casado e residente em Palmares (1977–1980)",
      parentIds: ["francisca-espirito-santo"],
      bio: "Declarou e assinou o óbito do irmão Manoel Augusto Ferreira em 1980 e também o do cunhado José Leocádio da Silva em 1977, ambos em Palmares — mostrando o laço próximo entre os dois ramos.",
      sources: [
        { label: "Óbito da mãe Francisca (1932)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DYC9-XMH?view=fullText&keywords=Augusto+Ferreira%2CFrancisca&lang=pt" },
        { label: "Óbito de José Leocádio (1977)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-6LJ9-2DJ?view=fullText&lang=pt" }
      ]
    },
    {
      id: "joana-espirito-santo",
      fsId: "PV4C-3J4",
      name: "Joana Maria do Espírito Santo",
      generation: 4,
      branch: "ferreira",
      isSibling: true,
      siblingOf: "manoel-augusto",
      role: "Tia-bisavó (irmã de Manoel)",
      living: true,
      dates: "c. 1912 (sem óbito localizado ainda)",
      places: "Eng. Buenos Ayres, Sertãozinho",
      occupation: "Citada com 20 anos no óbito da mãe em 1932",
      parentIds: ["francisca-espirito-santo"],
      bio: "Quarta filha listada no óbito de Francisca Maria do Espírito Santo em 18/06/1932. Mantida sem data de óbito na árvore online até que surja registro.",
      sources: [
        { label: "Ficha PV4C-3J4", url: "https://www.familysearch.org/pt/tree/person/details/PV4C-3J4" }
      ]
    },
    {
      id: "joao-augusto",
      fsId: "PV4C-5XK",
      name: "João Augusto Ferreira",
      generation: 4,
      branch: "ferreira",
      isSibling: true,
      siblingOf: "manoel-augusto",
      role: "Tio-bisavô (irmão de Manoel)",
      living: true,
      dates: "c. 1914 (sem óbito confirmado)",
      places: "Eng. Buenos Ayres, Sertãozinho",
      occupation: "Citado com 18 anos no óbito da mãe em 1932",
      parentIds: ["francisca-espirito-santo"],
      bio: "Quinto filho listado no óbito de Francisca Maria do Espírito Santo em 18/06/1932.",
      sources: [
        { label: "Ficha PV4C-5XK", url: "https://www.familysearch.org/pt/tree/person/details/PV4C-5XK" }
      ]
    },
    {
      id: "antonio-augusto",
      fsId: "PV4C-TQ4",
      name: "Antonio Augusto Ferreira",
      generation: 4,
      branch: "ferreira",
      isSibling: true,
      siblingOf: "manoel-augusto",
      role: "Tio-bisavô (irmão de Manoel)",
      living: true,
      dates: "c. 1917 (sem óbito confirmado)",
      places: "Eng. Buenos Ayres, Sertãozinho",
      occupation: "Citado com 15 anos no óbito da mãe em 1932",
      parentIds: ["francisca-espirito-santo"],
      bio: "Sexto filho listado no óbito de Francisca Maria do Espírito Santo em 18/06/1932.",
      sources: [
        { label: "Ficha PV4C-TQ4", url: "https://www.familysearch.org/pt/tree/person/details/PV4C-TQ4" }
      ]
    },
    {
      id: "levino-augusto",
      fsId: "PV4H-1GQ",
      name: "Levino Augusto Ferreira",
      generation: 4,
      branch: "ferreira",
      isSibling: true,
      siblingOf: "manoel-augusto",
      role: "Tio-bisavô (irmão de Manoel)",
      living: true,
      dates: "c. 1922 (sem óbito confirmado)",
      places: "Eng. Buenos Ayres / Sítio São Pedro, Sertãozinho",
      occupation: "Pai de Dulcelene (c.1948–1951)",
      parentIds: ["francisca-espirito-santo"],
      partnerIds: ["margarida-pereira"],
      bio: "Caçula dos 7 filhos citados no óbito de Francisca (1932). Aparece como pai de Dulcelene no óbito infantil de 1951 no Sítio São Pedro.",
      sources: [
        { label: "Ficha PV4H-1GQ", url: "https://www.familysearch.org/pt/tree/person/details/PV4H-1GQ" }
      ]
    },
    {
      id: "margarida-pereira",
      fsId: "PV4C-TQ8",
      name: "Margarida Pereira e Silva",
      generation: 4,
      branch: "ferreira",
      isSibling: true,
      siblingOf: "manoel-augusto",
      role: "Esposa/parceira de Levino Augusto",
      living: true,
      dates: "Sem óbito localizado",
      places: "Sítio São Pedro, Sertãozinho",
      occupation: "Mãe de Dulcelene (1951)",
      partnerIds: ["levino-augusto"],
      bio: "Citada como mãe de Dulcelene no óbito de 12/11/1951 em Sertãozinho de Baixo.",
      sources: [
        { label: "Ficha PV4C-TQ8", url: "https://www.familysearch.org/pt/tree/person/details/PV4C-TQ8" }
      ]
    },
    // Irmãos e meios-irmãos de Alexandrina (Gen 4 colaterais)
    {
      id: "joao-leocadio",
      fsId: "PV4H-6C4",
      name: "João (filho de Joaquim Leocádio)",
      generation: 4,
      branch: "leocadio",
      isSibling: true,
      siblingOf: "alexandrina",
      role: "Tio-bisavô (irmão de Alexandrina)",
      living: false,
      dates: "c. maio/1910 (bat. 16/06/1910) – séc. XX",
      places: "Capela de Sertãozinho, Água Preta–PE",
      occupation: "Irmão inteiro de Alexandrina",
      parentIds: ["joaquim-leocadio", "josefa-leocadio"],
      bio: "Batizado com 1 mês na Capela de Sertãozinho em 16/06/1910, tendo como padrinhos Zacharias de Freitas Araújo e Filomena Josefa do Espírito Santo.",
      sources: [
        { label: "Batismo (1910)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-6SG9-6BD?view=fullText&lang=pt" }
      ]
    },
    {
      id: "genuina",
      fsId: "PV4C-XV9",
      name: "Genuína",
      generation: 4,
      branch: "leocadio",
      isSibling: true,
      siblingOf: "alexandrina",
      role: "Tia-bisavó (irmã de Alexandrina)",
      living: true,
      dates: "28/03/1917 (bat. 11/05/1917)",
      places: "Capela de Sertãozinho, Água Preta–PE",
      occupation: "Irmã inteira de Alexandrina",
      parentIds: ["joaquim-leocadio", "josefa-leocadio"],
      bio: "Nascida em 28/03/1917 e batizada na Capela de Sertãozinho em 11/05/1917 (Termo 551).",
      sources: [
        { label: "Batismo (1917)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-DT47-K9L?view=fullText&lang=pt" }
      ]
    },
    {
      id: "adalgisa",
      fsId: "PV4H-1GP",
      name: "Adalgisa Josepha da Conceição",
      generation: 4,
      branch: "leocadio",
      isSibling: true,
      siblingOf: "alexandrina",
      role: "Tia-bisavó (irmã de Alexandrina)",
      living: true,
      dates: "10/02/1918 (casou 11/11/1939)",
      places: "Eng. Laranjeiras / Sertãozinho de Baixo, Maraial–PE",
      occupation: "Irmã inteira de Alexandrina",
      parentIds: ["joaquim-leocadio", "josefa-leocadio"],
      bio: "Casou em 11/11/1939 em Sertãozinho com Antonio Dionizio dos Santos — seu casamento comprovou que Joaquim Leocádio já havia falecido antes de nov/1939 e que Josefa Maria da Conceição ainda vivia nessa data.",
      sources: [
        { label: "Casamento (1939)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DYCS-S7C?view=fullText&lang=pt" }
      ]
    },
    {
      id: "francisca-felisbina",
      fsId: "PV4C-K9W",
      name: "Francisca Felisbina",
      generation: 4,
      branch: "leocadio",
      isSibling: true,
      siblingOf: "alexandrina",
      role: "Meia-tia-bisavó (1ª união de Joaquim)",
      living: false,
      dates: "c. 1896 – 28/08/1897",
      places: "Eng. Laranjeiras, Sertãozinho, Água Preta–PE",
      occupation: "Faleceu na infância com 1 ano",
      parentIds: ["joaquim-leocadio", "felismina"],
      bio: "Filha de Joaquim Leocádio da Silva e Felismina Maria da Conceição, falecida no Engenho Laranjeiras em agosto de 1897.",
      sources: [
        { label: "Óbito (1897)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-DY2W-DWS?view=fullText&lang=pt" }
      ]
    },
    {
      id: "rozenda",
      fsId: "PV4C-M5D",
      name: "Rozenda",
      generation: 4,
      branch: "leocadio",
      isSibling: true,
      siblingOf: "alexandrina",
      role: "Meia-tia-bisavó (1ª união de Joaquim)",
      living: false,
      dates: "c. out/1897 (bat. 25/01/1898)",
      places: "Capela de Sertãozinho, Água Preta–PE",
      occupation: "Meia-irmã paterna de Alexandrina",
      parentIds: ["joaquim-leocadio", "felismina"],
      bio: "Batizada na Capela de Sertãozinho aos 3 meses em janeiro de 1898.",
      sources: [
        { label: "Batismo (1898)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-6967-7JN?view=fullText&lang=pt" }
      ]
    },
    {
      id: "jose-leocadio",
      fsId: "PV4C-FQS",
      name: "José Leocádio da Silva",
      generation: 4,
      branch: "leocadio",
      isSibling: true,
      siblingOf: "alexandrina",
      role: "Meio-tio-bisavô (1ª união de Joaquim)",
      living: false,
      dates: "10/07/1902 – 21/06/1977",
      places: "Água Preta → Riacho do Mato → Palmares–PE",
      occupation: "Morou em Palmares até 1977",
      parentIds: ["joaquim-leocadio", "felismina"],
      bio: "Casou em 21/10/1934 na Capela de Riacho do Mato com Maria da Conceição e fez registro tardio em Maraial em 1945. Faleceu em Palmares em 21/06/1977, tendo o óbito declarado por José Augusto Ferreira (irmão de Manoel).",
      sources: [
        { label: "Casamento (1934)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-D1QP-F1?view=fullText&lang=pt" },
        { label: "Óbito em Palmares (1977)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-6LJ9-2DJ?view=fullText&lang=pt" }
      ]
    },
    {
      id: "quiteria",
      fsId: "PV4C-JYB",
      name: "Quitéria",
      generation: 4,
      branch: "leocadio",
      isSibling: true,
      siblingOf: "alexandrina",
      role: "Meia-tia-bisavó (1ª união de Joaquim)",
      living: false,
      dates: "c. set/1904 (bat. 01/01/1905)",
      places: "Capela de Sertãozinho, Água Preta–PE",
      occupation: "Meia-irmã paterna de Alexandrina",
      parentIds: ["joaquim-leocadio", "felismina"],
      bio: "Batizada aos 4 meses na Capela do Povoado Sertãozinho em 1º de janeiro de 1905.",
      sources: [
        { label: "Batismo (1905)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-6F99-39H?view=fullText&lang=pt" }
      ]
    },
    {
      id: "francisco-leocadio",
      fsId: "PV4H-NK2",
      name: "Francisco Leocádio",
      generation: 4,
      branch: "leocadio",
      isSibling: true,
      siblingOf: "alexandrina",
      role: "Meio-tio-bisavô (1ª união de Joaquim)",
      living: false,
      dates: "antes de 1905 (casou 28/02/1922)",
      places: "Capela de Sertãozinho, Água Preta–PE",
      occupation: "Meio-irmão paterno de Alexandrina",
      parentIds: ["joaquim-leocadio", "felismina"],
      bio: "Casou na Capela de Sertãozinho em 28/02/1922 com Rita Maria da Conceição (Termo 28).",
      sources: [
        { label: "Casamento (1922)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-6XD9-CGK?view=fullText&lang=pt" }
      ]
    },
    // 5ª Geração — Trisavós
    {
      id: "augusto-ferreira",
      fsId: "PV4Q-KSR",
      name: "Augusto Ferreira dos Santos",
      generation: 5,
      branch: "ferreira",
      role: "Trisavô materno",
      living: false,
      dates: "Final séc. XIX – antes de 1980",
      places: "Região de Sertãozinho / Água Preta, PE",
      occupation: "Também grafado Augusto Ferreira da Silva (1980)",
      partnerIds: ["francisca-espirito-santo"],
      bio: "Pai de Manoel Augusto Ferreira no casamento de 1934 ('dos Santos') e no óbito de 1980 ('da Silva'). A leitura integral do livro de casamentos de Água Preta (1901–1916) confirmou que não há matrimônio seu com Francisca. Na mesma Capela de Sertãozinho (19/02/1905), aparece o casamento de José Ferreira dos Santos, filho de Manoel Ferreira dos Santos e Calorinda Maria da Conceição — pista quente que une os sobrenomes 'Ferreira dos Santos' e 'Calorinda' na mesma geração/localidade, ainda sob verificação documental.",
      sources: [
        { label: "Ficha PV4Q-KSR", url: "https://www.familysearch.org/pt/tree/person/details/PV4Q-KSR" },
        { label: "Pista: Sertãozinho 1905 (Manoel + Calorinda)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-DWT7-YYK?view=fullText&lang=pt" }
      ]
    },
    {
      id: "francisca-espirito-santo",
      fsId: "PV4Q-91P",
      name: "Francisca Maria do Espírito Santo",
      generation: 5,
      branch: "ferreira",
      role: "Trisavó materna",
      living: false,
      dates: "c. 1877 – 18/06/1932",
      places: "Eng. Buenos Ayres, Sertãozinho (Água Preta/Maraial–PE)",
      occupation: "Doméstica; mãe de 7 filhos no Engenho Buenos Ayres",
      parentIds: ["jose-calorindo", "honoria-souza"],
      partnerIds: ["augusto-ferreira"],
      bio: "Também chamada Francisca Honória da Conceição (1934) e Francisca Maria da Conceição (1980). Faleceu solteira em 1932 deixando sete filhos e a mãe Honória de Souza viva no Engenho Buenos Ayres.",
      sources: [
        { label: "Óbito no Eng. Buenos Ayres (1932)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DYC9-XMH?view=fullText&keywords=Augusto+Ferreira%2CFrancisca&lang=pt" }
      ]
    },
    {
      id: "joaquim-leocadio",
      fsId: "PV43-JGN",
      name: "Joaquim Leocádio da Silva",
      generation: 5,
      branch: "leocadio",
      role: "Trisavô materno",
      living: false,
      dates: "c. década de 1870 – antes de 11/11/1939",
      places: "Eng. Laranjeiras / Sertãozinho de Baixo, Água Preta–PE",
      occupation: "Morador de engenho na região de Sertãozinho",
      partnerIds: ["josefa-leocadio", "felismina"],
      bio: "Documentado entre 1897 e 1939 na Capela de Sertãozinho e no Engenho Laranjeiras. Teve 5 filhos com Felismina Maria da Conceição e 4 com Josefa Maria da Conceição (entre eles Alexandrina). No Recenseamento Federal de 1920 em Água Preta figura também o homônimo/possível parente '#70 Leocadio Gonçalves da Silva'.",
      sources: [
        { label: "Batismo da filha Genuína (1917)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-DT47-K9L?view=fullText&lang=pt" }
      ]
    },
    {
      id: "josefa-leocadio",
      fsId: "PV43-144",
      name: "Josefa Maria da Conceição (Leocádio)",
      generation: 5,
      branch: "leocadio",
      role: "Trisavó materna",
      living: false,
      dates: "Final séc. XIX – entre 1939 e 1986",
      places: "Sertãozinho de Baixo, Água Preta / Maraial–PE",
      occupation: "Mãe de João, Alexandrina, Genuína e Adalgisa",
      partnerIds: ["joaquim-leocadio"],
      bio: "Ainda vivia em Sertãozinho em novembro de 1939 (no casamento de Adalgisa) e já era falecida em março de 1986 (no óbito de Alexandrina).",
      sources: [
        { label: "Batismo do filho João (1910)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-6SG9-6BD?view=fullText&lang=pt" }
      ]
    },
    {
      id: "felismina",
      fsId: "PV4H-PL9",
      name: "Felismina Maria da Conceição",
      generation: 5,
      branch: "leocadio",
      isSibling: true,
      siblingOf: "josefa-leocadio",
      role: "1ª união de Joaquim Leocádio",
      living: false,
      dates: "Final séc. XIX – séc. XX",
      places: "Eng. Laranjeiras / Sertãozinho, Água Preta–PE",
      occupation: "Mãe dos 5 meios-irmãos paternos de Alexandrina",
      partnerIds: ["joaquim-leocadio"],
      bio: "União anterior de Joaquim Leocádio da Silva entre 1896 e 1905, documentada nos assentos dos cinco filhos.",
      sources: [
        { label: "Ficha PV4H-PL9", url: "https://www.familysearch.org/pt/tree/person/details/PV4H-PL9" }
      ]
    },
    {
      id: "maria-josefa",
      fsId: "PV4W-GV4",
      name: "Maria Josefa da Conceição",
      generation: 5,
      branch: "muniz",
      role: "Trisavó materna",
      living: false,
      dates: "Final séc. XIX – antes de 20/11/1972",
      places: "Maraial, PE",
      occupation: "Mãe solo de João Caetano Muniz",
      parentIds: ["pedro-flor", "maria-francisca-conc"],
      bio: "Registrou o filho João Caetano Muniz apenas com o seu nome materno no Engenho Batateira em 1907 (cujo registro tardio de 1972 trouxe os nomes de seus pais). Possíveis outros filhos em Catende: Amélia Maria Muniz (1912) e Francisco Caetano Muniz (1918).",
      sources: [
        { label: "Registro do filho João Caetano (1972)", url: "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSN9-R97S-J?view=fullText&keywords=Jo%C3%A3o+Caetano+Muniz&lang=pt" }
      ]
    },
    // 6ª Geração — Tetravós
    {
      id: "jose-calorindo",
      fsId: "PV4Q-B1Z",
      name: "José Calorindo",
      generation: 6,
      branch: "ferreira",
      role: "Tetravô materno",
      living: false,
      dates: "2ª metade do séc. XIX · fal. antes de 18/06/1932",
      places: "Região de Sertãozinho / Água Preta, PE",
      occupation: "Antepassado mais antigo da linha Ferreira/Calorindo",
      partnerIds: ["honoria-souza"],
      bio: "Seu sobrenome manuscrito foi confundido pelo OCR como 'Calerendo', mas a ampliação da imagem original de 1932 confirmou claramente 'José Calorindo'. O raro nome 'Calorindo/Calorinda' também aparece em Água Preta/Batateira em 1905–1907 com Calorinda Maria da Conceição (mãe de José Ferreira dos Santos e madrinha no Engenho Batateira em 03/10/1907). Não figura como proprietário rural no Recenseamento de 1920.",
      sources: [
        { label: "Óbito da filha Francisca (1932)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DYC9-XMH?view=fullText&keywords=Augusto+Ferreira%2CFrancisca&lang=pt" }
      ]
    },
    {
      id: "honoria-souza",
      fsId: "PV47-7NR",
      name: "Honória de Souza",
      generation: 6,
      branch: "ferreira",
      role: "Tetravó materna",
      living: false,
      dates: "c. 1850–1860 – após 18/06/1932",
      places: "Eng. Buenos Ayres, Sertãozinho (Água Preta/Maraial–PE)",
      occupation: "Moradora do Engenho Buenos Ayres",
      partnerIds: ["jose-calorindo"],
      bio: "Estava viva e residindo no Engenho Buenos Ayres em junho de 1932, quando sua filha Francisca faleceu deixando sete netos.",
      sources: [
        { label: "Óbito da filha Francisca (1932)", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DYC9-XMH?view=fullText&keywords=Augusto+Ferreira%2CFrancisca&lang=pt" }
      ]
    },
    {
      id: "pedro-flor",
      fsId: "PV4W-4WZ",
      name: "Pedro Flôr da Silva",
      generation: 6,
      branch: "muniz",
      role: "Tetravô materno",
      living: false,
      dates: "Século XIX – antes de 20/11/1972 (pista <06/1945)",
      places: "Eng. Batateira / Maraial / Belém de Maria, PE (pista PB)",
      occupation: "Antepassado mais antigo da linha Muniz",
      partnerIds: ["maria-francisca-conc"],
      bio: "Citado como avô materno no registro de 1972 de João Caetano Muniz. No Recenseamento de 1920 da Paraíba (332 páginas), não constam proprietários rurais 'Flor da Silva'. Nos Apontamentos para a História Territorial da Parahyba (1909, Vol. 2, linha 8201), aparece 'José Flor' como proprietário da propriedade rural Gitirana em Mamanguape (mesma cidade onde Pedro Flôr da Silva e Maria Francisca foram padrinhos em 1893), além de um homônimo em Areia–PB (1898), filho de José Flor de Lyra e Maria Francisca da Conceição.",
      sources: [
        { label: "Registro de João Caetano (1972)", url: "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSN9-R97S-J?view=fullText&keywords=Jo%C3%A3o+Caetano+Muniz&lang=pt" }
      ]
    },
    {
      id: "maria-francisca-conc",
      fsId: "PV4W-LX5",
      name: "Maria Francisca da Conceição",
      generation: 6,
      branch: "muniz",
      role: "Tetravó materna",
      living: false,
      dates: "Século XIX – antes de 20/11/1972",
      places: "Eng. Batateira / Maraial, PE (pista Mamanguape–PB 1893)",
      occupation: "Avó materna de João Caetano Muniz",
      partnerIds: ["pedro-flor"],
      bio: "Identificada junto com Pedro Flôr da Silva no Termo nº 16.563 de Maraial (1972). Em Mamanguape–PB (01/12/1893), a mesma dupla de nomes aparece como padrinhos de batismo.",
      sources: [
        { label: "Registro de João Caetano (1972)", url: "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSN9-R97S-J?view=fullText&keywords=Jo%C3%A3o+Caetano+Muniz&lang=pt" }
      ]
    }
  ],

  stories: [
    {
      icon: "🏷️",
      featured: true,
      title: "Por que 'Muniz Ferreira' só se junta perto da sua geração?",
      text: "A união de 'Muniz Ferreira' nasce na 2ª geração, com Maria do Socorro Muniz Ferreira: 'Ferreira' vem do pai Cícero Augusto Ferreira ← Manoel Augusto Ferreira ← Augusto Ferreira dos Santos; e 'Muniz' vem da mãe Maria do Carmo Muniz ← João Caetano Muniz. Antes do século XX, era comum as mulheres usarem apenas nomes devocionais ('Maria da Conceição', 'Maria do Espírito Santo') sem transmitir o sobrenome paterno, e alcunhas antigas como 'José Calorindo' não seguiam para os netos. O grande enigma recém-descoberto está no ramo Muniz: João Caetano Muniz nasceu em 1907 com mãe 'Maria Josefa da Conceição' e avós 'Pedro Flôr da Silva' — nenhum assinava Muniz! Mas achamos em Maraial o óbito de Antonio Caetano Muniz (1916–1976, declarado por João Caetano), também filho natural sem pai declarado usando 'Caetano Muniz', além de possíveis irmãos em Catende (Amélia Maria Muniz, 1912; Francisco Caetano Muniz, 1918) e o núcleo antigo 'Caetano Muniz de Souza' em Sertãozinho (1905) e Belém de Maria (1913)."
    },
    {
      icon: "🌾",
      title: "O que significava ser 'jornaleiro' no Engenho Buenos Ayres",
      text: "No casamento de 1934, Manoel Augusto Ferreira aparece como 'jornaleiro' — trabalhador rural pago por 'jornada' (diária). O Recenseamento Federal de 1920 mostra que o Engenho Buenos Ayres, em Água Preta, pertencia a Manoel Marques (#169), confirmando que seus antepassados viviam e criavam filhos como moradores e diaristas nessas terras açucareiras."
    },
    {
      icon: "⛪",
      title: "Capela de Sertãozinho: a pista que une Ferreira e Calorinda",
      text: "Nos livros da Capela de Sertãozinho (Água Preta) de 19/02/1905 e 03/10/1907 (Batateira), encontramos Manoel Ferreira dos Santos casado com Calorinda Maria da Conceição — além de Caetano Muniz de Souza na mesma folha. Embora ainda falte o elo documental exato, a presença simultânea dos sobrenomes 'Ferreira dos Santos', 'Calorinda' e 'Caetano Muniz' no mesmo povoado explica a proximidade das famílias."
    },
    {
      icon: "✍️",
      title: "Do 'assinar a rogo' ao próprio punho",
      text: "Nos registros de 1932, 1934, 1944 e 1972, Manoel, Alexandrina e João Caetano assinaram 'a rogo' por terceiros. Já em 1977 e 1986, em Palmares, José Augusto Ferreira e Cícero Augusto Ferreira assinam de próprio punho."
    },
    {
      icon: "🤝",
      title: "Laços mantidos na cidade (1976–1980)",
      text: "Os laços seguiram fortes na vida adulta: em 1976, João Caetano Muniz declarou o óbito de Antonio Caetano Muniz em Maraial; em 1977, José Augusto Ferreira (irmão de Manoel) declarou em Palmares o óbito do cunhado José Leocádio da Silva, e em 1980 declarou o de Manoel."
    },
    {
      icon: "🗺️",
      title: "Água Preta, Maraial, Catende e a pista da Paraíba",
      text: "Sertãozinho de Baixo pertencia a Água Preta até 1938, quando passou para Maraial (Decreto-Lei nº 235). No ramo Muniz, os registros conectam Batateira/Catende a uma possível origem ou passagem anterior de Pedro Flôr da Silva pela Paraíba (Mamanguape 1893 e Brejo Paraibano)."
    }
  ],

  places: [
    {
      id: "sertaozinho",
      name: "Sertãozinho de Baixo (Maraial–PE)",
      lat: -8.892,
      lng: -35.742,
      precision: "Povoado / Distrito (coordenada exata)",
      peopleIds: ["manoel-augusto", "alexandrina", "joaquim-leocadio", "josefa-leocadio", "joao-caetano", "dulcelene", "irene-muniz"],
      summary: "Coração das duas linhagens: batismos na Capela de Sertãozinho (1898–1917), casamento de 1905, casamento de Manoel e Alexandrina (1934), óbito de João Caetano (1983) e óbitos de Maria (1944), Regina (1951), Dulcelene (1951) e Irene Muniz (1992)."
    },
    {
      id: "maraial",
      name: "Maraial (Sede)",
      lat: -8.7842,
      lng: -35.8108,
      precision: "Sede municipal (coordenada exata)",
      peopleIds: ["socorro", "joao-caetano", "josefa-irma", "maria-carmo"],
      summary: "Sede do município onde nasceram Maria do Socorro Muniz Ferreira (1962) e Josefa Maria Ferreira (1935), e onde João Caetano Muniz fez seu registro tardio em 1972."
    },
    {
      id: "agua-preta",
      name: "Água Preta (Sede e Riacho do Mato)",
      lat: -8.698,
      lng: -35.5238,
      precision: "Sede municipal (coordenada exata)",
      peopleIds: ["joaquim-leocadio", "josefa-leocadio", "francisca-espirito-santo", "jose-calorindo", "jose-leocadio"],
      summary: "Paróquia de origem antes de 1938. Guarda os batismos dos irmãos de Alexandrina e o casamento de José Leocádio na Capela de Riacho do Mato (1934)."
    },
    {
      id: "palmares",
      name: "Palmares (Sede)",
      lat: -8.6833,
      lng: -35.5917,
      precision: "Sede municipal (coordenada exata)",
      peopleIds: ["cicero", "manoel-augusto", "alexandrina", "josefa-irma", "jose-leocadio", "jose-augusto", "socorro"],
      summary: "Destino urbano da família na segunda metade do séc. XX: óbitos de José Leocádio (1977), Manoel (1980), Alexandrina (1986), Josefa Maria Ferreira (2013) e Cícero (2017), além do nascimento de Maria do Socorro (2º Dist.)."
    },
    {
      id: "engenho-laranjeiras",
      name: "Área do Engenho Laranjeiras (Sertãozinho / Água Preta)",
      lat: -8.855,
      lng: -35.71,
      precision: "Área rural histórica aproximada",
      peopleIds: ["joaquim-leocadio", "francisca-felisbina", "adalgisa", "manoel-augusto", "maria-irma", "regina-irma"],
      summary: "Antigo engenho onde viveram Joaquim Leocádio (1897–1918) e, mais tarde, Manoel Augusto Ferreira com sua família (1944–1951)."
    },
    {
      id: "engenho-buenos-ayres",
      name: "Área do Engenho Buenos Ayres / Sítio Mumbuca",
      lat: -8.908,
      lng: -35.762,
      precision: "Área rural aproximada (distrito de Sertãozinho)",
      peopleIds: ["honoria-souza", "francisca-espirito-santo", "manoel-augusto", "alexandrina", "levino-augusto"],
      summary: "No Engenho Buenos Ayres vivia Honória de Souza e faleceu Francisca (1932) com sete filhos. No Sítio Mumbuca viviam Manoel e Alexandrina ao casar em 1934."
    },
    {
      id: "engenho-batateira",
      name: "Região de Batateira e Catende (Maraial / Belém de Maria)",
      lat: -8.688,
      lng: -35.765,
      precision: "Região rural aproximada (Maraial / Belém de Maria)",
      peopleIds: ["joao-caetano", "maria-josefa", "pedro-flor", "maria-francisca-conc"],
      summary: "No Engenho Batateira nasceu João Caetano Muniz (1907), filho de Maria Josefa da Conceição e neto de Pedro Flôr da Silva e Maria Francisca da Conceição. Na vizinha Catende aparecem possíveis irmãos (1912 e 1918)."
    },
    {
      id: "paraiba-pista",
      name: "Pista na Paraíba (Mamanguape / Areia — em pesquisa)",
      lat: -6.838,
      lng: -35.126,
      precision: "Pista em investigação (Brejo / Litoral Norte PB)",
      peopleIds: ["pedro-flor", "maria-francisca-conc"],
      summary: "Amaro Flôr da Silva (filho de Pedro Flôr da Silva, nasc. 1910) declarou-se natural da Paraíba. Em Mamanguape (1893) aparecem os padrinhos Pedro Flôr da Silva e Maria Francisca, e em Areia (1898) um homônimo/parente."
    }
  ],

  timeline: [
    { year: "c. 1850–1877", title: "Raízes do século XIX", text: "Vivem José Calorindo e Honória de Souza (pais de Francisca, nasc. c.1877) e Pedro Flôr da Silva e Maria Francisca da Conceição (pista em Mamanguape–PB em 1893)." },
    { year: "1897–1922", title: "Os dois núcleos de Joaquim Leocádio", text: "Com Felismina Maria da Conceição nascem Francisca Felisbina, Rozenda, José Leocádio, Quitéria e Francisco. Depois, com Josefa Maria da Conceição, nascem João (1910), Alexandrina (~1910–1912), Genuína (1917) e Adalgisa (1918)." },
    { year: "1902–1913", title: "Primeiras pistas de 'Caetano Muniz' e 'Calorinda'", text: "Palmares registra Jozé Caetano Muniz (1902); na Capela de Sertãozinho (1905) casam-se José Ferreira dos Santos (filho de Manoel e Calorinda M. da Conceição) e Pedro Muniz (filho de Caetano Muniz de Souza); em Batateira (1907), Calorinda aparece como madrinha." },
    { year: "1903–1922", title: "Os sete filhos no Engenho Buenos Ayres", text: "Francisca Maria do Espírito Santo cria Maria Francisca (bat. 1903), Manoel (~1904), José (~1908), Joana (~1912), João (~1914), Antonio (~1917) e Levino (~1922)." },
    { year: "25/08/1907", title: "Nascimento de João Caetano Muniz", text: "Nasce no Engenho Batateira (Maraial–PE), filho de Maria Josefa da Conceição; em Catende surgem possíveis irmãos Amélia (1912) e Francisco (1918)." },
    { year: "1920", title: "Recenseamento Federal em Água Preta e Paraíba", text: "O Censo de 1920 registra o Engenho Buenos Ayres sob Manoel Marques (#169) e o proprietário '#70 Leocadio Gonçalves da Silva' em Água Preta, sem nenhum proprietário 'Calorindo' ou 'Flor da Silva'." },
    { year: "18/06/1932", title: "Óbito de Francisca Maria do Espírito Santo", text: "Falece solteira aos 55 anos no Engenho Buenos Ayres, deixando Honória de Souza viva e os 7 filhos." },
    { year: "02/04/1934", title: "Casamento de Manoel e Alexandrina", text: "Casam-se em Sertãozinho de Baixo (3º Distrito de Água Preta), moradores no Sítio Mumbuca." },
    { year: "1935–1951", title: "Filhos em Sertãozinho, Laranjeiras e Maraial", text: "Nascem Josefa Maria Ferreira (1935), Maria (~1939–1944), Irene Muniz (1944–1992, filha de João Caetano), Regina (~1945–1951) e Cícero Augusto Ferreira; em 1951 falece a prima Dulcelene." },
    { year: "1962", title: "Nascimento em Maraial, registro em Palmares", text: "Nasce Maria do Socorro Muniz Ferreira (onde os sobrenomes Muniz e Ferreira se unem), com registro no 2º Distrito de Palmares." },
    { year: "1972–1992", title: "Registros tardios e óbitos em Maraial e Palmares", text: "João Caetano faz registro tardio (1972), declara Antonio Caetano Muniz (1976) e falece (1983); Irene Muniz falece em Sertãozinho (1992). Em Palmares falecem José Leocádio (1977), Manoel (1980) e Alexandrina (1986)." },
    { year: "2013–2017", title: "Últimos registros em Palmares", text: "Falecem em Palmares Josefa Maria Ferreira (2013) e Cícero Augusto Ferreira (09/03/2017)." }
  ],

  researchMethodology: [
    {
      title: "Onde foi pesquisado",
      items: [
        "FamilySearch — Registro Civil e Igreja Católica de Pernambuco (1762–2023) e Paraíba (1731–2021), incluindo Água Preta, Maraial/Sertãozinho, Palmares, Catende, Belém de Maria, Mamanguape e Areia.",
        "Fontes externas abertas — Arquivo Público Estadual Jordão Emerenciano (APEJE: Câmaras Municipais 1847–1915, Intendências 1890–1897, Prefeituras 1892–1934 e Petições para Água Preta/Palmares/Barreiros), Recenseamento Federal de 1920 (Internet Archive: PE 444p e PB 332p), Almanaques/Apontamentos da Paraíba (1899–1930), Biblioteca Britânica (EAP627/EAP853 PB) e Divisão Territorial do IBGE (explicando desmembramentos entre Barreiros, Água Preta, Palmares e Maraial).",
        "Documentos familiares guardados em casa (RGs e certidão de nascimento)."
      ]
    },
    {
      title: "Com que ferramentas",
      items: [
        "Metodologia aberta do projeto jotage0410/genealogia-brasil (regras de prova, leitura paleográfica, toponímia e diário de buscas).",
        "Pesquisa guiada no Antigravity com leitura visual imagem a imagem no FamilySearch (corrigindo OCR e descartando homônimos).",
        "Site mobile-first em estilo Liquid Glass com HTML5, CSS3, JavaScript e Leaflet + OpenStreetMap."
      ]
    },
    {
      title: "Cuidados, correções e pistas em aberto",
      items: [
        "Leitura direta na imagem corrigiu erros de OCR: 'José Calerendo' → 'José Calorindo', 'João Caciano Muniz' → 'João Caetano Muniz' e 'João Caetano Munez' (Palmares 1902) → 'Jozé Caetano Muniz'.",
        "Por prudência, irmãos nascidos após 1911 sem óbito localizado permanecem marcados como vivos na árvore online.",
        "Pistas em aberto: batismos pré-1905 de Augusto Ferreira dos Santos e José Calorindo, vínculo direto de Amaro Flôr da Silva (PB, 1910), e livros de nascimentos de Maraial (1943–1947, bloqueio temporário no visualizador)."
      ]
    }
  ],

  primarySources: [
    { year: "1893 (pista)", doc: "Batismo em Mamanguape (padrinhos Pedro Flôr e Maria Francisca)", people: "Pedro Flôr da Silva e Maria Francisca", place: "Mamanguape–PB", ref: "DGS 004815871, img. 21", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9P96-JB3?view=fullText&lang=pt" },
    { year: "1897–1905", doc: "Óbito de Francisca Felisbina e batismos de Rozenda e Quitéria", people: "Joaquim Leocádio da Silva e Felismina Maria da Conceição", place: "Eng. Laranjeiras / Sertãozinho", ref: "DGS 004144853 / 004453252 / 004453143", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-6967-7JN?view=fullText&lang=pt" },
    { year: "1902 (pista)", doc: "Batismo em Palmares (correção OCR 'Jozé Caetano Muniz')", people: "Jozé Caetano Muniz e Josepha M. da Conceição (pais de Manoel)", place: "Matriz de Palmares–PE", ref: "DGS 004452974, img. 27, Termo 455", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-6MC7-C6R?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3A6XMT-51V5&action=view&lang=pt" },
    { year: "1903", doc: "Batismo de Maria Francisca Ferreira (irmã de Manoel)", people: "Francisca Maria do Espírito Santo (mãe)", place: "Capela de Sertãozinho (Água Preta)", ref: "DGS 004453275, img. 44", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-D1ZQ-D7N?view=fullText&keywords=Augusto%2CFrancisca&lang=pt" },
    { year: "1905 (pista)", doc: "Casamentos na Capela de Sertãozinho", people: "José Ferreira dos Santos (filho de Manoel + Calorinda) e Pedro Muniz (filho de Caetano Muniz)", place: "Capela de Sertãozinho (Água Preta)", ref: "DGS 004453408, img. 63", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-DWT7-YYK?view=fullText&lang=pt" },
    { year: "1907 (pista)", doc: "Batismos no Oratório do Engenho Batateira", people: "Calorinda Maria da Conceição (madrinha); ausência de João Caetano", place: "Engenho Batateira (Água Preta–PE)", ref: "DGS 004453282, img. 27", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DBB7-GLK?view=fullText&lang=pt" },
    { year: "1909 (pista PB)", doc: "Apontamentos para a História Territorial da Parahyba (Vol. 2)", people: "José Flor (proprietário de Gitirana em Mamanguape) e João Muniz (Gurinhém)", place: "Mamanguape e Gurinhém–PB", ref: "Internet Archive, linha 8201", url: "https://archive.org/details/tavares-joao-de-lyra-1909-apontamentos-para-a-historia-territorial-da-parahyba-vol-2" },
    { year: "1910–1917", doc: "Batismos de João e Genuína", people: "Joaquim Leocádio da Silva e Josefa Maria da Conceição", place: "Capela de Sertãozinho (Água Preta)", ref: "DGS 004453290 / 004453300", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-DT47-K9L?view=fullText&lang=pt" },
    { year: "1920", doc: "Recenseamento do Brasil (proprietários rurais PE e PB)", people: "Engenho Buenos Ayres (#169 Manoel Marques) e #70 Leocadio Gonçalves da Silva", place: "Água Preta–PE e Paraíba", ref: "Internet Archive (PE 444p / PB 332p)", url: "https://archive.org/details/recenseamento1920pe" },
    { year: "1814–1976", doc: "Catálogos do Arquivo Público Estadual (APEJE) e Fichas IBGE", people: "Códices CM / IM / Pm e Petições (Água Preta, Barreiros, Palmares e Maraial)", place: "Recife–PE (acervo público estadual)", ref: "APEJE + DTB/IBGE", url: "https://www.acervo.arquivopublico.pe.gov.br/index.php/acervo-iconografico" },
    { year: "1922 / 1939", doc: "Casamentos de Francisco Leocádio e Adalgisa Josepha", people: "Filhos de Joaquim Leocádio com Felismina e Josefa", place: "Sertãozinho de Baixo", ref: "DGS 004453410 img. 63 / 004145628 img. 122", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DYCS-S7C?view=fullText&lang=pt" },
    { year: "1932", doc: "Óbito de Francisca Maria do Espírito Santo", people: "Francisca, Manoel (decl.), José Calorindo, Honória e 7 filhos", place: "Eng. Buenos Ayres, Sertãozinho", ref: "DGS 004145628, img. 40, Termo 73", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DYC9-XMH?view=fullText&keywords=Augusto+Ferreira%2CFrancisca&lang=pt" },
    { year: "1934", doc: "Casamento de Manoel e Alexandrina", people: "Manoel Augusto Ferreira, Alexandrina e os 4 pais", place: "Sertãozinho de Baixo (Água Preta)", ref: "DGS 004145628, imgs. 56–57, Termo 167", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-DYC9-HJL?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AX9TT-MBHK&action=view&cc=2016195&lang=pt" },
    { year: "1944 / 1951", doc: "Óbitos infantis de Maria, Regina e Dulcelene", people: "Filhas de Manoel e de Levino Augusto Ferreira", place: "Eng. Laranjeiras e Sítio São Pedro", ref: "DGS 004145628, imgs. 7, 222 e Termo 1101", url: "https://www.familysearch.org/ark:/61903/1:1:65PG-5Q9J?lang=pt" },
    { year: "1972", doc: "Registro Tardio de Nascimento de João Caetano Muniz", people: "João Caetano, Maria Josefa, Pedro Flôr e Maria Francisca", place: "Eng. Batateira / Maraial–PE", ref: "DGS 103192263, img. 277, Termo 16.563", url: "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSN9-R97S-J?view=fullText&keywords=Jo%C3%A3o+Caetano+Muniz&lang=pt" },
    { year: "1976", doc: "Óbito de Antonio Caetano Muniz", people: "Antonio Caetano Muniz (filho natural) e João Caetano Muniz (decl.)", place: "Sítio Novo, Maraial–PE", ref: "DGS 004145629, img. 148, Termo 74", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-6X1F-TW?view=fullText&lang=pt" },
    { year: "1977", doc: "Óbito de José Leocádio da Silva", people: "José Leocádio, Felismina e José Augusto Ferreira (decl.)", place: "Palmares–PE", ref: "DGS 004145655, img. 1311, Termo 1482", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-6LJ9-2DJ?view=fullText&lang=pt" },
    { year: "1980", doc: "Óbito de Manoel Augusto Ferreira", people: "Manoel, José Augusto Ferreira (decl.) e pais", place: "Palmares–PE", ref: "DGS 004145655, img. 2275, Termo 4607", url: "https://www.familysearch.org/ark:/61903/3:1:S3HT-6LJ9-66W?view=fullText&keywords=Manoel+Augusto+Ferreira&lang=pt" },
    { year: "1983", doc: "Óbito de João Caetano Muniz", people: "João Caetano Muniz e Maria Josefa da Conceição", place: "Sítio Elisbão, Sertãozinho (Maraial)", ref: "DGS 103193984, img. 390, Termo 426/526", url: "https://www.familysearch.org/ark:/61903/1:1:65V8-Y9CC?lang=pt" },
    { year: "1986", doc: "Óbito de Alexandrina Maria Ferreira", people: "Alexandrina, Cícero Augusto Ferreira (decl.) e pais", place: "Palmares–PE", ref: "DGS 004145656, img. 176, Termo 10140", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-D17Q-S5Y?view=fullText&keywords=C%C3%ADcero+Augusto+Ferreira&lang=pt" },
    { year: "1992", doc: "Óbito de Irene Muniz", people: "Irene Muniz, João Caetano Muniz, Josefa da Conceição e Manoel Caetano Muniz (decl.)", place: "Sertãozinho de Cima (Maraial–PE)", ref: "DGS 004145629, img. 322, Termo 661", url: "https://www.familysearch.org/ark:/61903/3:1:S3HY-6XBW-BV4?view=fullText&lang=pt" },
    { year: "2013", doc: "Óbito de Josefa Maria Ferreira", people: "Josefa Maria Ferreira, Manoel e Alexandrina", place: "Palmares–PE", ref: "Termo 29251, fl. 152", url: "https://www.familysearch.org/ark:/61903/1:1:65YD-HMVB?lang=pt" }
  ]
};
