
/* ============================================
   CLICKBOOK — BASE DE DADOS
   Literatura, cultura e memória brasileira
   Arquivo: js/dados.js
   ============================================ */

window.CLICKBOOK_DADOS = {

    /* ============================================
       OBRAS
       ============================================ */

    obras: [
        {
            id: 1,
            titulo: "Ideias para adiar o fim do mundo",
            autor: "Ailton Krenak",
            ano: 2019,
            categoria: "Literatura indígena",
            descricao: "Adaptação de palestras e entrevistas realizadas entre 2017 e 2019, na qual Ailton Krenak apresenta reflexões sobre a relação entre humanidade e natureza, questionando os modelos de vida que ameaçam o equilíbrio do planeta.",
            temas: ["Povos indígenas", "Natureza", "Sociedade", "Meio ambiente"],
            capa: "../imgs/ideias para adiar o fim do mundo.jpg",
            destaque: true
        },
        {
            id: 2,
            titulo: "A queda do céu",
            autor: "Davi Kopenawa e Bruce Albert",
            ano: 2015,
            categoria: "Literatura indígena",
            descricao: "Reúne a autobiografia de Davi Kopenawa, a cosmologia Yanomami e uma crítica à destruição da Amazônia. A obra apresenta os conhecimentos, as tradições e a luta do povo Yanomami pela preservação de seu território.",
            temas: ["Yanomami", "Memória", "Meio ambiente", "Cosmologia"],
            capa: "../imgs/A queda do céu.jpg",
            destaque: true
        },
        {
            id: 3,
            titulo: "Antes o Mundo Não Existia",
            autor: "Umúsin Panlõn Kumu e Tolamãn Kenhíri",
            ano: 1980,
            categoria: "Mitologia indígena",
            descricao: "Obra clássica da literatura e da antropologia indígena brasileira, apresenta narrativas sobre a criação do mundo, os conhecimentos ancestrais e a visão de mundo do povo Desana, da região do Alto Rio Negro, no Amazonas.",
            temas: ["Povo Desana", "Cosmologia", "Tradição oral", "Ancestralidade"],
            capa: "../imgs/Antes o mundo não existia.jpg",
            destaque: true
        },
        {
            id: 4,
            titulo: "Úrsula",
            autor: "Maria Firmina dos Reis",
            ano: 1859,
            categoria: "Romance brasileiro",
            descricao: "Romance do período romântico que combina uma história de amor trágica com uma crítica pioneira à escravidão e à opressão feminina. É considerado um marco da literatura afro-brasileira.",
            temas: ["Escravidão", "Sociedade", "Literatura afro-brasileira", "Opressão feminina"],
            capa: "../imgs/Úrsula.jpg",
            destaque: true
        },
        {
            id: 5,
            titulo: "O Cortiço",
            autor: "Aluísio Azevedo",
            ano: 1890,
            categoria: "Naturalismo",
            descricao: "Ambientado no Rio de Janeiro do final do século XIX, retrata a vida em uma habitação coletiva popular. A narrativa explora como o ambiente, as condições sociais e os interesses econômicos influenciam o comportamento humano.",
            temas: ["Desigualdade", "Sociedade", "Naturalismo", "Exploração social"],
            capa: "../imgs/O cortiço.jpg",
            destaque: true
        },
        {
            id: 6,
            titulo: "Vidas Secas",
            autor: "Graciliano Ramos",
            ano: 1938,
            categoria: "Romance brasileiro",
            descricao: "Retrata a dura rotina de uma família de retirantes nordestinos que enfrenta a seca, a miséria e a opressão social em busca de melhores condições de vida.",
            temas: ["Sertão", "Desigualdade", "Migração", "Seca"],
            capa: "../imgs/vidas-secas.jpg",
            destaque: true
        },
        {
            id: 7,
            titulo: "Os Sertões",
            autor: "Euclides da Cunha",
            ano: 1902,
            categoria: "Literatura e história",
            descricao: "Retrata a vida dos sertanejos e a Guerra de Canudos, mostrando a pobreza, a marginalização e o abandono enfrentados por essa comunidade no interior da Bahia.",
            temas: ["História do Brasil", "Canudos", "Sertão", "Desigualdade"],
            capa: "../imgs/Os Sertões.jpg",
            destaque: false
        },
        {
            id: 8,
            titulo: "Triste Fim de Policarpo Quaresma",
            autor: "Lima Barreto",
            ano: 1915,
            categoria: "Pré-modernismo",
            descricao: "Acompanha o nacionalista Policarpo Quaresma em suas tentativas idealistas de transformar o Brasil. Por meio de sua trajetória, Lima Barreto constrói uma sátira da Primeira República e critica a burocracia, o abandono social e as desigualdades.",
            temas: ["Identidade nacional", "Política", "Sociedade", "Nacionalismo"],
            capa: "../imgs/triste fim de policarpo quaresma.jpg",
            destaque: false
        },
        {
            id: 9,
            titulo: "Clara dos Anjos",
            autor: "Lima Barreto",
            ano: 1948,
            categoria: "Pré-modernismo",
            descricao: "Conta a história de uma jovem negra e pobre que enfrenta o racismo, o preconceito e as desigualdades sociais presentes na sociedade brasileira.",
            temas: ["Racismo", "Desigualdade", "Sociedade", "Preconceito"],
            capa: "../imgs/clara dos anjos.jpg",
            destaque: false
        },
        {
            id: 10,
            titulo: "O Mulato",
            autor: "Aluísio Azevedo",
            ano: 1881,
            categoria: "Naturalismo",
            descricao: "Romance que aborda o preconceito racial na sociedade brasileira do século XIX. Por meio das relações inter-raciais, a narrativa expõe as contradições e hipocrisias sociais da época.",
            temas: ["Racismo", "Preconceito", "Sociedade", "Naturalismo"],
            capa: "../imgs/o mulato.jpg",
            destaque: false
        },
        {
            id: 11,
            titulo: "Manual Prático do Ódio",
            autor: "Ferréz",
            ano: 2003,
            categoria: "Literatura marginal",
            descricao: "Retrata o ódio como reflexo de uma sociedade desigual e competitiva. Com linguagem direta e intensa, a obra expõe as dores, os conflitos e as complexidades da vida nas periferias.",
            temas: ["Periferia", "Desigualdade", "Literatura marginal", "Violência social"],
            capa: "../imgs/manual pratico do odio.png",
            destaque: true
        },
        {
            id: 12,
            titulo: "Capão Pecado",
            autor: "Ferréz",
            ano: 2000,
            categoria: "Literatura marginal",
            descricao: "Acompanha Rael, um jovem trabalhador que vive no Capão Redondo, na Zona Sul de São Paulo. A narrativa aborda o cotidiano, a sobrevivência e uma paixão proibida que desencadeia uma tragédia.",
            temas: ["Periferia", "Identidade", "Desigualdade", "Juventude"],
            capa: "../imgs/capão pecado.webp",
            destaque: false
        },
        {
            id: 13,
            titulo: "O Selvagem",
            autor: "José Vieira Couto de Magalhães",
            ano: 1876,
            categoria: "Cultura brasileira",
            descricao: "Obra de caráter etnográfico, linguístico e histórico que reúne estudos sobre línguas, mitologias, costumes e sociedades indígenas brasileiras, constituindo um documento sobre o pensamento científico do Brasil imperial.",
            temas: ["Povos indígenas", "Línguas", "História", "Mitologia"],
            capa: "../imgs/O selvagem.jpg",
            destaque: false
        },
        {
            id: 14,
            titulo: "Cantos populares do Brasil",
            autor: "Sílvio Romero",
            ano: 1883,
            categoria: "Cultura popular",
            descricao: "Coletânea de canções, romances, desafios e outras manifestações da tradição oral brasileira. A obra contribui para a preservação do folclore e das expressões populares de diferentes regiões do país.",
            temas: ["Folclore", "Tradição oral", "Memória", "Identidade nacional"],
            capa: "../imgs/Cantos populares do Brasil.jpg",
            destaque: false
        },
        {
            id: 15,
            titulo: "Os sambas, as rodas, os bumbas, os meus e os bois",
            autor: "IPHAN",
            ano: 2006,
            categoria: "Patrimônio cultural",
            descricao: "Publicação institucional sobre a preservação do patrimônio cultural imaterial brasileiro. Apresenta a trajetória das políticas de salvaguarda e destaca a importância das tradições, dos saberes e das manifestações culturais populares.",
            temas: ["Samba", "Bumba meu boi", "Patrimônio cultural", "Tradições populares"],
            capa: "../imgs/Os sambas, as rodas, os bumbas, os meus e os bois.jpg",
            destaque: false
        },
        {
            id: 16,
            titulo: "Samba de Roda do Recôncavo Baiano",
            autor: "IPHAN",
            ano: 2006,
            categoria: "Patrimônio cultural",
            descricao: "Dossiê que documenta a história, as características musicais e as tradições comunitárias do samba de roda. A publicação também fundamenta ações para sua preservação como patrimônio cultural imaterial brasileiro.",
            temas: ["Samba de roda", "Bahia", "Patrimônio cultural", "Tradição"],
            capa: "../imgs/Samba de roda recôncavo baiano.jpg",
            destaque: false
        },
        {
            id: 17,
            titulo: "Recordações do Escrivão Isaías Caminha",
            autor: "Lima Barreto",
            ano: 1909,
            categoria: "Pré-modernismo",
            descricao: "Acompanha Isaías Caminha, um jovem do interior que vai ao Rio de Janeiro em busca de formação e ascensão social. Ao enfrentar o preconceito e a indiferença, acaba trabalhando em um jornal, onde presencia e critica os interesses e as contradições da imprensa.",
            temas: ["Racismo", "Desigualdade", "Imprensa", "Ascensão social"],
            capa: "../imgs/Lima Barreto.jpg",
            destaque: false
        },
        {
            id: 18,
            titulo: "Luzia-Homem",
            autor: "Domingos Olímpio",
            ano: 1903,
            categoria: "Romance brasileiro",
            descricao: "Ambientado em meio à seca nordestina, apresenta Luzia, uma mulher de força e beleza marcantes. Sua trajetória é atravessada pelo desejo de homens ao seu redor, especialmente o soldado Crapiúna, que ameaça sua liberdade.",
            temas: ["Sertão", "Seca", "Protagonismo feminino", "Sociedade"],
            capa: "../imgs/Luzia-homem.jpg",
            destaque: false
        },
        {
            id: 19,
            titulo: "Oração para Desaparecer",
            autor: "Socorro Acioli",
            ano: 2023,
            categoria: "Romance brasileiro",
            descricao: "Uma jovem acorda sem memória após ser desenterrada no jardim de uma aldeia em Portugal. A partir desse acontecimento misterioso, inicia uma busca por sua identidade e por respostas sobre seu desaparecimento, descobrindo uma ligação com o Brasil.",
            temas: ["Memória", "Identidade", "Mistério", "Brasil e Portugal"],
            capa: "../imgs/oração para desaparecerem.webp",
            destaque: true
        },
        {
            id: 20,
            titulo: "Quando",
            autor: "Carla Madeira",
            ano: 2026,
            categoria: "Romance brasileiro",
            descricao: "A história acompanha Viridiana, mãe de Margarida, Valquíria e Tito. Após um acontecimento trágico, ela denuncia o próprio filho à polícia, criando um afastamento que dura vinte anos. A narrativa explora a força dos afetos, a maternidade, a culpa e as relações familiares.",
            temas: ["Maternidade", "Família", "Culpa", "Afeto", "Relações humanas"],
            capa: "../imgs/quando.webp",
            destaque: true
        },
        {
            id: 21,
            titulo: "Descontente",
            autor: "Beatriz Serrano",
            ano: "2026",
            categoria: "Literatura contemporânea",
            descricao: "Com humor e críticas à vida moderna, o romance de estreia de Beatriz Serrano dá voz às angústias dos millennials e da geração Z, abordando a busca por amor, realização e forças para enfrentar a rotina.",
            temas: ["Juventude", "Vida moderna", "Humor", "Sociedade"],
            capa: "../imgs/descontente.webp",
            destaque: false
        },
        {
            id: 22,
            titulo: "Um Defeito de Cor",
            autor: "Ana Maria Gonçalves",
            ano: 2006,
            categoria: "Literatura afro-brasileira",
            descricao: "A fascinante história de uma africana em busca do filho perdido. Narrada de maneira original e emocionante, a obra aborda memória, ancestralidade e aspectos da história afro-brasileira.",
            temas: ["Ancestralidade", "Memória", "Escravidão", "Literatura afro-brasileira"],
            capa: "../imgs/um defeito de cor.jpg",
            destaque: true
        },
        {
            id: 23,
            titulo: "Vertigem: A coragem de encarar o vazio e escutar seu corpo",
            autor: "Lela Brandão",
            ano: 2026,
            categoria: "Literatura contemporânea",
            descricao: "A partir de sua própria trajetória, Lela Brandão reflete sobre exaustão, ansiedade, desconexão com o corpo e a dificuldade de encontrar momentos de silêncio. A obra propõe uma reflexão sobre o direito de parar, sentir e recuperar a conexão consigo mesma.",
            temas: ["Autoconhecimento", "Corpo", "Saúde emocional", "Vida moderna"],
            capa: "../imgs/vertigem.jpg",
            destaque: true
        },
        {
            id: 24,
            titulo: "A Verdade que Liberta",
            autor: "Itamar Xavier de Camargo",
            ano: 2014,
            categoria: "Biografia",
            descricao: "Relata a trajetória de superação de Itamar Xavier de Camargo, que transformou sua vida por meio da educação, da leitura e da fé após passar por exclusão social e pelo sistema prisional.",
            temas: ["Superação", "Educação", "Leitura", "Fé", "Transformação social"],
            capa: "../imgs/a verdade que liberta.jpg",
            destaque: false
        }
    ],

    /* ============================================
       INFORMAÇÕES COMPLEMENTARES DAS OBRAS
       ============================================ */

    complementosObras: {

        1: {
            contextoHistorico: "Publicado em 2019, o livro surgiu em um período de intensificação dos debates sobre mudanças climáticas, destruição ambiental e direitos dos povos indígenas. Reúne reflexões desenvolvidas por Ailton Krenak em palestras e entrevistas realizadas entre 2017 e 2019.",
            movimentoLiterario: "Pensamento indígena contemporâneo",
            descricaoMovimento: "A obra se aproxima da produção intelectual indígena contemporânea, que valoriza conhecimentos ancestrais e questiona as concepções ocidentais de progresso, desenvolvimento e separação entre humanidade e natureza.",
            descricaoTemas: "O livro discute a relação entre os seres humanos e o planeta, a valorização dos saberes indígenas, a crise ambiental e a necessidade de repensar os modos de vida da sociedade.",
            importanciaCultural: "A obra amplia a presença do pensamento indígena na literatura e no debate público brasileiro. Krenak apresenta perspectivas que frequentemente são deixadas de lado nas discussões sobre meio ambiente e futuro da humanidade.",
            analiseLiteraria: "A escrita combina reflexões filosóficas, críticas sociais e referências à cosmovisão indígena. Em vez de construir uma narrativa ficcional, o autor utiliza ideias e provocações para questionar hábitos e valores da sociedade contemporânea.",
            curiosidades: [
                "O livro foi construído a partir de palestras e entrevistas realizadas entre 2017 e 2019.",
                "Ailton Krenak é também conhecido por sua atuação como ambientalista e liderança indígena."
            ]
        },

        2: {
            contextoHistorico: "A obra foi publicada originalmente em francês, em 2010, e chegou à edição brasileira em 2015. Foi construída a partir dos relatos de Davi Kopenawa, em um contexto marcado pela luta dos Yanomami contra invasões, exploração de recursos naturais e ameaças ao território indígena.",
            movimentoLiterario: "Literatura indígena contemporânea",
            descricaoMovimento: "A obra faz parte de uma produção indígena que apresenta conhecimentos, memórias e perspectivas dos próprios povos originários, rompendo com a tradição de falar sobre eles sem considerar suas vozes.",
            descricaoTemas: "Entre os principais assuntos estão a cosmologia Yanomami, a ancestralidade, a relação com a floresta, os impactos do garimpo e a defesa dos territórios indígenas.",
            importanciaCultural: "O livro contribui para dar visibilidade internacional à cultura Yanomami e apresenta uma crítica à destruição ambiental a partir da perspectiva de um de seus próprios habitantes e representantes.",
            analiseLiteraria: "A narrativa mistura autobiografia, memória, pensamento cosmológico e reflexão política. A colaboração entre Davi Kopenawa e Bruce Albert permite aproximar o relato oral de uma construção escrita extensa e detalhada.",
            curiosidades: [
                "A obra foi originalmente publicada em francês com o título La chute du ciel.",
                "Bruce Albert é antropólogo e trabalhou durante décadas com o povo Yanomami."
            ]
        },

        3: {
            contextoHistorico: "Publicado em 1980, o livro marcou a entrada de narrativas do povo Desana no circuito editorial brasileiro por meio da autoria indígena. Sua publicação está relacionada ao reconhecimento da importância de registrar e divulgar conhecimentos tradicionais sem separá-los de seus contextos culturais.",
            movimentoLiterario: "Literatura indígena e tradição oral",
            descricaoMovimento: "A obra se relaciona à tradição oral indígena, na qual narrativas sobre a origem do mundo, os seres e a organização da vida são transmitidas entre gerações e preservam conhecimentos coletivos.",
            descricaoTemas: "A criação do mundo, a ancestralidade, os conhecimentos tradicionais, a relação entre seres humanos e natureza e a organização cosmológica do povo Desana.",
            importanciaCultural: "O livro é importante por apresentar uma narrativa de origem a partir da perspectiva de autores indígenas, valorizando a produção intelectual dos povos originários e suas formas próprias de compreender o mundo.",
            analiseLiteraria: "A construção da obra se baseia em narrativas míticas e conhecimentos tradicionais. Sua organização preserva uma visão de mundo coletiva, diferente das estruturas narrativas comuns aos romances ocidentais.",
            curiosidades: [
                "A obra apresenta conhecimentos do povo Desana, da região do Alto Rio Negro, no Amazonas.",
                "Seus autores indígenas são conhecidos também pelos nomes de Firmiano e Luiz Gomes Lana."
            ]
        },

        4: {
            contextoHistorico: "Publicado em 1859, durante o Brasil Imperial, o romance surgiu em uma sociedade ainda organizada pela escravidão. A obra apresenta críticas à violência escravista e às limitações impostas às mulheres em uma época marcada por profundas desigualdades.",
            movimentoLiterario: "Romantismo",
            descricaoMovimento: "O romance apresenta elementos do Romantismo, como sentimentalismo, idealização amorosa e acontecimentos trágicos. Entretanto, destaca-se por utilizar esses elementos para questionar a escravidão e as injustiças sociais.",
            descricaoTemas: "A narrativa aborda escravidão, racismo, liberdade, desigualdade, relações afetivas e opressão feminina, dando espaço à experiência de personagens negros.",
            importanciaCultural: "Úrsula é reconhecido como um marco da literatura brasileira de autoria negra e feminina. Maria Firmina dos Reis ocupa um lugar fundamental na história da escrita produzida por mulheres negras no país.",
            analiseLiteraria: "A narrativa utiliza recursos românticos, mas apresenta uma perspectiva crítica sobre a sociedade escravista. As experiências dos personagens escravizados ganham espaço e humanidade, contrariando representações comuns da época.",
            curiosidades: [
                "A primeira edição foi publicada em 1859, sob o pseudônimo Uma Maranhense.",
                "Maria Firmina dos Reis é considerada uma das pioneiras da literatura afro-brasileira."
            ]
        },

        5: {
            contextoHistorico: "Publicado em 1890, o romance retrata o Rio de Janeiro em um período de transformações sociais e urbanas. O Brasil havia abolido a escravidão recentemente, e as desigualdades sociais continuavam profundamente presentes.",
            movimentoLiterario: "Naturalismo",
            descricaoMovimento: "O Naturalismo procura representar o comportamento humano considerando a influência do ambiente, da hereditariedade e das condições sociais. Em O Cortiço, o espaço coletivo exerce papel fundamental na construção da narrativa.",
            descricaoTemas: "A obra aborda desigualdade social, exploração econômica, ambição, convivência coletiva, preconceito e influência do ambiente sobre os indivíduos.",
            importanciaCultural: "O romance é uma das principais referências do Naturalismo brasileiro. Sua representação das habitações populares e das relações sociais contribui para discutir a urbanização e as desigualdades do país no século XIX.",
            analiseLiteraria: "A narrativa apresenta vários personagens e acompanha o cortiço como um espaço coletivo. A descrição dos ambientes e dos comportamentos é detalhada, com forte influência das ideias naturalistas.",
            curiosidades: [
                "O cortiço funciona como um dos principais elementos da narrativa, quase como um personagem coletivo.",
                "A obra é frequentemente estudada como um dos exemplos mais importantes do Naturalismo no Brasil."
            ]
        },

        6: {
            contextoHistorico: "Publicado em 1938, o romance foi escrito em um período em que a seca, a concentração de terras e a pobreza no Nordeste eram temas importantes dos debates sociais brasileiros. A narrativa apresenta as dificuldades enfrentadas por famílias sertanejas.",
            movimentoLiterario: "Modernismo — Segunda Geração",
            descricaoMovimento: "A segunda geração modernista, também chamada de Geração de 1930, destacou-se pela abordagem crítica dos problemas sociais brasileiros. Vidas Secas utiliza uma linguagem econômica e uma narrativa voltada às dificuldades da população nordestina.",
            descricaoTemas: "A obra aborda seca, fome, migração, exploração, desigualdade, desumanização e a luta pela sobrevivência.",
            importanciaCultural: "O romance tornou-se uma das representações mais conhecidas da realidade social do sertão nordestino na literatura brasileira, contribuindo para dar visibilidade à pobreza e à exclusão.",
            analiseLiteraria: "A linguagem é direta e econômica. A narrativa acompanha uma família de retirantes e utiliza capítulos que também podem ser lidos como episódios relativamente independentes, destacando a dificuldade de comunicação e expressão dos personagens.",
            curiosidades: [
                "A narrativa acompanha Fabiano, Sinhá Vitória, os dois filhos e a cachorra Baleia.",
                "O capítulo dedicado à cachorra Baleia é um dos trechos mais conhecidos da literatura brasileira."
            ]
        },

        7: {
            contextoHistorico: "Publicado em 1902, o livro analisa a Guerra de Canudos, conflito ocorrido no interior da Bahia entre 1896 e 1897. O episódio aconteceu nos primeiros anos da República e revelou tensões políticas, sociais e religiosas do país.",
            movimentoLiterario: "Pré-modernismo",
            descricaoMovimento: "O Pré-modernismo reúne obras que apresentam um olhar crítico sobre a realidade brasileira, especialmente sobre as desigualdades regionais e os grupos marginalizados. Os Sertões combina investigação histórica, descrição geográfica e análise social.",
            descricaoTemas: "A obra aborda a Guerra de Canudos, a vida sertaneja, o abandono social, os conflitos políticos, a religiosidade e as desigualdades regionais.",
            importanciaCultural: "O livro é uma referência fundamental para compreender a Guerra de Canudos e as contradições da formação republicana brasileira. Também contribuiu para ampliar a atenção sobre as populações do interior do país.",
            analiseLiteraria: "A obra é organizada em três grandes partes: A Terra, O Homem e A Luta. Sua escrita combina observação científica, descrição detalhada e interpretação histórica.",
            curiosidades: [
                "A obra é dividida em três partes: A Terra, O Homem e A Luta.",
                "Euclides da Cunha esteve na região de Canudos como correspondente do jornal O Estado de S. Paulo."
            ]
        },

        8: {
            contextoHistorico: "Publicado em 1915, o romance apresenta críticas à sociedade brasileira durante a Primeira República. O período era marcado por disputas políticas, desigualdades e tentativas de construção de uma identidade nacional.",
            movimentoLiterario: "Pré-modernismo",
            descricaoMovimento: "O Pré-modernismo apresenta uma visão crítica da realidade brasileira e questiona valores sociais e políticos. Lima Barreto utiliza ironia e sátira para expor as contradições do nacionalismo e das instituições.",
            descricaoTemas: "A narrativa aborda nacionalismo, identidade brasileira, burocracia, política, desigualdade e o conflito entre ideais e realidade.",
            importanciaCultural: "A obra questiona modelos de patriotismo e expõe problemas da sociedade republicana. Continua relevante por discutir a distância entre os discursos políticos e as condições reais da população.",
            analiseLiteraria: "A linguagem é marcada pela ironia e pela crítica social. A trajetória de Policarpo permite ao autor questionar instituições e comportamentos por meio de situações satíricas.",
            curiosidades: [
                "O protagonista é conhecido por seu patriotismo exagerado e pela defesa de elementos da cultura nacional.",
                "A obra foi publicada inicialmente em formato de folhetim, antes de ganhar edição em livro."
            ]
        },

        9: {
            contextoHistorico: "Escrito no início do século XX e publicado em livro em 1948, após a morte de Lima Barreto, o romance retrata uma sociedade marcada pelo racismo e pelas desigualdades que permaneceram mesmo depois da abolição da escravidão.",
            movimentoLiterario: "Pré-modernismo",
            descricaoMovimento: "A obra apresenta características pré-modernistas ao retratar grupos socialmente marginalizados e questionar problemas da sociedade brasileira. A crítica social é construída a partir do cotidiano de personagens comuns.",
            descricaoTemas: "O livro discute racismo, machismo, desigualdade, vulnerabilidade social, preconceito e as limitações impostas às mulheres negras e pobres.",
            importanciaCultural: "Clara dos Anjos é importante por colocar uma jovem negra e pobre no centro da narrativa e denunciar estruturas de preconceito presentes na sociedade brasileira.",
            analiseLiteraria: "A narrativa utiliza linguagem acessível e observação crítica do cotidiano. A trajetória da protagonista evidencia as relações de poder e as desigualdades raciais e sociais.",
            curiosidades: [
                "O romance foi publicado em livro em 1948, depois da morte do escritor.",
                "A obra também foi adaptada para os quadrinhos, ampliando seu alcance entre novos leitores."
            ]
        },

        10: {
            contextoHistorico: "Publicado em 1881, durante o Segundo Reinado, o romance apresenta uma sociedade brasileira marcada pela escravidão, pelo racismo e por hierarquias sociais. A obra foi lançada em um momento de intensos debates sobre a abolição.",
            movimentoLiterario: "Naturalismo",
            descricaoMovimento: "O Naturalismo procura analisar o comportamento humano a partir das condições sociais e do ambiente. Em O Mulato, essas características aparecem na representação do preconceito racial e das convenções sociais.",
            descricaoTemas: "A narrativa aborda racismo, preconceito, hipocrisia social, relações familiares, intolerância e desigualdade.",
            importanciaCultural: "A obra é frequentemente apontada como um marco inicial do Naturalismo no Brasil. Sua abordagem do racismo e das contradições sociais contribui para compreender o pensamento da época.",
            analiseLiteraria: "O romance utiliza observação social e conflitos entre personagens para expor a hipocrisia de uma sociedade que mantém preconceitos enquanto apresenta discursos de moralidade.",
            curiosidades: [
                "O romance foi publicado em 1881, mesmo ano de Memórias Póstumas de Brás Cubas, de Machado de Assis.",
                "A obra é uma das principais referências do Naturalismo brasileiro."
            ]
        },

        11: {
            contextoHistorico: "Publicado em 2003, o romance se insere em um contexto de expansão da literatura marginal e periférica no Brasil. Escritores das periferias passaram a ocupar maior espaço editorial, apresentando experiências sociais pouco representadas na literatura tradicional.",
            movimentoLiterario: "Literatura marginal e periférica",
            descricaoMovimento: "A literatura marginal contemporânea valoriza a experiência de escritores e comunidades historicamente afastados dos espaços tradicionais de publicação. Sua linguagem frequentemente se aproxima da oralidade e do cotidiano das periferias.",
            descricaoTemas: "A obra aborda desigualdade, violência social, exclusão, criminalidade, relações humanas e as condições que influenciam as escolhas individuais.",
            importanciaCultural: "O livro contribui para ampliar a presença de narrativas periféricas na literatura brasileira, apresentando personagens e realidades que frequentemente são retratados de forma estereotipada.",
            analiseLiteraria: "A escrita é direta e utiliza diferentes perspectivas para construir um retrato complexo da vida na periferia. O título funciona como uma provocação para refletir sobre as origens sociais da violência e do ressentimento.",
            curiosidades: [
                "Ferréz é um dos nomes associados ao movimento de literatura marginal e periférica.",
                "O autor também desenvolveu projetos culturais e editoriais voltados à produção artística das periferias."
            ]
        },

        12: {
            contextoHistorico: "Publicado em 2000, o romance retrata o cotidiano do Capão Redondo, bairro da Zona Sul de São Paulo. A obra surgiu em um período de maior visibilidade da produção cultural periférica, incluindo literatura, música e outras manifestações artísticas.",
            movimentoLiterario: "Literatura marginal e periférica",
            descricaoMovimento: "A literatura marginal busca apresentar experiências e perspectivas de grupos socialmente marginalizados. Em Capão Pecado, o espaço periférico não é apenas cenário: participa diretamente da construção das identidades e dos conflitos dos personagens.",
            descricaoTemas: "O livro aborda juventude, desigualdade, amizade, amor, violência social, trabalho e sobrevivência nas periferias urbanas.",
            importanciaCultural: "A obra é uma referência da literatura periférica brasileira por apresentar a periferia a partir de uma perspectiva interna, valorizando vozes e experiências frequentemente ignoradas.",
            analiseLiteraria: "A narrativa utiliza linguagem próxima da oralidade e retrata diferentes aspectos da vida comunitária. A construção dos personagens busca apresentar a complexidade das relações sociais no território.",
            curiosidades: [
                "O título faz referência ao Capão Redondo, bairro paulistano onde a narrativa se desenvolve.",
                "A obra é frequentemente estudada em discussões sobre literatura marginal e representação das periferias."
            ]
        },

        13: {
            contextoHistorico: "Publicado em 1876, durante o Brasil Imperial, o livro reúne estudos sobre povos indígenas, suas línguas e tradições. A publicação ocorreu em um período em que o país buscava construir interpretações sobre sua identidade e sua formação histórica.",
            movimentoLiterario: "Estudos etnográficos e linguísticos",
            descricaoMovimento: "Produções de caráter etnográfico e linguístico que registram línguas, costumes, narrativas e conhecimentos de diferentes povos. A obra deve ser compreendida também dentro das perspectivas científicas e políticas do Brasil imperial.",
            descricaoTemas: "A obra aborda línguas indígenas, mitologias, costumes, conhecimentos tradicionais e as formas de organização de diferentes povos originários.",
            importanciaCultural: "O livro é um documento histórico importante para o estudo das línguas e culturas indígenas. Sua leitura também permite refletir criticamente sobre as formas como os povos originários eram descritos pelos intelectuais do século XIX.",
            analiseLiteraria: "Por seu caráter etnográfico e linguístico, a obra não segue a estrutura de um romance. Sua composição reúne registros, descrições e estudos que refletem os métodos e as perspectivas intelectuais de seu período.",
            curiosidades: [
                "O autor, Couto de Magalhães, também atuou na política e na administração pública brasileira.",
                "A obra reúne estudos linguísticos e narrativas tradicionais indígenas."
            ]
        },

        14: {
            contextoHistorico: "Publicado em 1883, o livro surgiu em um período de interesse crescente pelo registro das tradições populares e pela investigação da formação cultural brasileira. A coleta de manifestações orais buscava documentar expressões transmitidas entre gerações.",
           movimentoLiterario: "Folclore e cultura popular",
descricaoMovimento: "Os estudos de folclore procuram registrar manifestações culturais transmitidas entre gerações, como cantigas, narrativas, festas e tradições orais. A obra reúne expressões populares que ajudam a compreender a diversidade cultural brasileira.",
            descricaoTemas: "A coletânea apresenta cantigas, romances populares, desafios, narrativas e outras manifestações da tradição oral, contribuindo para o registro da diversidade cultural brasileira.",
            importanciaCultural: "A publicação é relevante para os estudos do folclore e da cultura popular. Registra manifestações que ajudam a compreender como diferentes comunidades construíram e transmitiram suas memórias.",
            analiseLiteraria: "A obra tem caráter de pesquisa e compilação. Seu valor está no registro de diferentes formas de expressão oral, que apresentam variações de linguagem, ritmo, temas e referências regionais.",
            curiosidades: [
                "Sílvio Romero foi um importante pesquisador da literatura e do folclore brasileiro.",
                "A obra integra os estudos pioneiros de registro sistemático da tradição oral no Brasil."
            ]
        },

        15: {
            contextoHistorico: "Publicado em 2006 pelo IPHAN, o material está relacionado às políticas brasileiras de identificação, reconhecimento e salvaguarda do patrimônio cultural imaterial, fortalecidas após a Constituição Federal de 1988.",
           movimentoLiterario: "Documentação do patrimônio cultural",
descricaoMovimento: "Publicações documentais voltadas ao registro, reconhecimento e preservação de manifestações culturais brasileiras. Em vez de pertencer a um movimento literário, a obra se relaciona às políticas de valorização do patrimônio cultural imaterial.",
            descricaoTemas: "A publicação aborda manifestações populares como sambas, rodas, bumbas e bois, destacando seus conhecimentos, práticas coletivas e formas de transmissão cultural.",
            importanciaCultural: "O material contribui para documentar e valorizar manifestações culturais brasileiras, reconhecendo a importância das comunidades que mantêm essas tradições vivas.",
            analiseLiteraria: "Por ser uma publicação institucional, sua organização é documental e informativa. O conteúdo reúne registros e reflexões sobre práticas culturais, em vez de desenvolver uma narrativa literária ficcional.",
            curiosidades: [
                "IPHAN significa Instituto do Patrimônio Histórico e Artístico Nacional.",
                "O patrimônio imaterial inclui conhecimentos, celebrações, formas de expressão e lugares associados às práticas culturais."
            ]
        },

        16: {
            contextoHistorico: "O dossiê foi publicado em 2006, em um contexto de fortalecimento das políticas de preservação do patrimônio imaterial brasileiro. O samba de roda do Recôncavo Baiano é uma manifestação profundamente ligada à história e à cultura afro-brasileira.",
           movimentoLiterario: "Documentação do patrimônio imaterial",
descricaoMovimento: "Produções documentais que registram manifestações culturais, seus participantes, suas tradições e seus significados históricos. O dossiê valoriza a transmissão dos conhecimentos e a participação das comunidades na preservação do samba de roda.",
            descricaoTemas: "A publicação aborda música, dança, instrumentos, tradição oral, religiosidade, ancestralidade e a participação das comunidades na continuidade do samba de roda.",
            importanciaCultural: "O material documenta uma manifestação cultural de grande relevância para a identidade afro-brasileira e contribui para reconhecer o papel das comunidades do Recôncavo Baiano na preservação dessa tradição.",
            analiseLiteraria: "O dossiê apresenta caráter documental e cultural. Sua abordagem combina registros históricos, descrições das práticas musicais e informações sobre os participantes e os contextos comunitários.",
            curiosidades: [
                "O samba de roda do Recôncavo Baiano foi proclamado pela UNESCO como Obra-Prima do Patrimônio Oral e Imaterial da Humanidade em 2005.",
                "A manifestação reúne música, dança, canto e participação coletiva."
            ]
        },

        17: {
            contextoHistorico: "Publicado originalmente em 1909, o romance apresenta o Rio de Janeiro durante os primeiros anos da República. A sociedade do período era marcada pelo racismo, pela desigualdade e por barreiras de acesso à educação e às oportunidades profissionais.",
            movimentoLiterario: "Pré-modernismo",
            descricaoMovimento: "A obra apresenta características pré-modernistas ao questionar a sociedade brasileira e denunciar o racismo e as contradições das instituições. A crítica à imprensa e às relações de poder é um dos seus elementos centrais.",
            descricaoTemas: "O romance aborda racismo, ascensão social, educação, desigualdade, imprensa, ambição e exclusão.",
            importanciaCultural: "A obra é importante por denunciar o preconceito racial e as barreiras enfrentadas por pessoas negras na sociedade brasileira. Também apresenta uma crítica à imprensa e às relações de poder.",
            analiseLiteraria: "A narrativa em primeira pessoa aproxima o leitor das experiências de Isaías Caminha. A ironia e a observação crítica são utilizadas para questionar o funcionamento da sociedade e do jornalismo.",
            curiosidades: [
                "O romance foi publicado originalmente em 1909.",
                "A obra apresenta uma crítica ao funcionamento da imprensa carioca do início do século XX."
            ]
        },

        18: {
            contextoHistorico: "Publicado em 1903, o romance retrata o Ceará durante uma grande seca do final do século XIX. O período foi marcado por deslocamentos populacionais, pobreza e dificuldades de sobrevivência no sertão nordestino.",
            movimentoLiterario: "Naturalismo e regionalismo",
            descricaoMovimento: "A obra combina características naturalistas, como a influência do ambiente sobre os personagens, com elementos regionalistas, ao representar a paisagem, os costumes e as dificuldades do sertão cearense.",
            descricaoTemas: "A narrativa aborda seca, resistência, protagonismo feminino, violência, desigualdade, relações de poder e sobrevivência.",
            importanciaCultural: "O romance contribui para a representação literária do sertão nordestino e apresenta uma protagonista feminina cuja força física e independência desafiam as expectativas sociais de sua época.",
            analiseLiteraria: "A narrativa utiliza descrições detalhadas da paisagem e das condições de vida no sertão. A personagem Luzia ocupa o centro da história e permite discutir as relações entre gênero, poder e liberdade.",
            curiosidades: [
                "O romance foi publicado em 1903, no início do século XX.",
                "O título faz referência à força física e à aparência incomum da protagonista."
            ]
        },

        19: {
            contextoHistorico: "Publicado em 2023, o romance dialoga com questões contemporâneas relacionadas à memória, identidade, pertencimento e deslocamento. A narrativa aproxima espaços de Portugal e do Brasil para construir uma história marcada pelo mistério e pela busca de origens.",
            movimentoLiterario: "Literatura brasileira contemporânea",
            descricaoMovimento: "A literatura contemporânea apresenta diferentes formas de narrar experiências individuais e coletivas. Nesta obra, o mistério e a reconstrução da memória conduzem a narrativa e aproximam passado e presente.",
            descricaoTemas: "A obra aborda identidade, memória, desaparecimento, pertencimento, mistério, deslocamento e relações entre Brasil e Portugal.",
            importanciaCultural: "O livro amplia a produção contemporânea de Socorro Acioli e utiliza a memória e a identidade para refletir sobre as relações históricas e culturais entre diferentes lugares.",
            analiseLiteraria: "A narrativa utiliza o mistério como recurso para conduzir a descoberta da identidade da protagonista. A ausência de memória cria perguntas que são respondidas gradualmente ao longo da história.",
            curiosidades: [
                "A narrativa começa com uma situação incomum: uma mulher é encontrada após ser desenterrada em um jardim em Portugal.",
                "Socorro Acioli também é conhecida por sua produção literária voltada ao público jovem."
            ]
        },

        20: {
            contextoHistorico: "A obra aborda relações familiares e conflitos afetivos em uma narrativa que atravessa diferentes momentos da vida dos personagens. Seu contexto social está relacionado a questões como maternidade, responsabilidade, culpa e julgamento.",
            movimentoLiterario: "Literatura brasileira contemporânea",
            descricaoMovimento: "A literatura contemporânea frequentemente explora relações humanas complexas e conflitos íntimos. A narrativa utiliza o drama familiar para discutir sentimentos contraditórios e as consequências de decisões difíceis.",
            descricaoTemas: "O livro aborda maternidade, família, culpa, afeto, responsabilidade, afastamento e a permanência dos vínculos familiares.",
            importanciaCultural: "A narrativa contribui para discussões sobre os desafios da maternidade e os limites das relações familiares, evitando apresentar os afetos de maneira simples ou idealizada.",
            analiseLiteraria: "A história é construída a partir das consequências de uma decisão familiar e da passagem do tempo. O desenvolvimento dos personagens permite observar como os sentimentos podem permanecer mesmo diante de rupturas profundas.",
            curiosidades: [
                "A narrativa acompanha uma família ao longo de um intervalo de aproximadamente vinte anos.",
                "A história utiliza o afastamento familiar como ponto de partida para discutir a força dos vínculos afetivos."
            ]
        },

        21: {
            contextoHistorico: "A obra se relaciona ao cotidiano contemporâneo, marcado pela influência das redes sociais, pelas cobranças profissionais e pela busca constante por realização pessoal. Seu olhar sobre a vida moderna aproxima experiências de diferentes gerações.",
            movimentoLiterario: "Literatura contemporânea",
            descricaoMovimento: "A literatura contemporânea frequentemente utiliza humor, ironia e situações cotidianas para discutir questões sociais e emocionais. A obra se aproxima dessa tendência ao abordar as insatisfações da vida moderna.",
            descricaoTemas: "O livro aborda rotina, trabalho, juventude, relacionamentos, expectativas sociais, frustrações e busca por realização.",
            importanciaCultural: "A obra dialoga com experiências comuns de leitores das gerações mais jovens e transforma insatisfações cotidianas em assunto literário, permitindo refletir sobre as pressões da vida moderna.",
            analiseLiteraria: "O humor e a ironia são recursos importantes para apresentar situações cotidianas e questionar expectativas sociais. A narrativa aproxima o leitor dos conflitos e pensamentos da protagonista.",
            curiosidades: [
                "A obra utiliza situações do cotidiano para construir uma crítica bem-humorada à vida moderna.",
                "A autora também trabalha com humor e comunicação em seus projetos."
            ]
        },

        22: {
            contextoHistorico: "Publicado originalmente em 2006, o romance percorre diferentes momentos da história brasileira, especialmente o período da escravidão e seus desdobramentos. A narrativa recupera experiências de mulheres africanas e afrodescendentes frequentemente apagadas dos registros históricos.",
            movimentoLiterario: "Romance histórico contemporâneo",
            descricaoMovimento: "O romance histórico contemporâneo utiliza acontecimentos e contextos do passado para construir narrativas que dialogam com questões atuais. A obra combina pesquisa histórica e ficção para apresentar uma perspectiva afro-brasileira.",
            descricaoTemas: "A obra aborda escravidão, ancestralidade, maternidade, resistência, identidade, racismo, memória e busca por pertencimento.",
            importanciaCultural: "O livro é uma referência importante da literatura afro-brasileira contemporânea. Sua narrativa contribui para valorizar a memória de mulheres negras e ampliar a compreensão da história brasileira.",
            analiseLiteraria: "A narrativa utiliza a memória e a busca pelo filho como elementos estruturantes. A perspectiva da protagonista permite acompanhar experiências individuais e acontecimentos históricos de grande dimensão.",
            curiosidades: [
                "A obra inspirou o enredo do desfile da Portela no Carnaval de 2024.",
                "O livro foi publicado originalmente em 2006 e ganhou grande reconhecimento na literatura brasileira."
            ]
        },

        23: {
            contextoHistorico: "A obra dialoga com debates contemporâneos sobre saúde emocional, cansaço, produtividade e a relação das pessoas com o próprio corpo. Seu olhar parte de experiências pessoais para refletir sobre questões presentes na vida moderna.",
            movimentoLiterario: "Literatura contemporânea e autobiográfica",
            descricaoMovimento: "A produção contemporânea de caráter autobiográfico utiliza experiências pessoais como ponto de partida para reflexões sobre a sociedade. A obra aproxima relato, reflexão e discussão sobre a experiência feminina.",
            descricaoTemas: "O livro aborda exaustão, ansiedade, corpo, autoconhecimento, relações humanas, desconexão e necessidade de descanso.",
            importanciaCultural: "A obra contribui para ampliar conversas sobre os efeitos da rotina acelerada e a importância de reconhecer limites pessoais, especialmente a partir de experiências femininas.",
            analiseLiteraria: "A escrita combina reflexão pessoal e observação do cotidiano. O corpo aparece como elemento central para discutir sentimentos, limites e a relação entre indivíduo e sociedade.",
            curiosidades: [
                "O subtítulo da obra é A coragem de encarar o vazio e escutar seu corpo.",
                "A autora parte de sua própria trajetória para desenvolver reflexões sobre a vida contemporânea."
            ]
        },

        24: {
            contextoHistorico: "A obra apresenta uma trajetória pessoal relacionada a experiências de exclusão social e ao sistema prisional. Sua narrativa se aproxima de discussões sobre educação, oportunidades, reinserção social e transformação por meio da leitura.",
            movimentoLiterario: "Literatura autobiográfica",
            descricaoMovimento: "A literatura autobiográfica utiliza experiências vividas pelo próprio autor como base para construir um relato. A obra apresenta acontecimentos pessoais e reflexões sobre mudanças de trajetória.",
            descricaoTemas: "O livro aborda superação, educação, leitura, fé, exclusão social, transformação pessoal e oportunidades.",
            importanciaCultural: "A narrativa destaca a educação e a leitura como caminhos de transformação e contribui para discussões sobre reinserção social e acesso ao conhecimento.",
            analiseLiteraria: "A obra utiliza uma perspectiva autobiográfica, aproximando o leitor das experiências do autor. O relato pessoal é articulado a reflexões sobre escolhas, aprendizado e transformação.",
            curiosidades: [
                "O livro apresenta a trajetória de vida do próprio Itamar Xavier de Camargo.",
                "A educação e a leitura ocupam posições centrais no relato de transformação pessoal."
            ]
        }
    },
    /* ============================================
       ESCRITORES
       ============================================ */

    escritores: [
        {
            id: 1,
            nome: "Ailton Krenak",
            imagem: "../imgs/escritores/Ailton_Krenak.jpg",
            origem: "Vale do Rio Doce, Minas Gerais, Brasil",
            categoria: "literatura-indigena",
            descricao: "Liderança indígena, escritor e pensador que aborda a relação entre humanidade, natureza e os conhecimentos dos povos originários.",
            periodo: "Contemporâneo",
            frase: "A humanidade precisa repensar sua relação com a natureza.",
            biografia: "Ailton Krenak é escritor, filósofo, ambientalista e uma das principais lideranças indígenas do Brasil. Pertencente ao povo Krenak, atua na defesa dos direitos indígenas e na valorização dos conhecimentos ancestrais. Sua produção intelectual questiona a ideia de progresso baseada na exploração da natureza e propõe outras formas de compreender a existência humana.",
            estilo: "Sua escrita combina reflexão filosófica, crítica social, memória e conhecimentos indígenas. Utiliza uma linguagem acessível para questionar ideias estabelecidas sobre sociedade, desenvolvimento e meio ambiente.",
            contexto: "Sua trajetória está relacionada à luta dos povos indígenas pelo reconhecimento de seus territórios, culturas e direitos, especialmente durante os debates políticos e ambientais das últimas décadas.",
            legado: "Contribui para ampliar a presença do pensamento indígena na literatura e no debate público brasileiro, mostrando a importância de preservar os conhecimentos tradicionais.",
            destaque: true,
            obras: [1],
            temas: ["Povos indígenas", "Natureza", "Ancestralidade", "Meio ambiente", "Sociedade"]
        },
        {
            id: 2,
            nome: "Davi Kopenawa",
            imagem: "../imgs/escritores/davi-kopenawa.jpg",
            origem: "Território Yanomami, Amazônia brasileira",
            categoria: "literatura-indigena",
            descricao: "Xamã, liderança e escritor Yanomami que compartilha conhecimentos de seu povo e denuncia ameaças aos territórios indígenas.",
            periodo: "Contemporâneo",
            frase: "A floresta também é parte da vida e da história de seu povo.",
            biografia: "Davi Kopenawa é uma importante liderança indígena do povo Yanomami, reconhecido por sua atuação na defesa da floresta e dos direitos de seu povo. Como xamã e porta-voz Yanomami, compartilha conhecimentos, narrativas e preocupações relacionadas à preservação do território e da cultura indígena.",
            estilo: "Sua produção reúne memória, narrativa oral, cosmologia, reflexão política e conhecimentos tradicionais. Sua voz apresenta uma perspectiva própria sobre a floresta e a relação entre os seres humanos e a natureza.",
            contexto: "Sua trajetória está ligada à luta do povo Yanomami contra invasões territoriais, garimpo e ameaças à sobrevivência de suas comunidades.",
            legado: "Sua atuação tornou a realidade Yanomami mais conhecida no Brasil e internacionalmente, fortalecendo a defesa dos territórios e dos conhecimentos indígenas.",
            destaque: true,
            obras: [2],
            temas: ["Povo Yanomami", "Cosmologia", "Floresta", "Memória", "Direitos indígenas"]
        },
        {
            id: 3,
            nome: "Bruce Albert",
            imagem: "../imgs/escritores/albert-Bruce.jpg",
            origem: "França",
            categoria: "literatura-indigena",
            descricao: "Antropólogo francês conhecido por seu trabalho de pesquisa e colaboração com o povo Yanomami.",
            periodo: "Contemporâneo",
            frase: "O diálogo entre culturas também preserva conhecimentos e histórias.",
            biografia: "Bruce Albert é antropólogo francês que desenvolveu uma longa trajetória de pesquisa e colaboração com o povo Yanomami. Seu trabalho envolve o registro e a divulgação de conhecimentos, relatos e questões relacionadas à vida e aos direitos desse povo.",
            estilo: "Sua produção combina pesquisa antropológica, registro de relatos e reflexão sobre as relações entre diferentes culturas. Em A queda do céu, sua colaboração editorial aproxima a narrativa de Davi Kopenawa do público leitor.",
            contexto: "Sua atuação está relacionada aos estudos antropológicos sobre povos indígenas e às discussões sobre território, cultura e direitos dos povos originários.",
            legado: "Contribuiu para a divulgação dos conhecimentos Yanomami e para a construção de registros que valorizam a perspectiva de seus próprios representantes.",
            destaque: false,
            obras: [2],
            temas: ["Antropologia", "Povo Yanomami", "Memória", "Cultura", "Território"]
        },
        {
            id: 4,
            nome: "Umúsin Panlõn Kumu",
            imagem: "../imgs/escritores/umusin-panlon-kumu.jpg",
            origem: "Alto Rio Negro, Amazonas, Brasil",
            categoria: "literatura-indigena",
            descricao: "Pensador e conhecedor da tradição do povo Desana, associado ao registro de narrativas e conhecimentos ancestrais.",
            periodo: "Século XX",
            frase: "As narrativas ancestrais guardam conhecimentos sobre a origem do mundo.",
            biografia: "Umúsin Panlõn Kumu foi um importante conhecedor das tradições e narrativas do povo Desana, da região do Alto Rio Negro. Sua participação em Antes o Mundo Não Existia contribuiu para registrar conhecimentos transmitidos entre gerações e apresentar ao público uma perspectiva indígena sobre a criação e a organização do mundo.",
            estilo: "Sua contribuição está ligada à tradição oral, às narrativas de origem e à transmissão de conhecimentos ancestrais. A obra preserva formas de compreender o mundo próprias do povo Desana.",
            contexto: "O registro de narrativas indígenas ganhou importância diante da necessidade de valorizar os conhecimentos tradicionais e ampliar a participação dos próprios povos originários na produção cultural.",
            legado: "Sua contribuição ajuda a preservar e divulgar a memória, a cosmologia e os conhecimentos tradicionais do povo Desana.",
            destaque: true,
            obras: [3],
            temas: ["Povo Desana", "Cosmologia", "Tradição oral", "Ancestralidade", "Memória"]
        },
        {
            id: 5,
            nome: "Tolamãn Kenhíri",
            imagem: "../imgs/escritores/tolman-kenhiri.jpg",
            origem: "Alto Rio Negro, Amazonas, Brasil",
            categoria: "literatura-indigena",
            descricao: "Autor indígena Desana que participou do registro escrito de narrativas tradicionais de seu povo.",
            periodo: "Século XX",
            frase: "Registrar uma história é também preservar a memória de um povo.",
            biografia: "Tolamãn Kenhíri é reconhecido por sua participação em Antes o Mundo Não Existia, obra construída a partir de conhecimentos e narrativas do povo Desana. Sua contribuição está relacionada à preservação e à apresentação escrita de tradições transmitidas oralmente.",
            estilo: "Sua produção está ligada às narrativas tradicionais, à cosmologia indígena e à transmissão de conhecimentos ancestrais.",
            contexto: "A publicação de narrativas indígenas por seus próprios representantes contribuiu para ampliar a presença dessas culturas no cenário editorial brasileiro.",
            legado: "Sua participação na obra fortalece o registro e a valorização da tradição oral e da identidade cultural Desana.",
            destaque: true,
            obras: [3],
            temas: ["Povo Desana", "Tradição oral", "Cosmologia", "Identidade", "Ancestralidade"]
        },
        {
            id: 6,
            nome: "Maria Firmina dos Reis",
            imagem: "../imgs/escritores/maria-firmina-dos-reis.jpg",
            origem: "São Luís, Maranhão, Brasil",
            categoria: "literatura-negra",
            descricao: "Escritora maranhense considerada uma das pioneiras da literatura afro-brasileira e da autoria feminina no país.",
            periodo: "1822–1917",
            frase: "A literatura também pode dar voz a quem foi silenciado pela história.",
            biografia: "Maria Firmina dos Reis foi escritora, professora e abolicionista maranhense. É reconhecida como uma das primeiras romancistas brasileiras e autora de Úrsula, publicado em 1859. Sua produção apresentou críticas à escravidão e deu destaque à experiência de personagens negros em uma época marcada pela desigualdade racial e de gênero.",
            estilo: "Sua escrita está associada ao Romantismo, mas apresenta uma perspectiva crítica sobre a escravidão e as relações sociais. Sua narrativa valoriza a humanidade e a voz de personagens negros.",
            contexto: "Produziu sua obra durante o século XIX, quando a escravidão ainda existia no Brasil e as mulheres enfrentavam fortes barreiras para participar da vida intelectual e literária.",
            legado: "É considerada uma referência da literatura afro-brasileira e da autoria feminina, contribuindo para ampliar a representação de pessoas negras na literatura nacional.",
            destaque: true,
            obras: [4],
            temas: ["Literatura afro-brasileira", "Escravidão", "Abolicionismo", "Mulheres", "Desigualdade"]
        },
        {
            id: 7,
            nome: "Aluísio Azevedo",
            imagem: "../imgs/escritores/aluisio-azevedo.webp",
            origem: "São Luís, Maranhão, Brasil",
            categoria: "literatura-classica",
            descricao: "Escritor brasileiro e um dos principais representantes do Naturalismo no país.",
            periodo: "1857–1913",
            frase: "A literatura pode revelar as contradições presentes na sociedade.",
            biografia: "Aluísio Azevedo foi escritor, jornalista e diplomata brasileiro. É um dos principais representantes do Naturalismo no Brasil, movimento literário que buscava observar criticamente o comportamento humano e as condições sociais. Entre suas obras mais conhecidas estão O Mulato e O Cortiço.",
            estilo: "Sua escrita naturalista apresenta descrições detalhadas dos ambientes e das relações sociais. Aborda temas como preconceito, desigualdade, exploração e influência do meio sobre os indivíduos.",
            contexto: "Sua produção ocorreu no final do século XIX, período de transformações políticas e sociais, marcado por debates sobre escravidão, racismo e urbanização.",
            legado: "Suas obras são importantes para compreender o Naturalismo brasileiro e as críticas sociais presentes na literatura do século XIX.",
            destaque: false,
            obras: [5, 10],
            temas: ["Naturalismo", "Desigualdade", "Racismo", "Sociedade", "Exploração social"]
        },
        {
            id: 8,
            nome: "Graciliano Ramos",
            imagem: "../imgs/escritores/graciliano-ramos..webp",
            origem: "Quebrangulo, Alagoas, Brasil",
            categoria: "literatura-classica",
            descricao: "Escritor modernista conhecido por retratar as desigualdades sociais e as dificuldades da vida no sertão nordestino.",
            periodo: "1892–1953",
            frase: "A realidade social também merece ser contada sem disfarces.",
            biografia: "Graciliano Ramos foi escritor, jornalista e político brasileiro. Sua produção literária apresenta uma visão crítica das desigualdades sociais, das relações de poder e das dificuldades enfrentadas por populações pobres. Vidas Secas é uma de suas obras mais conhecidas.",
            estilo: "Sua escrita é marcada pela linguagem econômica, pela objetividade e pela profundidade psicológica. Apresenta personagens atravessados pela pobreza, pela seca e pela exclusão social.",
            contexto: "Sua produção está relacionada às transformações sociais e políticas do Brasil na primeira metade do século XX, com atenção especial à realidade nordestina.",
            legado: "É um dos grandes nomes da literatura brasileira do século XX e referência na representação literária das desigualdades sociais.",
            destaque: true,
            obras: [6],
            temas: ["Sertão", "Desigualdade", "Migração", "Seca", "Realidade social"]
        },
        {
            id: 9,
            nome: "Euclides da Cunha",
            imagem: "../imgs/escritores/euclides-da-cunha.jpg",
            origem: "Cantagalo, Rio de Janeiro, Brasil",
            categoria: "literatura-classica",
            descricao: "Escritor, jornalista e engenheiro conhecido por registrar a Guerra de Canudos em Os Sertões.",
            periodo: "1866–1909",
            frase: "Conhecer a história exige olhar também para os conflitos e contradições do país.",
            biografia: "Euclides da Cunha foi escritor, jornalista e engenheiro brasileiro. Sua obra mais conhecida, Os Sertões, surgiu a partir de sua experiência como correspondente na Guerra de Canudos, conflito ocorrido no interior da Bahia no final do século XIX.",
            estilo: "Sua escrita combina jornalismo, história, observação social e descrições da paisagem. A obra apresenta reflexões sobre o sertão, seus habitantes e os conflitos políticos da época.",
            contexto: "Escreveu durante os primeiros anos da República brasileira, período marcado por conflitos sociais e pela tentativa de consolidar o novo regime político.",
            legado: "Os Sertões tornou-se uma referência da literatura e do pensamento social brasileiro, contribuindo para debates sobre a formação do país e a realidade sertaneja.",
            destaque: false,
            obras: [7],
            temas: ["História do Brasil", "Canudos", "Sertão", "Sociedade", "Desigualdade"]
        },
        {
            id: 10,
            nome: "Lima Barreto",
            imagem: "../imgs/escritores/lima-barreto.webp",
            origem: "Rio de Janeiro, Rio de Janeiro, Brasil",
            categoria: "literatura-negra",
            descricao: "Escritor pré-modernista que criticou o racismo, a burocracia e as desigualdades da sociedade brasileira.",
            periodo: "1881–1922",
            frase: "A literatura pode questionar as injustiças de seu próprio tempo.",
            biografia: "Lima Barreto foi escritor e jornalista brasileiro. Sua produção abordou o racismo, a desigualdade, a burocracia e as contradições da sociedade republicana. Entre suas obras estão Triste Fim de Policarpo Quaresma, Clara dos Anjos e Recordações do Escrivão Isaías Caminha.",
            estilo: "Sua escrita combina ironia, crítica social e linguagem direta. Seus personagens frequentemente enfrentam preconceito, exclusão e dificuldades para ocupar espaços na sociedade.",
            contexto: "Sua trajetória ocorreu nas primeiras décadas da República, período em que o racismo e as desigualdades sociais continuavam profundamente presentes no Brasil.",
            legado: "É uma referência do Pré-Modernismo e da literatura negra brasileira, reconhecido por sua crítica às estruturas sociais e raciais do país.",
            destaque: true,
            obras: [8, 9, 17],
            temas: ["Racismo", "Desigualdade", "Política", "Identidade", "Crítica social"]
        },
        {
            id: 11,
            nome: "Ferréz",
            imagem: "../imgs/escritores/ferrez.jpg",
            origem: "Capão Redondo, São Paulo, Brasil",
            categoria: "literatura-marginal",
            descricao: "Escritor brasileiro ligado à literatura marginal e à valorização das vozes das periferias urbanas.",
            periodo: "Contemporâneo",
            frase: "As periferias também produzem literatura, cultura e conhecimento.",
            biografia: "Ferréz é escritor brasileiro associado à literatura marginal e à produção cultural das periferias. Sua obra apresenta experiências, conflitos e perspectivas de moradores de regiões periféricas, especialmente da zona sul de São Paulo.",
            estilo: "Sua escrita utiliza linguagem direta e próxima da oralidade, com atenção ao cotidiano das periferias, às relações sociais e às desigualdades urbanas.",
            contexto: "Sua produção ganhou destaque em um cenário de fortalecimento de movimentos culturais periféricos e de ampliação dos espaços de publicação independente.",
            legado: "Contribui para ampliar a presença de autores periféricos na literatura brasileira e para valorizar narrativas produzidas a partir dessas comunidades.",
            destaque: true,
            obras: [11, 12],
            temas: ["Periferia", "Identidade", "Desigualdade", "Juventude", "Literatura marginal"]
        },
        {
            id: 12,
            nome: "José Vieira Couto de Magalhães",
            imagem: "../imgs/escritores/couto-de-magalhaes.jpg",
            origem: "Diamantina, Minas Gerais, Brasil",
            categoria: "literatura-regional",
            descricao: "Militar, político e pesquisador brasileiro que registrou estudos sobre línguas, mitologias e culturas indígenas.",
            periodo: "1837–1898",
            frase: "Registrar diferentes culturas também faz parte da construção da memória nacional.",
            biografia: "José Vieira Couto de Magalhães foi militar, político e estudioso brasileiro. Desenvolveu pesquisas sobre línguas, narrativas e costumes de povos indígenas. Em O Selvagem, reuniu estudos que refletem o interesse de sua época pelas culturas e sociedades originárias.",
            estilo: "Sua produção apresenta caráter histórico, linguístico e etnográfico, reunindo observações, registros e interpretações sobre diferentes povos indígenas.",
            contexto: "Sua obra foi produzida durante o Brasil imperial, em um período de construção de interpretações sobre a identidade nacional e de estudos sobre as populações indígenas.",
            legado: "Seus registros são documentos históricos para o estudo das representações e pesquisas sobre povos indígenas no século XIX, devendo ser compreendidos dentro do contexto de sua época.",
            destaque: false,
            obras: [13],
            temas: ["Povos indígenas", "Línguas", "História", "Mitologia", "Cultura brasileira"]
        },
        {
            id: 13,
            nome: "Sílvio Romero",
            imagem: "../imgs/escritores/silvio-romero.jpg",
            origem: "Lagarto, Sergipe, Brasil",
            categoria: "literatura-regional",
            descricao: "Crítico literário, pesquisador e folclorista dedicado ao estudo da cultura popular brasileira.",
            periodo: "1851–1914",
            frase: "A cultura popular também registra a história de um povo.",
            biografia: "Sílvio Romero foi crítico literário, professor e pesquisador brasileiro. Desenvolveu estudos sobre literatura, folclore e manifestações populares, reunindo cantigas, narrativas e outras expressões da tradição oral do país.",
            estilo: "Sua produção combina crítica literária, pesquisa histórica e registro de manifestações culturais populares, com atenção à diversidade regional brasileira.",
            contexto: "Sua atuação ocorreu no final do século XIX, quando estudiosos buscavam compreender a formação cultural e social do Brasil.",
            legado: "Seus trabalhos contribuíram para o registro de manifestações da tradição oral e para o desenvolvimento dos estudos de folclore no Brasil.",
            destaque: false,
            obras: [14],
            temas: ["Folclore", "Tradição oral", "Memória", "Identidade nacional", "Cultura popular"]
        },
        {
            id: 14,
            nome: "Domingos Olímpio",
            imagem: "../imgs/escritores/domingos-olimpio.jpg",
            origem: "Sobral, Ceará, Brasil",
            categoria: "literatura-regional",
            descricao: "Escritor brasileiro conhecido por retratar a vida no sertão nordestino em Luzia-Homem.",
            periodo: "1850–1906",
            frase: "As histórias regionais revelam diferentes realidades do Brasil.",
            biografia: "Domingos Olímpio foi escritor, jornalista e político brasileiro. Sua obra mais conhecida, Luzia-Homem, apresenta personagens e conflitos ambientados no sertão nordestino, abordando a seca, as relações sociais e a condição feminina.",
            estilo: "Sua escrita está relacionada ao Naturalismo e ao regionalismo, com descrições do ambiente sertanejo e atenção às condições sociais e psicológicas dos personagens.",
            contexto: "Sua produção está ligada ao interesse literário do final do século XIX pelas realidades regionais brasileiras, especialmente pelas condições de vida no Nordeste.",
            legado: "Luzia-Homem tornou-se uma obra importante do regionalismo brasileiro e contribuiu para a representação literária do sertão nordestino.",
            destaque: false,
            obras: [18],
            temas: ["Sertão", "Seca", "Protagonismo feminino", "Regionalismo", "Sociedade"]
        },
        {
            id: 15,
            nome: "Socorro Acioli",
            imagem: "../imgs/escritores/socorro-acioli.jpg",
            origem: "Fortaleza, Ceará, Brasil",
            categoria: "literatura-contemporanea",
            descricao: "Escritora brasileira contemporânea conhecida por narrativas que misturam memória, imaginação e elementos culturais.",
            periodo: "Contemporânea",
            frase: "Uma história pode transformar a maneira como entendemos nossas origens.",
            biografia: "Socorro Acioli é escritora e jornalista brasileira. Sua produção literária transita por diferentes gêneros e públicos, explorando temas como memória, identidade, imaginação e relações humanas. Entre suas obras está Oração para Desaparecer.",
            estilo: "Sua escrita combina elementos de fantasia, realismo e memória, construindo narrativas que aproximam experiências individuais de questões culturais e sociais.",
            contexto: "Sua produção integra a literatura brasileira contemporânea, marcada pela diversidade de temas, linguagens e perspectivas narrativas.",
            legado: "Contribui para a literatura contemporânea brasileira com histórias que valorizam a imaginação, a memória e as experiências humanas.",
            destaque: true,
            obras: [19],
            temas: ["Memória", "Identidade", "Imaginação", "Mistério", "Cultura"]
        },
        {
            id: 16,
            nome: "Carla Madeira",
            imagem: "../imgs/escritores/carla-madeira.webp",
            origem: "Belo Horizonte, Minas Gerais, Brasil",
            categoria: "literatura-contemporanea",
            descricao: "Escritora brasileira contemporânea que aborda relações humanas, afetos e conflitos familiares.",
            periodo: "Contemporânea",
            frase: "As relações humanas são feitas de escolhas, afetos e contradições.",
            biografia: "Carla Madeira é escritora brasileira e autora de romances que ganharam destaque entre leitores contemporâneos. Sua produção aborda relações familiares, afetos, conflitos e aspectos complexos da experiência humana.",
            estilo: "Sua escrita apresenta linguagem sensível e atenção às emoções, aos vínculos familiares e às contradições presentes nas relações humanas.",
            contexto: "Sua produção faz parte da literatura brasileira contemporânea, que reúne diferentes formas de abordar a experiência individual e os conflitos sociais.",
            legado: "Suas obras ampliam o interesse pela literatura brasileira contemporânea e estimulam reflexões sobre afetos, família e convivência.",
            destaque: true,
            obras: [20],
            temas: ["Maternidade", "Família", "Afeto", "Culpa", "Relações humanas"]
        },
        {
            id: 17,
            nome: "Beatriz Serrano",
            imagem: "../imgs/escritores/beatriz-serrano.jpg",
            origem: "Espanha",
            categoria: "literatura-contemporanea",
            descricao: "Escritora e comunicadora contemporânea que aborda, com humor, as inquietações da vida moderna.",
            periodo: "Contemporânea",
            frase: "O cotidiano também pode revelar questões importantes sobre a sociedade.",
            biografia: "Beatriz Serrano é escritora e comunicadora espanhola. Sua obra Descontente apresenta reflexões sobre a vida moderna, as expectativas sociais e as inquietações de jovens adultos diante da rotina e das relações contemporâneas.",
            estilo: "Sua escrita utiliza humor, ironia e observação do cotidiano para abordar frustrações, expectativas e comportamentos da sociedade atual.",
            contexto: "Sua produção dialoga com debates contemporâneos sobre trabalho, juventude, expectativas pessoais e os desafios da vida moderna.",
            legado: "Sua obra contribui para a literatura contemporânea ao transformar experiências cotidianas em reflexões sobre a sociedade e os modos de vida atuais.",
            destaque: false,
            obras: [21],
            temas: ["Juventude", "Vida moderna", "Humor", "Sociedade", "Expectativas"]
        },
        {
            id: 18,
            nome: "Ana Maria Gonçalves",
            imagem: "../imgs/escritores/ana-maria-goncalves.jpg",
            origem: "Ibiá, Minas Gerais, Brasil",
            categoria: "literatura-negra",
            descricao: "Escritora brasileira reconhecida por sua contribuição à literatura afro-brasileira e pela valorização da memória negra.",
            periodo: "Contemporânea",
            frase: "A memória também é uma forma de resistência.",
            biografia: "Ana Maria Gonçalves é escritora brasileira e autora de Um Defeito de Cor, romance que acompanha a trajetória de uma mulher africana e aborda aspectos da história da população negra no Brasil. Sua produção destaca memória, ancestralidade e experiências frequentemente pouco representadas na narrativa histórica nacional.",
            estilo: "Sua escrita combina pesquisa histórica, ficção, memória e construção de personagens complexos. Apresenta atenção às experiências de mulheres negras e às marcas da escravidão.",
            contexto: "Sua produção dialoga com a valorização da história afro-brasileira e com a ampliação da presença de escritoras negras na literatura nacional.",
            legado: "Um Defeito de Cor tornou-se uma obra de grande relevância para a literatura afro-brasileira, contribuindo para discussões sobre memória, ancestralidade e história.",
            destaque: true,
            obras: [22],
            temas: ["Ancestralidade", "Memória", "Escravidão", "Identidade", "Literatura afro-brasileira"]
        },
        {
            id: 19,
            nome: "Lela Brandão",
            imagem: "../imgs/escritores/lela-brandao.jpg",
            origem: "Brasil",
            categoria: "literatura-contemporanea",
            descricao: "Autora contemporânea que desenvolve reflexões sobre corpo, autoconhecimento e experiências da vida moderna.",
            periodo: "Contemporânea",
            frase: "Escutar a si mesmo também faz parte de compreender o mundo.",
            biografia: "Lela Brandão é autora e criadora de conteúdo brasileira. Em Vertigem, parte de experiências pessoais para refletir sobre exaustão, ansiedade, corpo e a relação das pessoas com a rotina contemporânea.",
            estilo: "Sua escrita combina relato pessoal, reflexão e observação do cotidiano, aproximando temas individuais de questões sociais e culturais.",
            contexto: "Sua produção dialoga com debates atuais sobre saúde emocional, produtividade, autoconhecimento e os efeitos de uma rotina acelerada.",
            legado: "Contribui para ampliar conversas sobre a experiência contemporânea e sobre a importância de reconhecer limites e cuidar da relação consigo mesmo.",
            destaque: true,
            obras: [23],
            temas: ["Autoconhecimento", "Corpo", "Vida moderna", "Saúde emocional", "Cotidiano"]
        },
        {
            id: 20,
            nome: "Itamar Xavier de Camargo",
            imagem: "../imgs/escritores/itamar-xavier.jpg",
            origem: "Brasil",
            categoria: "literatura-contemporanea",
            descricao: "Autor de uma narrativa autobiográfica sobre educação, leitura e transformação pessoal.",
            periodo: "Contemporâneo",
            frase: "O acesso à educação e à leitura pode abrir novos caminhos.",
            biografia: "Itamar Xavier de Camargo é autor de A Verdade que Liberta, obra que apresenta aspectos de sua trajetória pessoal e reflexões sobre educação, leitura, fé e transformação. Seu relato aborda experiências de exclusão social e a busca por novas oportunidades.",
            estilo: "Sua escrita aproxima relato autobiográfico e reflexão pessoal, destacando experiências vividas e aprendizados construídos ao longo de sua trajetória.",
            contexto: "A obra dialoga com discussões sobre desigualdade, acesso à educação, reinserção social e oportunidades de transformação por meio do conhecimento.",
            legado: "Sua narrativa contribui para debates sobre educação, leitura e possibilidades de reconstrução de trajetórias pessoais.",
            destaque: false,
            obras: [24],
            temas: ["Educação", "Leitura", "Transformação social", "Fé", "Superação"]
        }
    ],
    
    /* ============================================
       CULTURA
       Será preenchido posteriormente.
       ============================================ */

    cultura: []
};

/* ============================================
   CLICKBOOK — FICHAS TÉCNICAS DAS OBRAS
   Editora, número de páginas e ISBN
   ============================================ */

const fichasTecnicas = {
    1: {
        editora: "Companhia das Letras",
        paginas: 104,
        isbn: "9788535933581"
    },

    2: {
        editora: "Companhia das Letras",
        paginas: 768,
        isbn: "9788535926200"
    },

    3: {
        editora: "Valer",
        paginas: 304,
        isbn: "9786555852240"
    },

    4: {
        editora: "CEFET-MG (LED)",
        paginas: 249,
        isbn: "9786587948447"
    },

    5: {
        editora: "Antofágica",
        paginas: 384,
        isbn: "9786580210787"
    },

    6: {
        editora: "Editora do Brasil",
        paginas: 112,
        isbn: "9788510096683"
    },

    7: {
        editora: "SESI-SP Editora",
        paginas: 928,
        isbn: "9788550403854"
    },

    8: {
        editora: "Tordesilhas",
        paginas: 224,
        isbn: "9786555682762"
    },

    9: {
        editora: "Planeta",
        paginas: 240,
        isbn: "9788542231960"
    },

    10: {
        editora: "L&PM",
        paginas: 390,
        isbn: "9788525408280"
    },

    11: {
        editora: "Companhia das Letras",
        paginas: 240,
        isbn: "9788535935905"
    },

    12: {
        editora: "Companhia das Letras",
        paginas: 144,
        isbn: "9788535934311"
    },

    13: {
        editora: "Typographia da Reforma",
        paginas: 474,
        isbn: "Não localizado"
    },

    14: {
        editora: "Nova Livraria Internacional",
        paginas: 578,
        isbn: "Não localizado"
    },

    15: {
        editora: "IPHAN",
        paginas: 36,
        isbn: "Não localizado"
    },

    16: {
        editora: "IPHAN",
        paginas: 213,
        isbn: "9788573340419"
    },

    17: {
        editora: "Zahar",
        paginas: 336,
        isbn: "9786584952188"
    },

    18: {
        editora: "Martin Claret",
        paginas: 268,
        isbn: "9788544000281"
    },

    19: {
        editora: "Companhia das Letras",
        paginas: 208,
        isbn: "9786559215706"
    },

    20: {
        editora: "Record",
        paginas: 280,
        isbn: "9788501926944"
    },

    21: {
        editora: "Record",
        paginas: 256,
        isbn: "9788501925039"
    },

    22: {
        editora: "Record",
        paginas: 952,
        isbn: "9788501071750"
    },

    23: {
        editora: "Sextante",
        paginas: 240,
        isbn: "9788543112213"
    },

    24: {
        editora: "All Print",
        paginas: 145,
        isbn: "Não localizado"
    }
};

/* Adiciona as fichas técnicas às obras */
window.CLICKBOOK_DADOS.obras.forEach((obra) => {
    const ficha = fichasTecnicas[obra.id];

    if (ficha) {
        Object.assign(obra, ficha);
    }
});


/* ============================================
   CONECTAR COMPLEMENTOS ÀS OBRAS
   ============================================ */

window.CLICKBOOK_DADOS.obras.forEach((obra) => {
    const complemento =
        window.CLICKBOOK_DADOS.complementosObras[obra.id];

    if (complemento) {
        Object.assign(obra, complemento);
    }
});
