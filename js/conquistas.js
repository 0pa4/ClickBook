// ============================================
// CLICKBOOK — CONQUISTAS
// Arquivo: js/conquistas.js
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    iniciarConquistas();
});

const CHAVE_CONQUISTAS = "clickbook-conquistas";
const CHAVE_ESTANTE_CONQUISTAS = "clickbook-estante";
const CHAVE_BOOKMATCH_CONQUISTAS = "clickbook-bookmatch";

// --------------------------------------------
// CONQUISTAS DISPONÍVEIS
// --------------------------------------------

const conquistasClickBook = [
    {
        id: "primeiro-passo",
        nome: "Primeiro passo",
        descricao: "Adicione seu primeiro livro à estante.",
        icone: "📚",
        categoria: "Leitura",
        verificar: dados => dados.totalLivros >= 1
    },
    {
        id: "colecionador",
        nome: "Pequena biblioteca",
        descricao: "Adicione 5 livros à sua estante.",
        icone: "📖",
        categoria: "Leitura",
        verificar: dados => dados.totalLivros >= 5
    },
    {
        id: "biblioteca-viva",
        nome: "Biblioteca viva",
        descricao: "Adicione 10 livros à sua estante.",
        icone: "🏛️",
        categoria: "Leitura",
        verificar: dados => dados.totalLivros >= 10
    },
    {
        id: "grande-leitor",
        nome: "Grande leitor",
        descricao: "Adicione 25 livros à sua estante.",
        icone: "🌟",
        categoria: "Leitura",
        verificar: dados => dados.totalLivros >= 25
    },
    {
        id: "primeira-leitura",
        nome: "Uma história concluída",
        descricao: "Marque seu primeiro livro como lido.",
        icone: "✅",
        categoria: "Leitura",
        verificar: dados => dados.totalLidos >= 1
    },
    {
        id: "trilogia",
        nome: "Leitor dedicado",
        descricao: "Marque 3 livros como lidos.",
        icone: "🎯",
        categoria: "Leitura",
        verificar: dados => dados.totalLidos >= 3
    },
    {
        id: "maratona-literaria",
        nome: "Maratona literária",
        descricao: "Marque 10 livros como lidos.",
        icone: "🏅",
        categoria: "Leitura",
        verificar: dados => dados.totalLidos >= 10
    },
    {
        id: "em-andamento",
        nome: "Uma nova jornada",
        descricao: "Coloque um livro na categoria 'Lendo'.",
        icone: "🔖",
        categoria: "Leitura",
        verificar: dados => dados.totalLendo >= 1
    },
    {
        id: "curioso",
        nome: "Curiosidade literária",
        descricao: "Descubra seu perfil no BookMatch.",
        icone: "🔍",
        categoria: "Descobertas",
        verificar: dados => dados.fezBookMatch
    },
    {
        id: "explorador",
        nome: "Explorador de histórias",
        descricao: "Tenha livros de pelo menos 3 categorias diferentes na estante.",
        icone: "🧭",
        categoria: "Descobertas",
        verificar: dados => dados.categoriasDiferentes >= 3
    },
    {
        id: "diversidade",
        nome: "Leitor sem fronteiras",
        descricao: "Tenha livros de pelo menos 5 categorias diferentes na estante.",
        icone: "🌎",
        categoria: "Descobertas",
        verificar: dados => dados.categoriasDiferentes >= 5
    },
    {
        id: "guardiao-memoria",
        nome: "Guardião da memória",
        descricao: "Adicione à estante uma obra relacionada à cultura ou à memória.",
        icone: "🌿",
        categoria: "Cultura",
        verificar: dados => dados.temObraCultural
    }
];

// --------------------------------------------
// INICIALIZAÇÃO
// --------------------------------------------

function iniciarConquistas() {
    const dados = calcularDadosConquistas();
    const estadoAnterior = obterConquistasSalvas();
    const desbloqueadasAgora = [];

    conquistasClickBook.forEach(conquista => {
        const jaDesbloqueada = estadoAnterior.some(
            item => item.id === conquista.id
        );

        if (
            !jaDesbloqueada &&
            conquista.verificar(dados)
        ) {
            desbloqueadasAgora.push({
                id: conquista.id,
                desbloqueadaEm: new Date().toISOString()
            });
        }
    });

    const conquistasAtualizadas = [
        ...estadoAnterior,
        ...desbloqueadasAgora
    ];

    salvarConquistas(conquistasAtualizadas);

    renderizarConquistas(
        conquistasClickBook,
        conquistasAtualizadas
    );

    atualizarResumoConquistas(conquistasAtualizadas);

    if (desbloqueadasAgora.length > 0) {
        mostrarNovasConquistas(
            desbloqueadasAgora,
            conquistasAtualizadas
        );
    }

    iniciarFiltrosConquistas(
        conquistasClickBook,
        conquistasAtualizadas
    );
}

// --------------------------------------------
// CALCULAR PROGRESSO DO LEITOR
// --------------------------------------------

function calcularDadosConquistas() {
    const estante = lerLocalStorageConquistas(
        CHAVE_ESTANTE_CONQUISTAS,
        []
    );

    const bookmatch = lerLocalStorageConquistas(
        CHAVE_BOOKMATCH_CONQUISTAS,
        null
    );

    const obras = window.CLICKBOOK_DADOS?.obras || [];

    const estanteValida = Array.isArray(estante)
        ? estante
        : [];

    const idsLivros = new Set(
        estanteValida.map(livro => String(livro.id))
    );

    const livrosDaEstante = obras.filter(
        obra => idsLivros.has(String(obra.id))
    );

    const categorias = new Set(
        livrosDaEstante
            .map(obra => obra.categoria)
            .filter(Boolean)
    );

    const temasCulturais = [
        "cultura",
        "memória",
        "indígena",
        "afro-brasileira",
        "patrimônio",
        "tradição",
        "folclore",
        "popular"
    ];

    const temObraCultural = livrosDaEstante.some(obra => {
        const texto = [
            obra.titulo,
            obra.categoria,
            obra.descricao,
            ...(obra.temas || [])
        ].join(" ");

        const normalizado = normalizarTextoConquistas(texto);

        return temasCulturais.some(tema =>
            normalizado.includes(
                normalizarTextoConquistas(tema)
            )
        );
    });

    return {
        totalLivros: estanteValida.length,

        totalLidos: estanteValida.filter(
            livro => livro.status === "lido"
        ).length,

        totalLendo: estanteValida.filter(
            livro => livro.status === "lendo"
        ).length,

        totalQueroLer: estanteValida.filter(
            livro => livro.status === "quero-ler"
        ).length,

        categoriasDiferentes: categorias.size,

        temObraCultural,

        fezBookMatch: Boolean(
            bookmatch &&
            typeof bookmatch === "object" &&
            (
                bookmatch.perfil ||
                bookmatch.id ||
                bookmatch.nome
            )
        )
    };
}

// --------------------------------------------
// CARREGAR E SALVAR CONQUISTAS
// --------------------------------------------

function obterConquistasSalvas() {
    const salvas = lerLocalStorageConquistas(
        CHAVE_CONQUISTAS,
        []
    );

    return Array.isArray(salvas) ? salvas : [];
}

function salvarConquistas(conquistas) {
    try {
        localStorage.setItem(
            CHAVE_CONQUISTAS,
            JSON.stringify(conquistas)
        );

        return true;
    } catch (erro) {
        console.error(
            "Não foi possível salvar as conquistas:",
            erro
        );

        return false;
    }
}

function lerLocalStorageConquistas(chave, valorPadrao) {
    try {
        const valor = localStorage.getItem(chave);

        return valor ? JSON.parse(valor) : valorPadrao;
    } catch (erro) {
        console.error(`Erro ao ler ${chave}:`, erro);
        return valorPadrao;
    }
}

// --------------------------------------------
// RENDERIZAR CONQUISTAS
// --------------------------------------------

function renderizarConquistas(conquistas, desbloqueadas) {
    const container =
        document.querySelector("#conquistas-grid") ||
        document.querySelector("#lista-conquistas") ||
        document.querySelector("[data-conquistas-grid]");

    if (!container) return;

    const idsDesbloqueados = new Set(
        desbloqueadas.map(item => item.id)
    );

    container.innerHTML = conquistas
        .map(conquista => {
            const desbloqueada = idsDesbloqueados.has(
                conquista.id
            );

            const estado = desbloqueada
                ? desbloqueadas.find(
                    item => item.id === conquista.id
                )
                : null;

            const data = estado?.desbloqueadaEm
                ? new Date(estado.desbloqueadaEm)
                : null;

            const dataFormatada =
                data && !Number.isNaN(data.getTime())
                    ? data.toLocaleDateString("pt-BR")
                    : "";

            return `
                <article
                    class="conquista-card ${desbloqueada ? "desbloqueada" : "bloqueada"}"
                    data-categoria="${escaparHTMLConquistas(conquista.categoria)}"
                    data-status="${desbloqueada ? "desbloqueada" : "bloqueada"}"
                >
                    <div class="conquista-icone" aria-hidden="true">
                        ${desbloqueada ? conquista.icone : "🔒"}
                    </div>

                    <div class="conquista-conteudo">
                        <span class="conquista-categoria">
                            ${escaparHTMLConquistas(conquista.categoria)}
                        </span>

                        <h3>
                            ${escaparHTMLConquistas(conquista.nome)}
                        </h3>

                        <p>
                            ${escaparHTMLConquistas(conquista.descricao)}
                        </p>

                        <span class="conquista-status">
                            ${
                                desbloqueada
                                    ? `Desbloqueada${dataFormatada ? ` em ${dataFormatada}` : ""}`
                                    : "Ainda não desbloqueada"
                            }
                        </span>
                    </div>
                </article>
            `;
        })
        .join("");
}

// --------------------------------------------
// RESUMO E PORCENTAGEM
// --------------------------------------------

function atualizarResumoConquistas(desbloqueadas) {
    const total = conquistasClickBook.length;

    const quantidade = new Set(
        desbloqueadas.map(item => item.id)
    ).size;

    const porcentagem = total > 0
        ? Math.round((quantidade / total) * 100)
        : 0;

    definirTextoConquistas(
        ["#conquistas-desbloqueadas", "[data-total-desbloqueadas]"],
        quantidade
    );

    definirTextoConquistas(
        ["#conquistas-total", "[data-total-conquistas]"],
        total
    );

    definirTextoConquistas(
        ["#conquistas-porcentagem", "[data-conquistas-porcentagem]"],
        `${porcentagem}%`
    );

    const barra =
        document.querySelector("#conquistas-progresso") ||
        document.querySelector("[data-conquistas-progresso]");

    if (barra) {
        if (barra.tagName === "PROGRESS") {
            barra.max = 100;
            barra.value = porcentagem;
        } else {
            barra.style.width = `${porcentagem}%`;
        }

        barra.setAttribute(
            "aria-valuenow",
            String(porcentagem)
        );

        barra.setAttribute("aria-valuemin", "0");
        barra.setAttribute("aria-valuemax", "100");
    }
}

// --------------------------------------------
// FILTROS
// --------------------------------------------

function iniciarFiltrosConquistas(conquistas, desbloqueadas) {
    const filtros = document.querySelectorAll(
        "[data-filtro-conquistas]"
    );

    const container =
        document.querySelector("#conquistas-grid") ||
        document.querySelector("#lista-conquistas") ||
        document.querySelector("[data-conquistas-grid]");

    if (!filtros.length || !container) return;

    const idsDesbloqueados = new Set(
        desbloqueadas.map(item => item.id)
    );

    filtros.forEach(filtro => {
        filtro.addEventListener("click", () => {
            const tipo = filtro.dataset.filtroConquistas;

            filtros.forEach(botao => {
                botao.classList.remove("ativo");
                botao.setAttribute("aria-pressed", "false");
            });

            filtro.classList.add("ativo");
            filtro.setAttribute("aria-pressed", "true");

            const filtradas = conquistas.filter(conquista => {
                const desbloqueada = idsDesbloqueados.has(
                    conquista.id
                );

                if (tipo === "desbloqueadas") {
                    return desbloqueada;
                }

                if (tipo === "bloqueadas") {
                    return !desbloqueada;
                }

                if (
                    tipo &&
                    tipo !== "todas" &&
                    tipo !== "status"
                ) {
                    return normalizarTextoConquistas(
                        conquista.categoria
                    ) === normalizarTextoConquistas(tipo);
                }

                return true;
            });

            renderizarConquistas(filtradas, desbloqueadas);
        });
    });
}

// --------------------------------------------
// NOTIFICAR NOVAS CONQUISTAS
// --------------------------------------------

function mostrarNovasConquistas(novas, todasDesbloqueadas) {
    const aviso =
        document.querySelector("#conquistas-aviso") ||
        document.querySelector("[data-conquistas-aviso]");

    if (!aviso || novas.length === 0) return;

    const nomes = novas
        .map(item => {
            const conquista = conquistasClickBook.find(
                c => c.id === item.id
            );

            return conquista?.nome;
        })
        .filter(Boolean);

    aviso.textContent =
        novas.length === 1
            ? `🏆 Conquista desbloqueada: ${nomes[0]}!`
            : `🏆 Você desbloqueou ${novas.length} conquistas!`;

    aviso.hidden = false;
    aviso.setAttribute("role", "status");

    aviso.dataset.quantidade = String(novas.length);
}

// --------------------------------------------
// UTILITÁRIOS
// --------------------------------------------

function definirTextoConquistas(seletores, texto) {
    for (const seletor of seletores) {
        const elemento = document.querySelector(seletor);

        if (elemento) {
            elemento.textContent = texto;
            return;
        }
    }
}

function normalizarTextoConquistas(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function escaparHTMLConquistas(valor) {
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