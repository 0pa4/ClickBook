// ============================================
// CLICKBOOK — CULTURA & MEMÓRIA
// Arquivo: js/cultura.js
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    iniciarPaginaCultura();
});

// --------------------------------------------
// DADOS INICIAIS DE CULTURA
// --------------------------------------------

const culturaClickBook = [
    {
        id: 1,
        titulo: "Samba de Roda do Recôncavo Baiano",
        categoria: "Música e dança",
        origem: "Recôncavo Baiano, Bahia",
        descricao:
            "Manifestação cultural que reúne música, dança, canto e instrumentos, preservando conhecimentos transmitidos entre gerações.",
        temas: ["Samba de roda", "Cultura afro-brasileira", "Tradição oral"],
        imagem: "",
        destaque: true
    },
    {
        id: 2,
        titulo: "Bumba Meu Boi",
        categoria: "Festa popular",
        origem: "Maranhão e outras regiões do Brasil",
        descricao:
            "Manifestação popular que combina música, dança, teatro, personagens e diferentes referências culturais brasileiras.",
        temas: ["Cultura popular", "Música", "Teatro"],
        imagem: "",
        destaque: true
    },
    {
        id: 3,
        titulo: "Saberes dos povos indígenas",
        categoria: "Conhecimentos tradicionais",
        origem: "Diversos povos e territórios indígenas",
        descricao:
            "Conhecimentos sobre território, natureza, línguas, alimentação, memória e modos de vida, próprios de cada povo.",
        temas: ["Povos indígenas", "Território", "Conhecimento"],
        imagem: "",
        destaque: true
    },
    {
        id: 4,
        titulo: "Literatura de autoria indígena",
        categoria: "Literatura",
        origem: "Diversos povos indígenas do Brasil",
        descricao:
            "Produções literárias que expressam perspectivas, histórias, identidades e conhecimentos de autores indígenas.",
        temas: ["Literatura", "Identidade", "Memória"],
        imagem: "",
        destaque: true
    },
    {
        id: 5,
        titulo: "Literatura afro-brasileira",
        categoria: "Literatura",
        origem: "Brasil",
        descricao:
            "Produção literária que aborda experiências negras, ancestralidade, identidade, resistência e diferentes realidades sociais.",
        temas: ["Literatura", "Ancestralidade", "Identidade"],
        imagem: "",
        destaque: false
    },
    {
        id: 6,
        titulo: "Capoeira",
        categoria: "Expressão corporal",
        origem: "Brasil",
        descricao:
            "Expressão cultural afro-brasileira que integra luta, jogo, música, movimento e transmissão de conhecimentos.",
        temas: ["Cultura afro-brasileira", "Música", "Movimento"],
        imagem: "",
        destaque: false
    },
    {
        id: 7,
        titulo: "Tradição oral e memória",
        categoria: "Memória e tradição",
        origem: "Diversas comunidades brasileiras",
        descricao:
            "Histórias, cantos, narrativas e conhecimentos transmitidos pela fala, pela escuta e pela convivência entre gerações.",
        temas: ["Memória", "História", "Tradição oral"],
        imagem: "",
        destaque: false
    },
    {
        id: 8,
        titulo: "Artesanato tradicional",
        categoria: "Arte e ofícios",
        origem: "Diversas regiões do Brasil",
        descricao:
            "Práticas artesanais que expressam conhecimentos técnicos, identidades comunitárias e relações com os territórios.",
        temas: ["Arte", "Território", "Conhecimento"],
        imagem: "",
        destaque: false
    }
];

// --------------------------------------------
// INICIALIZAÇÃO
// --------------------------------------------

function iniciarPaginaCultura() {
    const dadosCompartilhados =
        window.CLICKBOOK_DADOS?.cultura;

    const cultura = Array.isArray(dadosCompartilhados) &&
        dadosCompartilhados.length > 0
        ? dadosCompartilhados
        : culturaClickBook;

    window.CLICKBOOK_CULTURA = cultura;

    renderizarCulturaDestaque(cultura);
    renderizarCatalogoCultura(cultura);
    iniciarBuscaCultura(cultura);
    iniciarFiltrosCultura(cultura);
    atualizarContadoresCultura(cultura);
}

// --------------------------------------------
// CULTURA EM DESTAQUE
// --------------------------------------------

function renderizarCulturaDestaque(cultura) {
    const container =
        document.querySelector("#cultura-destaques") ||
        document.querySelector("#destaques-culturais") ||
        document.querySelector("[data-cultura-destaques]");

    if (!container) return;

    const destaques = cultura.filter(item => item.destaque);

    if (destaques.length === 0) {
        container.innerHTML = "";
        return;
    }

    container.innerHTML = destaques
        .map(criarCardCultura)
        .join("");
}

// --------------------------------------------
// CATÁLOGO CULTURAL
// --------------------------------------------

function renderizarCatalogoCultura(cultura) {
    const container =
        document.querySelector("#cultura-grid") ||
        document.querySelector("#cultura-catalogo") ||
        document.querySelector("[data-cultura-grid]");

    if (!container) return;

    container.innerHTML = cultura
        .map(criarCardCultura)
        .join("");
}

// --------------------------------------------
// CRIAR CARD CULTURAL
// --------------------------------------------

function criarCardCultura(item) {
    const imagem = item.imagem
        ? `
            <img
                src="${escaparHTMLCultura(item.imagem)}"
                alt="${escaparHTMLCultura(item.titulo)}"
                loading="lazy"
            >
        `
        : `
            <div class="cultura-card-sem-imagem">
                <span aria-hidden="true">🌿</span>
            </div>
        `;

    const temas = (item.temas || [])
        .slice(0, 3)
        .map(tema => `
            <span class="cultura-tag">
                ${escaparHTMLCultura(tema)}
            </span>
        `)
        .join("");

    return `
        <article
            class="cultura-card"
            data-categoria="${escaparHTMLCultura(item.categoria || "")}"
        >
            <div class="cultura-card-imagem">
                ${imagem}
            </div>

            <div class="cultura-card-conteudo">
                <span class="cultura-card-categoria">
                    ${escaparHTMLCultura(item.categoria || "Cultura")}
                </span>

                <h3>${escaparHTMLCultura(item.titulo)}</h3>

                <p class="cultura-card-origem">
                    ${escaparHTMLCultura(item.origem || "Brasil")}
                </p>

                <p class="cultura-card-descricao">
                    ${escaparHTMLCultura(item.descricao || "")}
                </p>

                <div class="cultura-card-temas">
                    ${temas}
                </div>
            </div>
        </article>
    `;
}

// --------------------------------------------
// BUSCA CULTURAL
// --------------------------------------------

function iniciarBuscaCultura(cultura) {
    const busca =
        document.querySelector("#cultura-busca") ||
        document.querySelector("#busca-cultura") ||
        document.querySelector("[data-busca-cultura]");

    if (!busca) return;

    busca.addEventListener("input", () => {
        const termo = normalizarTextoCultura(busca.value);

        const filtrados = cultura.filter(item => {
            const texto = [
                item.titulo,
                item.categoria,
                item.origem,
                item.descricao,
                ...(item.temas || [])
            ].join(" ");

            return normalizarTextoCultura(texto).includes(termo);
        });

        renderizarCatalogoCultura(filtrados);
        atualizarContadoresCultura(filtrados);
    });
}

// --------------------------------------------
// FILTROS POR CATEGORIA
// --------------------------------------------

function iniciarFiltrosCultura(cultura) {
    const filtros = document.querySelectorAll(
        "[data-filtro-cultura]"
    );

    if (!filtros.length) return;

    filtros.forEach(filtro => {
        filtro.addEventListener("click", () => {
            const categoria = filtro.dataset.filtroCultura;

            filtros.forEach(botao => {
                botao.classList.remove("ativo");
                botao.setAttribute("aria-pressed", "false");
            });

            filtro.classList.add("ativo");
            filtro.setAttribute("aria-pressed", "true");

            const filtrados =
                !categoria || categoria === "todas"
                    ? cultura
                    : cultura.filter(item =>
                        normalizarTextoCultura(item.categoria) ===
                        normalizarTextoCultura(categoria)
                    );

            renderizarCatalogoCultura(filtrados);
            atualizarContadoresCultura(filtrados);
        });
    });
}

// --------------------------------------------
// CONTADORES
// --------------------------------------------

function atualizarContadoresCultura(cultura) {
    const contador =
        document.querySelector("#cultura-contagem") ||
        document.querySelector("[data-cultura-contagem]");

    if (contador) {
        contador.textContent = cultura.length;
    }

    const totalDestaques = cultura.filter(
        item => item.destaque
    ).length;

    const contadorDestaques = document.querySelector(
        "#cultura-contagem-destaques"
    );

    if (contadorDestaques) {
        contadorDestaques.textContent = totalDestaques;
    }
}

// --------------------------------------------
// UTILITÁRIOS
// --------------------------------------------

function normalizarTextoCultura(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function escaparHTMLCultura(valor) {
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
