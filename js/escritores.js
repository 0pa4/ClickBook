
// ============================================
// CLICKBOOK — CATÁLOGO DE ESCRITORES
// Arquivo: js/escritores.js
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    iniciarCatalogoEscritores();
});

// --------------------------------------------
// BASE DE ESCRITORES
// --------------------------------------------

const escritoresClickBook = [
    {
        id: 1,
        nome: "Ailton Krenak",
        origem: "Povo Krenak",
        categoria: "Literatura indígena",
        descricao: "Escritor, pensador e ativista indígena. Suas obras refletem sobre a relação entre humanidade, natureza e os modos de vida.",
        destaque: true,
        obras: ["Ideias para adiar o fim do mundo"],
        imagem: "",
        temas: ["Povos indígenas", "Natureza", "Sociedade"]
    },
    {
        id: 2,
        nome: "Davi Kopenawa",
        origem: "Povo Yanomami",
        categoria: "Literatura indígena",
        descricao: "Xamã e liderança Yanomami, conhecido por sua atuação em defesa de seu povo e da floresta. É coautor de A queda do céu.",
        destaque: true,
        obras: ["A queda do céu"],
        imagem: "",
        temas: ["Povos indígenas", "Meio ambiente", "Memória"]
    },
    {
        id: 3,
        nome: "Umúsin Panlõn Kumu",
        origem: "Povo Desana",
        categoria: "Literatura indígena",
        descricao: "Autor indígena Desana associado à preservação e ao registro de conhecimentos tradicionais e narrativas de seu povo.",
        destaque: true,
        obras: ["Antes o Mundo Não Existia"],
        imagem: "",
        temas: ["Povo Desana", "Cosmologia", "Tradição oral"]
    },
    {
        id: 4,
        nome: "Tolamãn Kenhíri",
        origem: "Povo Desana",
        categoria: "Literatura indígena",
        descricao: "Autor indígena Desana e colaborador na publicação de Antes o Mundo Não Existia, obra importante para o registro de narrativas tradicionais.",
        destaque: false,
        obras: ["Antes o Mundo Não Existia"],
        imagem: "",
        temas: ["Povo Desana", "Cosmologia", "Memória"]
    },
    {
        id: 5,
        nome: "Maria Firmina dos Reis",
        origem: "Maranhão, Brasil",
        categoria: "Literatura afro-brasileira",
        descricao: "Escritora maranhense do século XIX, reconhecida por Úrsula, romance que aborda a escravidão e a condição humana.",
        destaque: true,
        obras: ["Úrsula"],
        imagem: "",
        temas: ["Literatura afro-brasileira", "Escravidão", "Sociedade"]
    },
    {
        id: 6,
        nome: "Lima Barreto",
        origem: "Rio de Janeiro, Brasil",
        categoria: "Literatura brasileira",
        descricao: "Escritor brasileiro conhecido por suas críticas ao racismo, às desigualdades e às contradições da sociedade de seu tempo.",
        destaque: true,
        obras: [
            "Triste Fim de Policarpo Quaresma",
            "Clara dos Anjos",
            "Recordações do Escrivão Isaías Caminha"
        ],
        imagem: "",
        temas: ["Racismo", "Desigualdade", "Crítica social"]
    },
    {
        id: 7,
        nome: "Ferréz",
        origem: "São Paulo, Brasil",
        categoria: "Literatura marginal",
        descricao: "Escritor ligado à literatura marginal e às narrativas da periferia urbana. Suas obras abordam desigualdade, violência social e cotidiano periférico.",
        destaque: true,
        obras: ["Capão Pecado", "Manual Prático do Ódio"],
        imagem: "",
        temas: ["Periferia", "Desigualdade", "Identidade"]
    },
    {
        id: 8,
        nome: "Graciliano Ramos",
        origem: "Alagoas, Brasil",
        categoria: "Literatura brasileira",
        descricao: "Escritor modernista conhecido por sua linguagem concisa e por retratar conflitos sociais e condições de vida no sertão brasileiro.",
        destaque: true,
        obras: ["Vidas Secas"],
        imagem: "",
        temas: ["Sertão", "Desigualdade", "Sociedade"]
    },
    {
        id: 9,
        nome: "Euclides da Cunha",
        origem: "Rio de Janeiro, Brasil",
        categoria: "Literatura e história",
        descricao: "Escritor e jornalista brasileiro, autor de Os Sertões, obra que combina relato histórico, interpretação social e descrição do sertão.",
        destaque: false,
        obras: ["Os Sertões"],
        imagem: "",
        temas: ["História do Brasil", "Canudos", "Sertão"]
    },
    {
        id: 10,
        nome: "Aluísio Azevedo",
        origem: "Maranhão, Brasil",
        categoria: "Literatura brasileira",
        descricao: "Escritor associado ao Naturalismo brasileiro. Em suas obras, retratou conflitos sociais, preconceitos e desigualdades.",
        destaque: false,
        obras: ["O Cortiço", "O Mulato"],
        imagem: "",
        temas: ["Naturalismo", "Racismo", "Sociedade"]
    },
    {
        id: 11,
        nome: "Couto de Magalhães",
        origem: "Minas Gerais, Brasil",
        categoria: "Estudos culturais",
        descricao: "Militar, político e estudioso do século XIX que publicou trabalhos sobre línguas e conhecimentos de povos indígenas. Sua obra deve ser lida considerando o contexto histórico em que foi produzida.",
        destaque: false,
        obras: ["O Selvagem"],
        imagem: "",
        temas: ["História", "Línguas indígenas", "Cultura"]
    },
    {
        id: 12,
        nome: "Sílvio Romero",
        origem: "Sergipe, Brasil",
        categoria: "Cultura popular",
        descricao: "Crítico literário e pesquisador brasileiro que reuniu manifestações da tradição oral. Seus estudos refletem as ideias e os limites intelectuais de seu período histórico.",
        destaque: false,
        obras: ["Cantos populares do Brasil"],
        imagem: "",
        temas: ["Folclore", "Tradição oral", "Memória"]
    },
    {
        id: 13,
        nome: "Alberto Mussa",
        origem: "Rio de Janeiro, Brasil",
        categoria: "Literatura brasileira",
        descricao: "Escritor contemporâneo conhecido por obras que dialogam com história, mitologia, cultura e investigação literária.",
        destaque: false,
        obras: [],
        imagem: "",
        temas: ["História", "Mitologia", "Cultura"]
    },
    {
        id: 14,
        nome: "Conceição Evaristo",
        origem: "Minas Gerais, Brasil",
        categoria: "Literatura afro-brasileira",
        descricao: "Escritora brasileira cuja produção aborda memória, identidade, desigualdade e experiências da população negra, com destaque para o conceito de escrevivência.",
        destaque: true,
        obras: [],
        imagem: "",
        temas: ["Memória", "Identidade", "Literatura afro-brasileira"]
    },
    {
        id: 15,
        nome: "Daniel Munduruku",
        origem: "Povo Munduruku",
        categoria: "Literatura indígena",
        descricao: "Escritor e educador indígena que publica livros voltados à valorização dos povos indígenas, suas culturas, conhecimentos e histórias.",
        destaque: true,
        obras: [],
        imagem: "",
        temas: ["Povos indígenas", "Educação", "Tradição"]
    },
    {
        id: 16,
        nome: "Eliane Potiguara",
        origem: "Povo Potiguara",
        categoria: "Literatura indígena",
        descricao: "Escritora, professora e ativista indígena cuja produção aborda identidade, direitos dos povos indígenas e protagonismo das mulheres indígenas.",
        destaque: true,
        obras: [],
        imagem: "",
        temas: ["Povos indígenas", "Mulheres", "Identidade"]
    }
];

// --------------------------------------------
// ESTADO DOS FILTROS
// --------------------------------------------

let categoriaEscritorAtiva = "";

// --------------------------------------------
// INICIALIZAÇÃO
// --------------------------------------------

function iniciarCatalogoEscritores() {
    configurarBuscaEscritores();
    configurarFiltrosEscritores();
    configurarOrdenacaoEscritores();
    configurarLimpezaFiltros();

    renderizarDestaques();
    renderizarEscritores();
}

// --------------------------------------------
// BASE DE DADOS
// --------------------------------------------

function obterEscritores() {
    const compartilhados = window.CLICKBOOK_DADOS?.escritores;

    if (Array.isArray(compartilhados) && compartilhados.length > 0) {
        return compartilhados;
    }

    return escritoresClickBook;
}

// --------------------------------------------
// CATEGORIAS
// --------------------------------------------

function escritorPertenceCategoria(escritor, categoria) {
    const nomeCategoria = normalizarTextoEscritor(escritor.categoria);
    const origem = normalizarTextoEscritor(escritor.origem);
    const id = Number(escritor.id);

    switch (categoria) {
        case "literatura-indigena":
            return nomeCategoria.includes("indigena");

        case "literatura-negra":
            return nomeCategoria.includes("afro-brasileira") ||
                nomeCategoria.includes("negra");

        case "literatura-marginal":
            return nomeCategoria.includes("marginal") ||
                nomeCategoria.includes("periferica");

        case "literatura-classica":
            return [5, 6, 8, 9, 10, 11, 12].includes(id);

        case "literatura-regional":
            return origem.includes("brasil") &&
                !origem.includes("povo");

        case "literatura-contemporanea":
            return [1, 2, 7, 13, 14, 15, 16].includes(id);

        default:
            return true;
    }
}

// --------------------------------------------
// RENDERIZAR CATÁLOGO
// --------------------------------------------

function renderizarEscritores() {
    const container = document.querySelector("#lista-escritores");
    if (!container) return;

    const termo = normalizarTextoEscritor(
        document.querySelector("#pesquisa-escritores")?.value || ""
    );

    const categoriaSelect = document.querySelector(
        "#filtro-categoria-escritor"
    );

    const categoria = categoriaSelect?.value || categoriaEscritorAtiva;

    const ordenacao = document.querySelector(
        "#ordenacao-escritores"
    )?.value || "nome";

    let escritores = obterEscritores().filter(escritor => {
        const conteudo = [
            escritor.nome,
            escritor.origem,
            escritor.categoria,
            escritor.descricao,
            ...(escritor.temas || []),
            ...(escritor.obras || [])
        ].join(" ");

        const correspondeBusca =
            normalizarTextoEscritor(conteudo).includes(termo);

        const correspondeCategoria =
            !categoria || escritorPertenceCategoria(escritor, categoria);

        return correspondeBusca && correspondeCategoria;
    });

    if (ordenacao === "nome") {
        escritores.sort((a, b) =>
            a.nome.localeCompare(b.nome, "pt-BR")
        );
    } else if (ordenacao === "nome-desc") {
        escritores.sort((a, b) =>
            b.nome.localeCompare(a.nome, "pt-BR")
        );
    }

    atualizarContadorEscritores(escritores.length);

    const vazio = document.querySelector("#escritores-vazio");

    if (escritores.length === 0) {
        container.innerHTML = "";

        if (vazio) vazio.hidden = false;
        return;
    }

    if (vazio) vazio.hidden = true;

    container.innerHTML = escritores
        .map(criarCardEscritor)
        .join("");
}

// --------------------------------------------
// RENDERIZAR DESTAQUES
// --------------------------------------------

function renderizarDestaques() {
    const container = document.querySelector("#escritores-destaque");
    if (!container) return;

    const destaques = obterEscritores()
        .filter(escritor => escritor.destaque)
        .slice(0, 3);

    container.innerHTML = destaques
        .map(criarCardEscritor)
        .join("");
}

// --------------------------------------------
// CRIAR CARD
// --------------------------------------------

function criarCardEscritor(escritor) {
    const nome = escaparHTMLEscritor(escritor.nome);
    const imagem = escritor.imagem
        ? `
            <img
                src="${escaparHTMLEscritor(escritor.imagem)}"
                alt="Retrato de ${nome}"
                loading="lazy"
            >
        `
        : `
            <div class="escritor-sem-imagem" aria-hidden="true">
                <span>✒</span>
            </div>
        `;

    const temas = (escritor.temas || [])
        .slice(0, 3)
        .map(tema => `
            <span class="escritor-tag">
                ${escaparHTMLEscritor(tema)}
            </span>
        `)
        .join("");

    const quantidadeObras = (escritor.obras || []).length;

    return `
        <article class="escritor-card">
            <a
                href="escritor.html?id=${encodeURIComponent(escritor.id)}"
                class="escritor-card-link"
                aria-label="Conhecer ${nome}"
            >
                <div class="escritor-card-imagem">
                    ${imagem}
                </div>

                <div class="escritor-card-conteudo">
                    <span class="escritor-card-categoria">
                        ${escaparHTMLEscritor(escritor.categoria || "Literatura")}
                    </span>

                    <h3>${nome}</h3>

                    <p class="escritor-card-origem">
                        ${escaparHTMLEscritor(escritor.origem || "")}
                    </p>

                    <p class="escritor-card-descricao">
                        ${escaparHTMLEscritor(escritor.descricao || "")}
                    </p>

                    <div class="escritor-card-temas">
                        ${temas}
                    </div>

                    <span class="escritor-card-obras">
                        ${quantidadeObras === 1
                            ? "1 obra cadastrada"
                            : `${quantidadeObras} obras cadastradas`}
                    </span>

                    <span class="escritor-card-mais">
                        Conhecer escritor <span aria-hidden="true">→</span>
                    </span>
                </div>
            </a>
        </article>
    `;
}

// --------------------------------------------
// PESQUISA
// --------------------------------------------

function configurarBuscaEscritores() {
    const busca = document.querySelector("#pesquisa-escritores");
    const limpar = document.querySelector(
        "#limpar-pesquisa-escritores"
    );

    if (busca) {
        busca.addEventListener("input", renderizarEscritores);
    }

    if (limpar) {
        limpar.addEventListener("click", () => {
            if (busca) busca.value = "";
            renderizarEscritores();
            busca?.focus();
        });
    }
}

// --------------------------------------------
// FILTROS
// --------------------------------------------

function configurarFiltrosEscritores() {
    const select = document.querySelector(
        "#filtro-categoria-escritor"
    );

    const botoes = document.querySelectorAll(
        ".categoria-escritor"
    );

    if (select) {
        select.addEventListener("change", () => {
            categoriaEscritorAtiva = select.value;
            atualizarBotoesCategoria();
            renderizarEscritores();
        });
    }

    botoes.forEach(botao => {
        botao.addEventListener("click", () => {
            categoriaEscritorAtiva = botao.dataset.categoria || "";

            if (select) {
                select.value = categoriaEscritorAtiva;
            }

            atualizarBotoesCategoria();
            renderizarEscritores();
        });
    });

    atualizarBotoesCategoria();
}

function atualizarBotoesCategoria() {
    document.querySelectorAll(".categoria-escritor").forEach(botao => {
        const ativa =
            (botao.dataset.categoria || "") === categoriaEscritorAtiva;

        botao.classList.toggle("ativa", ativa);
        botao.setAttribute("aria-pressed", String(ativa));
    });
}

// --------------------------------------------
// ORDENAÇÃO
// --------------------------------------------

function configurarOrdenacaoEscritores() {
    const select = document.querySelector("#ordenacao-escritores");

    if (select) {
        select.addEventListener("change", renderizarEscritores);
    }
}

// --------------------------------------------
// LIMPAR FILTROS
// --------------------------------------------

function configurarLimpezaFiltros() {
    const limpar = document.querySelector(
        "#limpar-filtros-escritores"
    );

    const verTodos = document.querySelector(
        "#ver-todos-escritores"
    );

    function limparTudo() {
        const busca = document.querySelector("#pesquisa-escritores");
        const categoria = document.querySelector(
            "#filtro-categoria-escritor"
        );
        const ordenacao = document.querySelector(
            "#ordenacao-escritores"
        );

        if (busca) busca.value = "";
        if (categoria) categoria.value = "";
        if (ordenacao) ordenacao.value = "nome";

        categoriaEscritorAtiva = "";

        atualizarBotoesCategoria();
        renderizarEscritores();
    }

    limpar?.addEventListener("click", limparTudo);
    verTodos?.addEventListener("click", limparTudo);
}

// --------------------------------------------
// CONTADOR
// --------------------------------------------

function atualizarContadorEscritores(quantidade) {
    const contador = document.querySelector("#contagem-escritores");

    if (!contador) return;

    contador.textContent = quantidade === 1
        ? "1 escritor encontrado"
        : `${quantidade} escritores encontrados`;
}

// --------------------------------------------
// UTILITÁRIOS
// --------------------------------------------

function normalizarTextoEscritor(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function escaparHTMLEscritor(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => {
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
