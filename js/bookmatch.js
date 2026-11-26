
// ============================================
// CLICKBOOK — BOOKMATCH
// Quiz de personalidade literária
// 20 perguntas | 15 perfis
// Arquivo: js/bookmatch.js
// ============================================

document.addEventListener("DOMContentLoaded", iniciarBookMatch);

// --------------------------------------------
// CONFIGURAÇÕES
// --------------------------------------------

const BOOKMATCH_CHAVE_RESULTADO = "clickbook-bookmatch";
const BOOKMATCH_CHAVE_RESPOSTAS = "clickbook-bookmatch-respostas";

const TOTAL_PERGUNTAS = 20;
const TOTAL_ETAPAS = 4;

// --------------------------------------------
// ESTADO DO QUIZ
// --------------------------------------------

let perguntaAtual = 0;
let respostasQuiz = [];
let pontuacaoPerfis = {};
let quizFinalizado = false;

// --------------------------------------------
// CONTROLE DO GATO
// --------------------------------------------

let gatoIntervaloDigitacao = null;
let gatoIntervaloOcioso = null;

let gatoEstaFalando = false;
let gatoImagemFechadaAtual = 1;
let gatoImagemAbertaAtual = 1;

let gatoFalaPendente = null;
let gatoHistoricoFalas = [];

const GATO_TEMPO_DIGITACAO = 30;
const GATO_TEMPO_OCIOSO = 3000;
const GATO_LIMITE_HISTORICO = 8;

// --------------------------------------------
// PERFIS LITERÁRIOS
// --------------------------------------------

const perfisLiterarios = {

    aventureiro: {
        nome: "Explorador de Mundos",
        emoji: "🧭",
        descricao: "Você tem curiosidade pelo desconhecido. Gosta de descobrir lugares, culturas e possibilidades diferentes. Para você, cada livro é uma oportunidade de explorar um novo universo.",
        caracteristicas: ["Curiosidade", "Descobertas", "Liberdade"],
        generos: ["Aventura", "Fantasia", "Literatura indígena"],
        temas: ["Natureza", "Viagens", "Descobertas", "Culturas diferentes"]
    },

    romantico: {
        nome: "Coração entre Páginas",
        emoji: "💌",
        descricao: "Você se conecta com histórias humanas e personagens que despertam sentimentos. Valoriza relações, memórias e narrativas capazes de permanecer na sua cabeça mesmo depois da última página.",
        caracteristicas: ["Empatia", "Sensibilidade", "Conexões humanas"],
        generos: ["Romance brasileiro", "Literatura contemporânea"],
        temas: ["Amor", "Família", "Afeto", "Maternidade", "Relações humanas"]
    },

    detetive: {
        nome: "Detetive das Entrelinhas",
        emoji: "🔎",
        descricao: "Você observa os detalhes, procura pistas e gosta de compreender aquilo que não está explícito. Uma boa história precisa despertar sua curiosidade e deixar perguntas pelo caminho.",
        caracteristicas: ["Observação", "Raciocínio", "Investigação"],
        generos: ["Suspense", "Mistério", "Romance brasileiro"],
        temas: ["Mistério", "Segredos", "Psicologia", "Identidade"]
    },

    filosofico: {
        nome: "Pensador das Entrelinhas",
        emoji: "🌿",
        descricao: "Você gosta de leituras que provocam perguntas sobre a existência, a sociedade e nossa relação com o mundo. Para você, um livro também pode ser uma ferramenta de transformação.",
        caracteristicas: ["Reflexão", "Pensamento crítico", "Questionamento"],
        generos: ["Literatura e história", "Literatura contemporânea"],
        temas: ["Natureza", "Sociedade", "Existência", "Humanidade"]
    },

    historiador: {
        nome: "Guardião da Memória",
        emoji: "🏺",
        descricao: "Você se interessa pelas experiências que atravessam gerações. Gosta de conhecer acontecimentos, tradições e personagens que ajudam a compreender a formação da sociedade.",
        caracteristicas: ["Memória", "Pesquisa", "Conhecimento histórico"],
        generos: ["Literatura e história", "Biografia", "Patrimônio cultural"],
        temas: ["Memória", "História do Brasil", "Patrimônio cultural", "Tradição oral"]
    },

    realista: {
        nome: "Observador da Realidade",
        emoji: "🏙️",
        descricao: "Você gosta de histórias que retratam a sociedade e suas contradições. Valoriza narrativas que dão visibilidade às experiências humanas e ajudam a enxergar problemas do cotidiano.",
        caracteristicas: ["Consciência social", "Observação", "Senso crítico"],
        generos: ["Naturalismo", "Pré-modernismo", "Literatura marginal"],
        temas: ["Desigualdade", "Racismo", "Periferia", "Política", "Sociedade"]
    },

    poeta: {
        nome: "Alma de Poeta",
        emoji: "🪶",
        descricao: "Você encontra beleza nos detalhes, nas palavras e nos pequenos acontecimentos. Gosta de expressões criativas e de histórias que despertam sentimentos e interpretações.",
        caracteristicas: ["Criatividade", "Sensibilidade artística", "Expressividade"],
        generos: ["Poesia", "Literatura contemporânea"],
        temas: ["Arte", "Sentimentos", "Natureza", "Memória"]
    },

    estrategista: {
        nome: "Mente Estratégica",
        emoji: "♟️",
        descricao: "Você gosta de analisar situações, compreender motivações e observar as consequências das escolhas. Personagens complexos e conflitos sociais despertam seu interesse.",
        caracteristicas: ["Análise", "Planejamento", "Interpretação"],
        generos: ["Pré-modernismo", "Naturalismo", "Literatura e história"],
        temas: ["Poder", "Escolhas", "Ética", "Política", "Comportamento humano"]
    },

    cultural: {
        nome: "Raiz e Horizonte",
        emoji: "🌎",
        descricao: "Você tem interesse pela diversidade de povos, identidades e tradições. Acredita que conhecer outras perspectivas é uma maneira de ampliar a compreensão sobre o mundo.",
        caracteristicas: ["Diversidade", "Respeito cultural", "Aprendizado"],
        generos: ["Literatura indígena", "Cultura popular", "Patrimônio cultural"],
        temas: ["Povos indígenas", "Afro-brasilidade", "Tradição oral", "Patrimônio cultural"]
    },

    sonhador: {
        nome: "Sonhador de Possibilidades",
        emoji: "✨",
        descricao: "Sua imaginação está sempre criando caminhos diferentes. Você gosta de ideias originais, possibilidades inesperadas e histórias que desafiam os limites do cotidiano.",
        caracteristicas: ["Imaginação", "Originalidade", "Criatividade"],
        generos: ["Fantasia", "Ficção científica", "Contos"],
        temas: ["Possibilidades", "Transformação", "Descobertas", "Universos imaginários"]
    },

    ancestral: {
        nome: "Vozes da Ancestralidade",
        emoji: "🌳",
        descricao: "Você valoriza as raízes, os conhecimentos transmitidos entre gerações e as histórias que preservam a identidade dos povos. Para você, memória também é uma forma de resistência.",
        caracteristicas: ["Ancestralidade", "Identidade", "Valorização das raízes"],
        generos: ["Literatura indígena", "Literatura afro-brasileira", "Mitologia indígena"],
        temas: ["Ancestralidade", "Memória", "Povos indígenas", "Escravidão", "Tradição oral"]
    },

    questionador: {
        nome: "Voz Inquieta",
        emoji: "💡",
        descricao: "Você não costuma aceitar as coisas simplesmente como são apresentadas. Gosta de questionar padrões, refletir sobre injustiças e encontrar novas maneiras de interpretar a realidade.",
        caracteristicas: ["Inquietação", "Questionamento", "Pensamento independente"],
        generos: ["Literatura marginal", "Literatura contemporânea", "Pré-modernismo"],
        temas: ["Desigualdade", "Identidade", "Sociedade", "Transformação social"]
    },

    humanista: {
        nome: "Leitor de Humanidades",
        emoji: "🤝",
        descricao: "Você se interessa pelas pessoas, suas histórias e seus desafios. Gosta de compreender diferentes realidades e acredita que a literatura pode aproximar experiências.",
        caracteristicas: ["Empatia", "Compreensão", "Solidariedade"],
        generos: ["Romance brasileiro", "Biografia", "Literatura contemporânea"],
        temas: ["Relações humanas", "Família", "Desigualdade", "Afeto", "Sociedade"]
    },

    observador: {
        nome: "Olhar de Cronista",
        emoji: "📷",
        descricao: "Você encontra histórias nas situações mais comuns. Repara nos detalhes do cotidiano e gosta de narrativas que transformam experiências simples em reflexões interessantes.",
        caracteristicas: ["Atenção", "Percepção", "Sensibilidade cotidiana"],
        generos: ["Crônica", "Literatura contemporânea", "Pré-modernismo"],
        temas: ["Vida cotidiana", "Sociedade", "Memória", "Identidade"]
    },

    experimental: {
        nome: "Espírito Inventivo",
        emoji: "🎨",
        descricao: "Você gosta de experimentar novas formas de expressão. Tem curiosidade por linguagens, formatos e ideias que fogem do convencional e ampliam as possibilidades da literatura.",
        caracteristicas: ["Experimentação", "Originalidade", "Expressão artística"],
        generos: ["Modernismo", "Literatura contemporânea", "Poesia"],
        temas: ["Arte", "Linguagem", "Identidade", "Criatividade", "Transformação"]
    }
};

// --------------------------------------------
// BANCO DE PERGUNTAS
// 20 PERGUNTAS | 4 ETAPAS
// --------------------------------------------

const perguntasBookMatch = [

    // ETAPA 1 — SEUS GOSTOS

    {
        etapa: "Seus gostos",
        pergunta: "O que mais desperta sua vontade de começar um livro?",
        descricao: "Pense no tipo de história que chama sua atenção.",
        opcoes: [
            { texto: "Um universo novo, cheio de descobertas", perfil: "aventureiro" },
            { texto: "Uma história humana e emocionante", perfil: "romantico" },
            { texto: "Um mistério que precisa ser desvendado", perfil: "detetive" },
            { texto: "Uma ideia que faz questionar o mundo", perfil: "filosofico" }
        ]
    },

    {
        etapa: "Seus gostos",
        pergunta: "Qual assunto você exploraria por horas?",
        descricao: "Escolha aquilo que mais desperta sua curiosidade.",
        opcoes: [
            { texto: "Histórias de povos e civilizações", perfil: "historiador" },
            { texto: "Problemas e transformações da sociedade", perfil: "realista" },
            { texto: "Arte, poesia e formas de expressão", perfil: "poeta" },
            { texto: "Comportamento e decisões humanas", perfil: "estrategista" }
        ]
    },

    {
        etapa: "Seus gostos",
        pergunta: "Qual história parece mais interessante?",
        descricao: "Imagine que você precisa escolher uma leitura agora.",
        opcoes: [
            { texto: "Uma viagem por culturas diferentes", perfil: "cultural" },
            { texto: "Uma aventura que desafia a imaginação", perfil: "sonhador" },
            { texto: "A memória de gerações de uma família", perfil: "ancestral" },
            { texto: "Uma narrativa que questiona as regras sociais", perfil: "questionador" }
        ]
    },

    {
        etapa: "Seus gostos",
        pergunta: "O que torna uma leitura especial para você?",
        descricao: "Pense no que faz uma história permanecer na memória.",
        opcoes: [
            { texto: "Entender melhor as experiências humanas", perfil: "humanista" },
            { texto: "Encontrar significado nos detalhes cotidianos", perfil: "observador" },
            { texto: "Conhecer uma linguagem diferente e criativa", perfil: "experimental" },
            { texto: "Descobrir algo que nunca imaginei", perfil: "aventureiro" }
        ]
    },

    {
        etapa: "Seus gostos",
        pergunta: "Qual personagem mais chama sua atenção?",
        descricao: "Escolha o tipo de personagem que você gostaria de acompanhar.",
        opcoes: [
            { texto: "Alguém que vive conflitos emocionais", perfil: "romantico" },
            { texto: "Alguém que investiga acontecimentos estranhos", perfil: "detetive" },
            { texto: "Alguém que luta contra injustiças", perfil: "questionador" },
            { texto: "Alguém que preserva a história de seu povo", perfil: "ancestral" }
        ]
    },

    // ETAPA 2 — SUA PERSONALIDADE

    {
        etapa: "Sua personalidade",
        pergunta: "Quando surge um problema, você costuma...",
        descricao: "Não existe resposta certa. Escolha sua reação mais comum.",
        opcoes: [
            { texto: "Procurar diferentes caminhos para resolver", perfil: "aventureiro" },
            { texto: "Considerar como todos estão se sentindo", perfil: "humanista" },
            { texto: "Investigar antes de tomar uma decisão", perfil: "detetive" },
            { texto: "Analisar causas e consequências", perfil: "estrategista" }
        ]
    },

    {
        etapa: "Sua personalidade",
        pergunta: "O que as pessoas costumam notar em você?",
        descricao: "Pense em uma característica que representa seu jeito.",
        opcoes: [
            { texto: "Minha imaginação e criatividade", perfil: "sonhador" },
            { texto: "Minha atenção aos pequenos detalhes", perfil: "observador" },
            { texto: "Minha facilidade para questionar ideias", perfil: "questionador" },
            { texto: "Meu interesse por culturas e histórias", perfil: "cultural" }
        ]
    },

    {
        etapa: "Sua personalidade",
        pergunta: "Em uma conversa, você prefere...",
        descricao: "Qual tipo de assunto prende mais sua atenção?",
        opcoes: [
            { texto: "Conversar sobre sentimentos e experiências", perfil: "romantico" },
            { texto: "Debater ideias e questões difíceis", perfil: "filosofico" },
            { texto: "Conhecer acontecimentos do passado", perfil: "historiador" },
            { texto: "Inventar possibilidades e ideias diferentes", perfil: "experimental" }
        ]
    },

    {
        etapa: "Sua personalidade",
        pergunta: "Qual frase combina mais com sua maneira de pensar?",
        descricao: "Escolha a ideia que mais representa sua visão.",
        opcoes: [
            { texto: "Toda história merece ser lembrada", perfil: "ancestral" },
            { texto: "O mundo pode ser transformado", perfil: "questionador" },
            { texto: "Cada pessoa tem uma realidade diferente", perfil: "humanista" },
            { texto: "O cotidiano esconde histórias interessantes", perfil: "observador" }
        ]
    },

    {
        etapa: "Sua personalidade",
        pergunta: "O que você gostaria de desenvolver?",
        descricao: "Imagine uma habilidade que gostaria de fortalecer.",
        opcoes: [
            { texto: "Minha capacidade de criar e imaginar", perfil: "sonhador" },
            { texto: "Meu pensamento crítico", perfil: "filosofico" },
            { texto: "Meu conhecimento histórico e cultural", perfil: "historiador" },
            { texto: "Minha expressão artística", perfil: "poeta" }
        ]
    },

    // ETAPA 3 — SEU UNIVERSO IDEAL

    {
        etapa: "Seu universo ideal",
        pergunta: "Se pudesse entrar em um livro, escolheria...",
        descricao: "Imagine um lugar onde você pudesse viver uma história.",
        opcoes: [
            { texto: "Uma terra desconhecida e cheia de aventuras", perfil: "aventureiro" },
            { texto: "Uma cidade com personagens e histórias marcantes", perfil: "realista" },
            { texto: "Uma biblioteca repleta de documentos antigos", perfil: "historiador" },
            { texto: "Um mundo onde as regras são completamente diferentes", perfil: "experimental" }
        ]
    },

    {
        etapa: "Seu universo ideal",
        pergunta: "Qual lugar mais inspira você?",
        descricao: "Escolha o cenário que gostaria de conhecer.",
        opcoes: [
            { texto: "Uma floresta cheia de mistérios", perfil: "sonhador" },
            { texto: "Uma comunidade cheia de tradições", perfil: "cultural" },
            { texto: "Uma cidade movimentada e cheia de contrastes", perfil: "observador" },
            { texto: "Um lugar tranquilo para refletir", perfil: "filosofico" }
        ]
    },

    {
        etapa: "Seu universo ideal",
        pergunta: "Que descoberta seria mais fascinante?",
        descricao: "Pense na descoberta que mais despertaria sua curiosidade.",
        opcoes: [
            { texto: "Uma carta que revela uma memória esquecida", perfil: "ancestral" },
            { texto: "Uma verdade escondida durante anos", perfil: "detetive" },
            { texto: "Uma nova maneira de enxergar a sociedade", perfil: "questionador" },
            { texto: "Uma expressão artística nunca vista", perfil: "experimental" }
        ]
    },

    {
        etapa: "Seu universo ideal",
        pergunta: "Qual tema mereceria um livro inteiro?",
        descricao: "Escolha o tema que você gostaria de explorar profundamente.",
        opcoes: [
            { texto: "As relações e os sentimentos humanos", perfil: "romantico" },
            { texto: "A história e a identidade dos povos", perfil: "historiador" },
            { texto: "As desigualdades e os desafios sociais", perfil: "realista" },
            { texto: "A beleza escondida nas palavras", perfil: "poeta" }
        ]
    },

    {
        etapa: "Seu universo ideal",
        pergunta: "Qual final mais agradaria você?",
        descricao: "Imagine como gostaria de terminar uma grande história.",
        opcoes: [
            { texto: "Uma descoberta inesperada", perfil: "detetive" },
            { texto: "Um desfecho emocionante", perfil: "humanista" },
            { texto: "Uma conclusão que deixa perguntas", perfil: "filosofico" },
            { texto: "Um final completamente surpreendente", perfil: "sonhador" }
        ]
    },

    // ETAPA 4 — SUA JORNADA DE LEITURA

    {
        etapa: "Sua jornada de leitura",
        pergunta: "Quando começa um livro, você costuma...",
        descricao: "Pense no seu comportamento durante uma leitura.",
        opcoes: [
            { texto: "Ler para descobrir o que vem depois", perfil: "aventureiro" },
            { texto: "Parar para apreciar frases marcantes", perfil: "poeta" },
            { texto: "Tentar antecipar os acontecimentos", perfil: "detetive" },
            { texto: "Refletir sobre as ideias apresentadas", perfil: "filosofico" }
        ]
    },

    {
        etapa: "Sua jornada de leitura",
        pergunta: "Como você escolhe sua próxima leitura?",
        descricao: "Qual característica mais influencia sua escolha?",
        opcoes: [
            { texto: "A sinopse e os sentimentos que ela desperta", perfil: "romantico" },
            { texto: "O assunto histórico ou cultural", perfil: "cultural" },
            { texto: "O tema social abordado pela obra", perfil: "realista" },
            { texto: "A originalidade da proposta", perfil: "experimental" }
        ]
    },

    {
        etapa: "Sua jornada de leitura",
        pergunta: "Depois de terminar um livro, você costuma...",
        descricao: "O que mais combina com seu comportamento?",
        opcoes: [
            { texto: "Pesquisar o contexto histórico da obra", perfil: "historiador" },
            { texto: "Pensar nas escolhas dos personagens", perfil: "estrategista" },
            { texto: "Conversar sobre o que a história despertou", perfil: "humanista" },
            { texto: "Imaginar outros caminhos para a narrativa", perfil: "sonhador" }
        ]
    },

    {
        etapa: "Sua jornada de leitura",
        pergunta: "O que você mais gostaria de encontrar no ClickBook?",
        descricao: "Escolha o que mais gostaria de explorar na plataforma.",
        opcoes: [
            { texto: "Autores e culturas que ainda conheço pouco", perfil: "ancestral" },
            { texto: "Obras que provoquem reflexões", perfil: "questionador" },
            { texto: "Histórias sobre pessoas e cotidiano", perfil: "observador" },
            { texto: "Novas formas de expressão literária", perfil: "poeta" }
        ]
    },

    {
        etapa: "Sua jornada de leitura",
        pergunta: "Que conselho você daria para alguém começando a ler?",
        descricao: "Escolha a mensagem que gostaria de compartilhar.",
        opcoes: [
            { texto: "Explore histórias e lugares diferentes", perfil: "aventureiro" },
            { texto: "Leia aquilo que faz você sentir e refletir", perfil: "romantico" },
            { texto: "Conheça as histórias de diferentes povos", perfil: "cultural" },
            { texto: "Não tenha medo de experimentar algo novo", perfil: "experimental" }
        ]
    }
];

// --------------------------------------------
// INICIALIZAÇÃO
// --------------------------------------------

function iniciarBookMatch() {
    configurarEventos();

    pontuacaoPerfis = criarPontuacaoInicial();

    prepararImagensGato();
    iniciarAnimacaoOciosa();

    atualizarInformacoesApresentacao();

    const resultadoSalvo = carregarResultadoSalvo();

    if (resultadoSalvo) {
        respostasQuiz = resultadoSalvo.respostas || [];
        quizFinalizado = true;

        exibirResultado(resultadoSalvo);
        return;
    }

    const respostasSalvas = carregarRespostasTemporarias();

    if (respostasSalvas) {
        respostasQuiz = respostasSalvas.respostas;
        perguntaAtual = respostasSalvas.perguntaAtual;
    }

    atualizarMascote("inicio");
}

// --------------------------------------------
// EVENTOS
// --------------------------------------------

function configurarEventos() {
    const iniciar = document.querySelector("#iniciar-quiz");
    const sair = document.querySelector("#sair-quiz");
    const anterior = document.querySelector("#pergunta-anterior");
    const proximo = document.querySelector("#proxima-pergunta");
    const refazer = document.querySelector("#refazer-quiz");

    iniciar?.addEventListener("click", iniciarQuiz);

    sair?.addEventListener("click", evento => {
        evento.preventDefault();
        sairDoQuiz();
    });

    anterior?.addEventListener("click", perguntaAnterior);
    proximo?.addEventListener("click", proximaPergunta);
    refazer?.addEventListener("click", reiniciarQuiz);

    document.querySelector("#quiz-opcoes")?.addEventListener("click", evento => {
        const opcao = evento.target.closest(".bookmatch-opcao");

        if (!opcao) return;

        selecionarResposta(Number(opcao.dataset.opcao));
    });

    document.addEventListener("keydown", evento => {
        const quiz = document.querySelector("#bookmatch-quiz");

        if (!quiz || quiz.hidden || quizFinalizado) return;

        if (evento.key === "ArrowLeft") {
            perguntaAnterior();
        }

        if (evento.key === "ArrowRight") {
            if (document.activeElement?.tagName === "BUTTON") return;

            proximaPergunta();
        }
    });
}

function atualizarInformacoesApresentacao() {
    const informacoes = document.querySelectorAll(
        ".bookmatch-informacoes strong"
    );

    if (informacoes.length >= 3) {
        informacoes[0].textContent = TOTAL_PERGUNTAS;
        informacoes[1].textContent = TOTAL_ETAPAS;
        informacoes[2].textContent = Object.keys(perfisLiterarios).length;
    }

    const introducao = document.querySelector(".bookmatch-hero-texto");

    if (introducao) {
        const observacao = introducao.querySelector(".bookmatch-observacao");

        if (observacao) {
            observacao.textContent =
                "São 20 perguntas rápidas e 15 perfis possíveis. Escolha o que mais combina com você.";
        }
    }
}

// --------------------------------------------
// COMEÇAR, SAIR E REINICIAR
// --------------------------------------------

function iniciarQuiz() {
    const resultadoSalvo = carregarResultadoSalvo();

    if (resultadoSalvo) {
        localStorage.removeItem(BOOKMATCH_CHAVE_RESULTADO);
    }

    const quiz = document.querySelector("#bookmatch-quiz");

    document.querySelector(".bookmatch-hero")?.setAttribute("hidden", "");
    document.querySelector(".bookmatch-introducao")?.setAttribute("hidden", "");
    document.querySelector("#bookmatch-resultado")?.setAttribute("hidden", "");

    if (quiz) quiz.hidden = false;

    quizFinalizado = false;

    if (!respostasQuiz.length) {
        perguntaAtual = 0;
        respostasQuiz = [];
    }

    gatoHistoricoFalas = [];
    gatoFalaPendente = null;

    pontuacaoPerfis = criarPontuacaoInicial();

    renderizarPergunta();

    atualizarMascote("inicio");

    quiz?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function sairDoQuiz() {
    const quiz = document.querySelector("#bookmatch-quiz");

    if (quiz) quiz.hidden = true;

    document.querySelector(".bookmatch-hero")?.removeAttribute("hidden");
    document.querySelector(".bookmatch-introducao")?.removeAttribute("hidden");
    document.querySelector("#bookmatch-resultado")?.setAttribute("hidden", "");

    atualizarMascote("sair");

    document.querySelector(".bookmatch-hero")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function reiniciarQuiz() {
    localStorage.removeItem(BOOKMATCH_CHAVE_RESULTADO);
    localStorage.removeItem(BOOKMATCH_CHAVE_RESPOSTAS);

    perguntaAtual = 0;
    respostasQuiz = [];
    quizFinalizado = false;
    pontuacaoPerfis = criarPontuacaoInicial();

    gatoHistoricoFalas = [];
    gatoFalaPendente = null;

    iniciarQuiz();
}

// --------------------------------------------
// PONTUAÇÃO
// --------------------------------------------

function criarPontuacaoInicial() {
    const pontuacao = {};

    Object.keys(perfisLiterarios).forEach(perfil => {
        pontuacao[perfil] = 0;
    });

    return pontuacao;
}

// --------------------------------------------
// RENDERIZAR PERGUNTA
// --------------------------------------------

function renderizarPergunta() {
    const pergunta = perguntasBookMatch[perguntaAtual];

    if (!pergunta) {
        finalizarQuiz();
        return;
    }

    const titulo = document.querySelector("#quiz-pergunta");
    const descricao = document.querySelector("#quiz-descricao");
    const categoria = document.querySelector("#quiz-categoria");
    const opcoesContainer = document.querySelector("#quiz-opcoes");

    if (!titulo || !opcoesContainer) return;

    titulo.textContent = pergunta.pergunta;

    if (descricao) descricao.textContent = pergunta.descricao;
    if (categoria) categoria.textContent = pergunta.etapa;

    const numero = perguntaAtual + 1;
    const porcentagem = Math.round((numero / TOTAL_PERGUNTAS) * 100);
    const etapaAtual = Math.floor(perguntaAtual / 5) + 1;

    const progressoTexto = document.querySelector("#quiz-progresso-texto");
    const progressoPercentual = document.querySelector("#quiz-progresso-percentual");
    const progressoTrilho = document.querySelector("#quiz-progresso");
    const progressoBarra = document.querySelector("#quiz-barra");
    const etapaTexto = document.querySelector("#quiz-etapa");

    if (progressoTexto) {
        progressoTexto.textContent = `Pergunta ${numero} de ${TOTAL_PERGUNTAS}`;
    }

    if (progressoPercentual) {
        progressoPercentual.textContent = `${porcentagem}%`;
    }

    if (progressoTrilho) {
        progressoTrilho.setAttribute("aria-valuenow", numero);
        progressoTrilho.setAttribute("aria-valuemax", TOTAL_PERGUNTAS);
    }

    if (progressoBarra) {
        progressoBarra.style.width = `${porcentagem}%`;
    }

    if (etapaTexto) {
        etapaTexto.textContent = `Etapa ${etapaAtual} de ${TOTAL_ETAPAS}`;
    }

    opcoesContainer.innerHTML = pergunta.opcoes.map((opcao, indice) => {
        const selecionada = respostasQuiz[perguntaAtual] === indice;

        return `
            <button
                type="button"
                class="bookmatch-opcao ${selecionada ? "selecionado" : ""}"
                data-opcao="${indice}"
                aria-pressed="${selecionada}"
            >
                <span class="bookmatch-opcao-icone">
                    ${String.fromCharCode(65 + indice)}
                </span>

                <span class="bookmatch-opcao-texto">
                    <strong>${escaparTextoBookMatch(opcao.texto)}</strong>
                </span>
            </button>
        `;
    }).join("");

    atualizarAviso("");
    atualizarBotoesNavegacao();
}

// --------------------------------------------
// SELECIONAR RESPOSTA
// --------------------------------------------

function selecionarResposta(indice) {
    if (quizFinalizado) return;

    const pergunta = perguntasBookMatch[perguntaAtual];

    if (!pergunta || !pergunta.opcoes[indice]) return;

    const respostaAnterior = respostasQuiz[perguntaAtual];

    respostasQuiz[perguntaAtual] = indice;

    const opcoes = document.querySelectorAll(
        "#quiz-opcoes .bookmatch-opcao"
    );

    opcoes.forEach(opcao => {
        const selecionada = Number(opcao.dataset.opcao) === indice;

        opcao.classList.toggle("selecionado", selecionada);
        opcao.setAttribute("aria-pressed", String(selecionada));
    });

    salvarRespostasTemporarias();

    atualizarBotoesNavegacao();
    atualizarAviso("");

    atualizarMascote(
        "resposta",
        gerarFalaContextual(indice, respostaAnterior)
    );
}

// --------------------------------------------
// NAVEGAÇÃO
// --------------------------------------------

function atualizarBotoesNavegacao() {
    const anterior = document.querySelector("#pergunta-anterior");
    const proximo = document.querySelector("#proxima-pergunta");

    if (anterior) {
        anterior.disabled = perguntaAtual === 0;
    }

    if (proximo) {
        const temResposta =
            respostasQuiz[perguntaAtual] !== undefined &&
            respostasQuiz[perguntaAtual] !== null;

        proximo.disabled = !temResposta;

        proximo.textContent =
            perguntaAtual === TOTAL_PERGUNTAS - 1
                ? "Ver meu resultado"
                : "Próxima pergunta";
    }
}

function perguntaAnterior() {
    if (perguntaAtual <= 0 || quizFinalizado) return;

    perguntaAtual--;

    salvarRespostasTemporarias();
    renderizarPergunta();

    atualizarMascote("anterior");
}

function proximaPergunta() {
    if (respostasQuiz[perguntaAtual] === undefined) {
        atualizarAviso("Escolha uma alternativa para continuar.");

        atualizarMascote("sem-resposta");
        return;
    }

    if (perguntaAtual < TOTAL_PERGUNTAS - 1) {
        perguntaAtual++;

        salvarRespostasTemporarias();
        renderizarPergunta();

        atualizarMascote("proxima");
    } else {
        finalizarQuiz();
    }
}

// --------------------------------------------
// CALCULAR RESULTADO
// --------------------------------------------

function calcularResultado() {
    pontuacaoPerfis = criarPontuacaoInicial();

    respostasQuiz.forEach((indiceOpcao, indicePergunta) => {
        const pergunta = perguntasBookMatch[indicePergunta];

        if (!pergunta) return;

        const opcao = pergunta.opcoes[indiceOpcao];

        if (opcao && pontuacaoPerfis[opcao.perfil] !== undefined) {
            pontuacaoPerfis[opcao.perfil]++;
        }
    });

    const ranking = Object.entries(pontuacaoPerfis)
        .sort((a, b) => b[1] - a[1]);

    const perfilPrincipal = ranking[0]?.[0] || "aventureiro";

    const segundoPerfil = ranking.find(
        item => item[0] !== perfilPrincipal
    )?.[0] || perfilPrincipal;

   return {
    perfilPrincipal,
    segundoPerfil,

    perfilPrincipalDados: {
        ...perfisLiterarios[perfilPrincipal]
    },

    perfilSecundarioDados: {
        ...perfisLiterarios[segundoPerfil]
    },

    pontuacao: { ...pontuacaoPerfis },
    respostas: [...respostasQuiz],
    data: new Date().toISOString()
};
}

// --------------------------------------------
// FINALIZAR QUIZ
// --------------------------------------------

function finalizarQuiz() {
    const todasRespondidas = respostasQuiz.length === TOTAL_PERGUNTAS &&
        respostasQuiz.every(resposta =>
            Number.isInteger(resposta) && resposta >= 0 && resposta <= 3
        );

    if (!todasRespondidas) {
        atualizarAviso("Responda todas as perguntas antes de ver seu resultado.");
        return;
    }

    quizFinalizado = true;

    const resultado = calcularResultado();

    try {
        localStorage.setItem(
            BOOKMATCH_CHAVE_RESULTADO,
            JSON.stringify(resultado)
        );

        localStorage.setItem(
            BOOKMATCH_CHAVE_RESPOSTAS,
            JSON.stringify({
                perguntaAtual: TOTAL_PERGUNTAS - 1,
                respostas: respostasQuiz
            })
        );
    } catch (erro) {
        console.warn("Não foi possível salvar o resultado:", erro);
    }

    exibirResultado(resultado);
}

// --------------------------------------------
// EXIBIR RESULTADO
// --------------------------------------------

function exibirResultado(resultado) {
    const perfil = perfisLiterarios[resultado.perfilPrincipal];
    const perfilSecundario = perfisLiterarios[resultado.segundoPerfil];

    const quiz = document.querySelector("#bookmatch-quiz");
    const resultadoContainer = document.querySelector("#bookmatch-resultado");

    if (!perfil || !perfilSecundario || !resultadoContainer) return;

    document.querySelector(".bookmatch-hero")?.setAttribute("hidden", "");
    document.querySelector(".bookmatch-introducao")?.setAttribute("hidden", "");

    if (quiz) quiz.hidden = true;

    resultadoContainer.hidden = false;

    const titulo = document.querySelector("#resultado-titulo");
    const descricao = document.querySelector("#resultado-descricao");
    const ilustracao = document.querySelector("#resultado-ilustracao");
    const generos = document.querySelector("#resultado-generos");
    const temas = document.querySelector("#resultado-temas");
    const obrasContainer = document.querySelector("#resultado-obras");
    const semObras = document.querySelector("#resultado-sem-obras");

    if (titulo) titulo.textContent = perfil.nome;
    if (descricao) descricao.textContent = perfil.descricao;
    if (ilustracao) ilustracao.textContent = perfil.emoji;

    if (generos) {
        generos.innerHTML = perfil.generos.map(item =>
            `<span class="resultado-etiqueta">${escaparTextoBookMatch(item)}</span>`
        ).join("");
    }

    if (temas) {
        temas.innerHTML = perfil.temas.map(item =>
            `<span class="resultado-etiqueta">${escaparTextoBookMatch(item)}</span>`
        ).join("");
    }

    inserirInformacoesComplementares(perfil, perfilSecundario);

    const recomendacoes = gerarRecomendacoes(resultado);

    if (obrasContainer) {
        obrasContainer.innerHTML = recomendacoes
            .map(criarCardRecomendado)
            .join("");
    }

    if (semObras) {
        semObras.hidden = recomendacoes.length > 0;
    }

    atualizarMascote(
        "resultado",
        gerarFalaResultado(perfil, perfilSecundario, resultado)
    );

    resultadoContainer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function inserirInformacoesComplementares(perfil, perfilSecundario) {
    const cartao = document.querySelector(".resultado-perfil-conteudo");

    if (!cartao) return;

    cartao.querySelector(".bookmatch-caracteristicas")?.remove();

    const caracteristicas = document.createElement("div");
    caracteristicas.className = "bookmatch-caracteristicas";

    caracteristicas.innerHTML = perfil.caracteristicas.map(item =>
        `<span>${escaparTextoBookMatch(item)}</span>`
    ).join("");

    cartao.appendChild(caracteristicas);

    const resultadoPerfil = document.querySelector(".resultado-perfil");

    if (!resultadoPerfil) return;

    resultadoPerfil.parentElement
        ?.querySelector(".bookmatch-perfil-secundario")
        ?.remove();

    const secundario = document.createElement("section");
    secundario.className = "bookmatch-perfil-secundario";

    secundario.innerHTML = `
        <span class="sobretitulo">Seu lado complementar</span>
        <h3>${perfilSecundario.emoji} ${escaparTextoBookMatch(perfilSecundario.nome)}</h3>
        <p>${escaparTextoBookMatch(perfilSecundario.descricao)}</p>
    `;

    resultadoPerfil.insertAdjacentElement("afterend", secundario);
}

// --------------------------------------------
// RECOMENDAÇÕES DE OBRAS
// --------------------------------------------

function gerarRecomendacoes(resultado) {
    const obras = window.CLICKBOOK_DADOS?.obras || [];

    if (!obras.length) return [];

    const perfisParaUsar = [
        resultado.perfilPrincipal,
        resultado.segundoPerfil
    ];

    const temasBuscados = new Set();
    const categoriasBuscadas = new Set();

    perfisParaUsar.forEach(chave => {
        const perfil = perfisLiterarios[chave];

        if (!perfil) return;

        perfil.temas.forEach(tema => {
            temasBuscados.add(normalizarBookMatch(tema));
        });

        perfil.generos.forEach(genero => {
            categoriasBuscadas.add(normalizarBookMatch(genero));
        });
    });

    const recomendacoes = obras.map(obra => {
        let pontos = 0;

        const categoria = normalizarBookMatch(obra.categoria);
        const temasObra = (obra.temas || []).map(normalizarBookMatch);

        temasObra.forEach(tema => {
            temasBuscados.forEach(temaBuscado => {
                if (
                    tema === temaBuscado ||
                    tema.includes(temaBuscado) ||
                    temaBuscado.includes(tema)
                ) {
                    pontos += 3;
                }
            });
        });

        categoriasBuscadas.forEach(categoriaBuscada => {
            if (
                categoria &&
                (
                    categoria === categoriaBuscada ||
                    categoria.includes(categoriaBuscada) ||
                    categoriaBuscada.includes(categoria)
                )
            ) {
                pontos += 4;
            }
        });

        if (obra.destaque) pontos += 1;

        return {
            ...obra,
            pontos
        };
    });

    recomendacoes.sort((a, b) => b.pontos - a.pontos);

    const comAfinidade = recomendacoes.filter(obra => obra.pontos > 0);

    return (comAfinidade.length ? comAfinidade : recomendacoes).slice(0, 4);
}

function criarCardRecomendado(obra) {
    const capa = obra.capa
        ? `
            <img
                src="${escaparTextoBookMatch(obra.capa)}"
                alt="Capa de ${escaparTextoBookMatch(obra.titulo)}"
                loading="lazy"
            >
        `
        : `
            <div class="bookmatch-livro-sem-capa" aria-hidden="true">
                📖
            </div>
        `;

    return `
        <article class="bookmatch-livro-card">
            <a
                href="obra.html?id=${encodeURIComponent(obra.id)}"
                class="bookmatch-livro-capa"
                aria-label="Ver ${escaparTextoBookMatch(obra.titulo)}"
            >
                ${capa}
            </a>

            <div class="bookmatch-livro-info">
                <span>${escaparTextoBookMatch(obra.categoria || "Literatura")}</span>

                <h3>
                    <a href="obra.html?id=${encodeURIComponent(obra.id)}">
                        ${escaparTextoBookMatch(obra.titulo)}
                    </a>
                </h3>

                <p>${escaparTextoBookMatch(obra.autor)}</p>
            </div>
        </article>
    `;
}

// ============================================
// GATO BIBLIOTECÁRIO
// ============================================

// --------------------------------------------
// PREPARAR E CARREGAR IMAGENS
// --------------------------------------------

function prepararImagensGato() {
    const avatar = document.querySelector("#gato-avatar");

    if (!avatar) return;

    const imagens = [
        avatar.getAttribute("data-fechada-1"),
        avatar.getAttribute("data-fechada-2"),
        avatar.getAttribute("data-aberta-1"),
        avatar.getAttribute("data-aberta-2")
    ];

    imagens.forEach(caminho => {
        if (!caminho) return;

        const imagem = new Image();
        imagem.src = caminho;
    });

    gatoImagemFechadaAtual = 1;
    gatoImagemAbertaAtual = 1;

    avatar.src = avatar.getAttribute("data-fechada-1");
    avatar.alt = "Gato Bibliotecário";
}
// --------------------------------------------
// ESCOLHER IMAGEM DO GATO
// --------------------------------------------

function trocarImagemGato(tipo) {
    const avatar = document.querySelector("#gato-avatar");

    if (!avatar) return;

    if (tipo === "aberta") {
        gatoImagemAbertaAtual = gatoImagemAbertaAtual === 1 ? 2 : 1;

        avatar.src = gatoImagemAbertaAtual === 1
            ? avatar.getAttribute("data-aberta-1")
            : avatar.getAttribute("data-aberta-2");

        avatar.alt = "Gato Bibliotecário falando";

        return;
    }

    if (tipo === "fechada") {
        gatoImagemFechadaAtual = gatoImagemFechadaAtual === 1 ? 2 : 1;

        avatar.src = gatoImagemFechadaAtual === 1
            ? avatar.getAttribute("data-fechada-1")
            : avatar.getAttribute("data-fechada-2");

        avatar.alt = "Gato Bibliotecário";
    }
}
// --------------------------------------------
// ANIMAÇÃO OCIOSA
// --------------------------------------------

function iniciarAnimacaoOciosa() {
    const avatar = document.querySelector("#gato-avatar");

    if (!avatar || gatoEstaFalando) return;

    clearInterval(gatoIntervaloOcioso);

    gatoIntervaloOcioso = setInterval(() => {
        if (gatoEstaFalando) return;

        trocarImagemGato("fechada");

    }, GATO_TEMPO_OCIOSO);
}

// --------------------------------------------
// ATUALIZAR MASCOTE
// --------------------------------------------

function atualizarMascote(momento = "pergunta", mensagemPersonalizada = null) {
    const mascote = document.querySelector("#gato-bibliotecario");

    if (!mascote) return;

    const falas = {

        inicio: [
            "Miau! Bem-vindo à minha biblioteca. Espero que tenha trazido curiosidade!",
            "Preparei vinte perguntas. Não se preocupe: nenhuma vale nota. Infelizmente, meu salário depende disso.",
            "Entre, fique à vontade! Só não dobre as páginas. Tenho sentimentos.",
            "Hoje vamos descobrir que tipo de universo literário combina com você.",
            "Olá, leitor! Estou pronto para investigar sua personalidade. Meu café também está pronto.",
            "Dizem que não devemos julgar um livro pela capa. Mas posso julgar suas respostas? Vamos descobrir!",
            "Minha biblioteca está aberta. Sua missão é escolher; minha missão é ser curioso.",
            "Miau! Tenho algumas perguntas e uma quantidade preocupante de curiosidade."
        ],

        pergunta: [
            "Mais uma pista para meus arquivos!",
            "Estou organizando tudo nas minhas fichas imaginárias.",
            "Miau! Minha investigação continua.",
            "Anotado. Minha curiosidade agradece.",
            "Essa biblioteca está ficando interessante.",
            "Tenho a impressão de que seu resultado vai me surpreender."
        ],

        anterior: [
            "Voltamos algumas páginas. Gosto de quem revisita as histórias!",
            "Recuando na investigação... preciso conferir uma pista.",
            "Calma, leitor! Até os melhores detetives revisam suas anotações.",
            "Uma visita ao passado das suas respostas. Bem literário, inclusive.",
            "Voltamos! Prometo que não vou perder a página."
        ],

        proxima: [
            "Viramos a página! Vamos à próxima pista.",
            "Próximo capítulo da investigação!",
            "Avançando na história. Estou ficando curioso!",
            "Mais uma página dessa jornada literária.",
            "Miau! O enredo está se desenvolvendo."
        ],

        "sem-resposta": [
            "Ei! Minha ficha está vazia. Escolha uma alternativa primeiro!",
            "Não consigo investigar pensamentos ainda. Selecione uma opção!",
            "Um pequeno detalhe: falta sua resposta, leitor.",
            "Minha bola de cristal está em manutenção. Preciso que você escolha!"
        ],

        sair: [
            "Até mais! Vou aproveitar para organizar minhas estantes.",
            "Já vai? Tudo bem. Vou guardar suas pistas por aqui.",
            "A biblioteca continua aberta. Estarei por aqui quando voltar.",
            "Miau! Até a próxima. Não esqueça de visitar outras estantes!"
        ],

        resultado: [
            "Missão cumprida! Seu universo literário ganhou um nome.",
            "Finalmente! Minha investigação chegou a uma conclusão.",
            "Miau! Temos um perfil literário. E eu já tenho recomendações!",
            "O resultado saiu! Confesso que estava curioso desde a primeira pergunta."
        ]
    };

    const lista = falas[momento] || falas.pergunta;

    const texto = mensagemPersonalizada ||
        escolherFalaSemRepetir(lista);

    mascote.classList.toggle(
        "bookmatch-mascote-feliz",
        momento === "resultado"
    );

    falarComoBibliotecario(texto);
}

// --------------------------------------------
// ESCOLHER FALA SEM REPETIR
// --------------------------------------------

function escolherFalaSemRepetir(lista) {
    if (!lista || !lista.length) {
        return "Miau! Mais uma página da nossa história.";
    }

    const disponiveis = lista.filter(
        fala => !gatoHistoricoFalas.includes(fala)
    );

    const opcoes = disponiveis.length ? disponiveis : lista;

    const falaEscolhida = opcoes[
        Math.floor(Math.random() * opcoes.length)
    ];

    gatoHistoricoFalas.push(falaEscolhida);

    if (gatoHistoricoFalas.length > GATO_LIMITE_HISTORICO) {
        gatoHistoricoFalas.shift();
    }

    return falaEscolhida;
}

// --------------------------------------------
// SISTEMA DE FALAS EM FILA
// --------------------------------------------

function falarComoBibliotecario(texto) {
    const avatar = document.querySelector("#gato-avatar");
    const fala = document.querySelector("#gato-fala");
    const mascote = document.querySelector("#gato-bibliotecario");

    if (!avatar || !fala || !mascote || !texto) return;

    // Se o gato já estiver falando, guarda a fala mais recente.
    // Assim ele não troca a imagem no meio da frase.

    if (gatoEstaFalando) {
        gatoFalaPendente = texto;
        return;
    }

    iniciarFalaGato(texto);
}

function iniciarFalaGato(texto) {
    const avatar = document.querySelector("#gato-avatar");
    const fala = document.querySelector("#gato-fala");
    const mascote = document.querySelector("#gato-bibliotecario");

    if (!avatar || !fala || !mascote) return;

    clearInterval(gatoIntervaloDigitacao);
    clearInterval(gatoIntervaloOcioso);

    gatoEstaFalando = true;

    fala.textContent = "";

    fala.classList.add("digitando");
    mascote.classList.add("falando");

    // A imagem aberta muda somente no início da fala.
    trocarImagemGato("aberta");

    let caractereAtual = 0;

    const movimentoReduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Para quem prefere movimento reduzido, mostra o texto diretamente.
    if (movimentoReduzido) {
        fala.textContent = texto;

        fala.classList.remove("digitando");
        finalizarFalaGato();

        return;
    }

    gatoIntervaloDigitacao = setInterval(() => {
        fala.textContent += texto.charAt(caractereAtual);

        caractereAtual++;

        if (caractereAtual >= texto.length) {
            clearInterval(gatoIntervaloDigitacao);
            gatoIntervaloDigitacao = null;

            fala.classList.remove("digitando");

            finalizarFalaGato();
        }

    }, GATO_TEMPO_DIGITACAO);
}

// --------------------------------------------
// FINAL DA FALA
// --------------------------------------------

function finalizarFalaGato() {
    const mascote = document.querySelector("#gato-bibliotecario");

    gatoEstaFalando = false;

    if (mascote) {
        mascote.classList.remove("falando");
    }

    // Fecha a boca apenas quando a fala termina.
    trocarImagemGato("fechada");

    // Se outra fala foi solicitada durante a digitação,
    // começa a próxima depois que a atual termina.

    if (gatoFalaPendente) {
        const proximaFala = gatoFalaPendente;

        gatoFalaPendente = null;

        setTimeout(() => {
            iniciarFalaGato(proximaFala);
        }, 450);

        return;
    }

    iniciarAnimacaoOciosa();
}

// ============================================
// FALAS CONTEXTUAIS
// ============================================

// --------------------------------------------
// ANALISAR AS RESPOSTAS ANTERIORES
// --------------------------------------------

function obterPerfisDasRespostas(limite = perguntaAtual) {
    return respostasQuiz
        .slice(0, limite)
        .map((indice, posicao) => {
            const pergunta = perguntasBookMatch[posicao];

            return pergunta?.opcoes[indice]?.perfil || null;
        })
        .filter(Boolean);
}

function contarPerfilNasRespostas(perfil, respostas) {
    return respostas.filter(item => item === perfil).length;
}

// --------------------------------------------
// GERAR COMENTÁRIO SOBRE A ESCOLHA
// --------------------------------------------

function gerarFalaContextual(indiceAtual, respostaAnterior = null) {
    const pergunta = perguntasBookMatch[perguntaAtual];

    if (!pergunta) {
        return "Estou reunindo suas pistas literárias!";
    }

    const opcaoAtual = pergunta.opcoes[indiceAtual];

    if (!opcaoAtual) {
        return "Anotado nos meus registros secretos!";
    }

    const perfilAtual = opcaoAtual.perfil;
    const nomeAtual = perfisLiterarios[perfilAtual].nome;

    const respostasAnteriores = obterPerfisDasRespostas();

    const quantidadeAtual = contarPerfilNasRespostas(
        perfilAtual,
        respostasAnteriores
    );

    const respostasDiferentes = respostasAnteriores.filter(
        perfil => perfil !== perfilAtual
    );

    // A pessoa mudou a resposta da mesma pergunta.

    if (
        respostaAnterior !== null &&
        respostaAnterior !== undefined &&
        respostaAnterior !== indiceAtual
    ) {
        return escolherFalaSemRepetir([
            "Mudou de ideia? Tudo bem! Até os personagens mais interessantes têm desenvolvimento.",
            "Revisando uma escolha? Gostei. Uma boa investigação também precisa de correções.",
            "Miau! Alteração registrada. Minha ficha acabou de ganhar uma atualização.",
            "Você pode mudar de ideia. Eu só preciso atualizar meus documentos."
        ]);
    }

    // Detecta quando o mesmo perfil aparece várias vezes.

    if (quantidadeAtual >= 3) {
        return escolherFalaSemRepetir([
            `Miau! ${nomeAtual} está dominando suas escolhas. Temos um favorito por aqui!`,
            `Terceira pista para ${nomeAtual.toLowerCase()}! Isso já está virando uma investigação bem específica.`,
            `Olha só! Seu lado ${nomeAtual.toLowerCase()} está aparecendo com frequência.`,
            `Acho que já sei qual perfil está tentando chamar minha atenção: ${nomeAtual.toLowerCase()}!`,
            `Meu arquivo está cheio de referências a ${nomeAtual.toLowerCase()}. Coincidência? Acho que não!`
        ]);
    }

    if (quantidadeAtual === 2) {
        return escolherFalaSemRepetir([
            `Você voltou a escolher algo ligado a ${nomeAtual.toLowerCase()}. Estou percebendo uma tendência!`,
            `Mais uma pista para ${nomeAtual.toLowerCase()}. Vou destacar isso nos meus registros.`,
            `Esse perfil está aparecendo bastante. Minha investigação está tomando forma!`,
            `Duas escolhas apontando para o mesmo caminho. Interessante, leitor!`
        ]);
    }

    // Compara com a resposta anterior.

    const perfilAnterior = respostasAnteriores[
        respostasAnteriores.length - 1
    ];

    if (perfilAnterior && perfilAnterior !== perfilAtual) {
        const nomeAnterior = perfisLiterarios[perfilAnterior].nome;

        return escolherFalaSemRepetir([
            `Antes apareceu ${nomeAnterior.toLowerCase()}, agora ${nomeAtual.toLowerCase()}. Seu gosto tem várias camadas!`,
            `Olha a mudança de cenário: de ${nomeAnterior.toLowerCase()} para ${nomeAtual.toLowerCase()}!`,
            `Uma nova pista! Seu lado ${nomeAnterior.toLowerCase()} está dividindo espaço com ${nomeAtual.toLowerCase()}.`,
            `Você está mostrando diferentes lados da sua personalidade literária. Nada previsível por aqui!`,
            `Meu arquivo está ficando interessante: ${nomeAnterior.toLowerCase()} e ${nomeAtual.toLowerCase()} na mesma investigação!`
        ]);
    }

    // Detecta variedade nas respostas.

    if (respostasDiferentes.length >= 4 && quantidadeAtual === 0) {
        return escolherFalaSemRepetir([
            "Você gosta de explorar caminhos diferentes, hein? Minha biblioteca aprova!",
            "Estou percebendo uma mistura de interesses. Difícil colocar você em uma única prateleira!",
            "Seu universo literário parece ter várias portas. E você quer abrir todas!",
            "Miau! Sua curiosidade está passeando por vários corredores da biblioteca."
        ]);
    }

    // Comentários específicos por etapa.

    const comentariosPorEtapa = {

        "Seus gostos": [
            `Boa escolha! Estou começando a entender seu interesse por ${nomeAtual.toLowerCase()}.`,
            "Primeiras pistas registradas. Ainda não vou revelar minhas suspeitas!",
            "Sua biblioteca está começando a ganhar personalidade.",
            "Miau! Já temos um caminho para investigar.",
            "Anotado. Meu caderno de descobertas está ficando cheio."
        ],

        "Sua personalidade": [
            `Essa escolha combina com algumas pistas do seu lado ${nomeAtual.toLowerCase()}.`,
            "Agora estamos investigando não apenas seus livros, mas também seu jeito de pensar!",
            "Estou começando a encontrar conexões entre suas respostas.",
            "Mais uma característica para meu arquivo de leitor.",
            "Interessante! Essa resposta acrescenta uma nova camada à investigação."
        ],

        "Seu universo ideal": [
            `Já consigo imaginar um mundo que combina com seu lado ${nomeAtual.toLowerCase()}.`,
            "Se essa biblioteca fosse um livro, essa parte seria muito interessante!",
            "Seu universo literário está ficando mais definido.",
            "Miau! Acho que já sei em qual corredor você passaria mais tempo.",
            "Cada resposta abre uma nova porta. E eu adoro portas misteriosas."
        ],

        "Sua jornada de leitura": [
            "Estamos chegando perto do resultado. Minha curiosidade está quase insuportável!",
            `Mais uma pista para entender seu lado ${nomeAtual.toLowerCase()}.`,
            "Minha investigação está quase completa. Não mexa nos meus documentos!",
            "Últimos registros! Estou preparando sua ficha literária.",
            "Estamos no capítulo final da investigação!"
        ]
    };

    const comentarios = comentariosPorEtapa[pergunta.etapa] ||
        ["Miau! Mais uma pista registrada!"];

    return escolherFalaSemRepetir(comentarios);
}

// --------------------------------------------
// FALAS ESPECIAIS DO RESULTADO
// --------------------------------------------

function gerarFalaResultado(perfil, perfilSecundario, resultado) {
    const respostas = obterPerfisDasRespostas(TOTAL_PERGUNTAS);

    const quantidadePrincipal = contarPerfilNasRespostas(
        resultado.perfilPrincipal,
        respostas
    );

    const quantidadeSecundaria = contarPerfilNasRespostas(
        resultado.segundoPerfil,
        respostas
    );

    const falas = [
        `Miau! Temos um resultado: ${perfil.nome}! E ainda encontrei um lado ${perfilSecundario.nome.toLowerCase()} nas suas respostas. Sua estante promete!`,

        `Investigação concluída! Seu perfil principal é ${perfil.nome}. Mas ${perfilSecundario.nome.toLowerCase()} também apareceu por aqui. Você não é fácil de resumir!`,

        `Eu sabia que havia algo interessante nessas respostas! Você é ${perfil.nome}, com um toque de ${perfilSecundario.nome.toLowerCase()}. Agora temos leituras para procurar!`,

        `Ficha pronta! ${perfil.nome} é seu perfil principal. E olha só: ${perfilSecundario.nome.toLowerCase()} também deixou algumas pistas.`,

        `Vinte perguntas depois, chegamos a ${perfil.nome}! Meu trabalho está feito. Agora quero ver você explorando essas recomendações!`
    ];

    if (quantidadePrincipal >= 3) {
        falas.push(
            `Não foi por acaso! ${perfil.nome} apareceu várias vezes nas suas escolhas. Você deixou pistas por toda parte!`
        );
    }

    if (quantidadeSecundaria >= 2) {
        falas.push(
            `E não podemos ignorar ${perfilSecundario.nome.toLowerCase()}! Esse lado complementar apareceu mais de uma vez.`
        );
    }

    if (resultado.perfilPrincipal === resultado.segundoPerfil) {
        falas.push(
            `Seu resultado tem uma combinação curiosa! Parece que suas escolhas ficaram muito próximas. Vamos explorar esse universo!`
        );
    }

    return escolherFalaSemRepetir(falas);
}

// --------------------------------------------
// SALVAR E RECUPERAR RESPOSTAS
// --------------------------------------------

function salvarRespostasTemporarias() {
    try {
        localStorage.setItem(
            BOOKMATCH_CHAVE_RESPOSTAS,
            JSON.stringify({
                perguntaAtual,
                respostas: respostasQuiz
            })
        );
    } catch (erro) {
        console.warn("Não foi possível salvar as respostas:", erro);
    }
}

function carregarRespostasTemporarias() {
    try {
        const dados = localStorage.getItem(BOOKMATCH_CHAVE_RESPOSTAS);

        if (!dados) return null;

        const salvo = JSON.parse(dados);

        if (
            !salvo ||
            !Array.isArray(salvo.respostas) ||
            !Number.isInteger(salvo.perguntaAtual)
        ) {
            return null;
        }

        const respostasValidas = salvo.respostas.every(resposta =>
            resposta === null ||
            (Number.isInteger(resposta) && resposta >= 0 && resposta <= 3)
        );

        if (!respostasValidas) return null;

        return {
            perguntaAtual: Math.min(
                Math.max(salvo.perguntaAtual, 0),
                TOTAL_PERGUNTAS - 1
            ),

            respostas: salvo.respostas.slice(0, TOTAL_PERGUNTAS)
        };

    } catch (erro) {
        console.warn("Não foi possível recuperar as respostas:", erro);
        return null;
    }
}

// --------------------------------------------
// RECUPERAR RESULTADO
// --------------------------------------------

function carregarResultadoSalvo() {
    try {
        const dados = localStorage.getItem(BOOKMATCH_CHAVE_RESULTADO);

        if (!dados) return null;

        const resultado = JSON.parse(dados);

        if (
            !resultado ||
            !perfisLiterarios[resultado.perfilPrincipal] ||
            !perfisLiterarios[resultado.segundoPerfil]
        ) {
            return null;
        }

        return resultado;

    } catch (erro) {
        console.warn("Não foi possível recuperar o resultado:", erro);
        return null;
    }
}

// --------------------------------------------
// AVISOS
// --------------------------------------------

function atualizarAviso(mensagem) {
    const aviso = document.querySelector("#quiz-aviso");

    if (!aviso) return;

    aviso.textContent = mensagem;
    aviso.hidden = !mensagem;
}

// --------------------------------------------
// UTILITÁRIOS
// --------------------------------------------

function normalizarBookMatch(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function escaparTextoBookMatch(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, caractere => {
        const entidades = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entidades[caractere];
    });
}
