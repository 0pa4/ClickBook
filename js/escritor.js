
// ============================================
// CLICKBOOK — PÁGINA INDIVIDUAL DO ESCRITOR
// Arquivo: js/escritor.js
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    iniciarPaginaEscritor();
});

// ============================================
// INICIALIZAÇÃO
// ============================================

function iniciarPaginaEscritor() {
    const id = obterIdEscritorURL();
    const escritor = buscarEscritorPorId(id);

    if (!escritor) {
        exibirEscritorNaoEncontrado();
        return;
    }

    preencherDadosEscritor(escritor);
    renderizarObrasEscritor(escritor);
    renderizarTemasEscritor(escritor);
    renderizarInformacoesExtras(escritor);
    renderizarEscritoresRelacionados(escritor);
}

// ============================================
// OBTER ID PELA URL
// ============================================

function obterIdEscritorURL() {
    const parametros = new URLSearchParams(window.location.search);
    return parametros.get("id");
}

// ============================================
// BUSCAR ESCRITOR
// ============================================

function buscarEscritorPorId(id) {
    if (!id) return null;

    const escritores = window.CLICKBOOK_DADOS?.escritores || [];

    return escritores.find(
        escritor => String(escritor.id) === String(id)
    ) || null;
}

// ============================================
// PREENCHER DADOS DO ESCRITOR
// ============================================

function preencherDadosEscritor(escritor) {
    definirTexto("#nome-escritor", escritor.nome);
    definirTexto("#breadcrumb-escritor", escritor.nome);

    definirTexto(
        "#periodo-escritor",
        escritor.periodo || "Período não cadastrado"
    );

    definirTexto(
        "#frase-escritor",
        escritor.frase || ""
    );

    definirTexto(
        "#origem-escritor",
        escritor.origem || "Origem não cadastrada"
    );

    definirTexto(
        "#biografia-escritor",
        escritor.biografia || escritor.descricao || ""
    );

    definirTexto(
        "#estilo-escritor",
        escritor.estilo || "Informação em construção."
    );

    definirTexto(
        "#contexto-escritor",
        escritor.contexto || "Informação em construção."
    );

    definirTexto(
        "#legado-escritor",
        escritor.legado || "Informação em construção."
    );

    definirTexto(
        "#quantidade-obras",
        obterObrasDoEscritor(escritor).length
    );

    atualizarImagemEscritor(escritor);
    atualizarTituloPagina(escritor);
}

// ============================================
// ATUALIZAR IMAGEM
// ============================================

function atualizarImagemEscritor(escritor) {
    const imagem = document.querySelector("#imagem-escritor");

    if (!imagem) return;

    const areaImagem = imagem.closest(".escritor-perfil-imagem");

    if (escritor.imagem) {
        imagem.src = escritor.imagem;
        imagem.alt = `Retrato de ${escritor.nome}`;
        imagem.hidden = false;

        if (areaImagem) {
            areaImagem.classList.remove("sem-imagem");
        }

        imagem.onerror = () => {
            imagem.hidden = true;

            if (areaImagem) {
                areaImagem.classList.add("sem-imagem");
            }
        };
    } else {
        imagem.hidden = true;

        if (areaImagem) {
            areaImagem.classList.add("sem-imagem");
        }
    }
}

// ============================================
// TÍTULO DA ABA
// ============================================

function atualizarTituloPagina(escritor) {
    document.title = `${escritor.nome} | ClickBook`;
}

// ============================================
// LOCALIZAR OBRAS PELOS IDs
// ============================================

function obterObrasDoEscritor(escritor) {
    const todasObras = window.CLICKBOOK_DADOS?.obras || [];

    const idsObras = Array.isArray(escritor.obras)
        ? escritor.obras
        : [];

    return todasObras.filter(obra =>
        idsObras.some(id =>
            String(id) === String(obra.id)
        )
    );
}

// ============================================
// RENDERIZAR OBRAS
// ============================================

function renderizarObrasEscritor(escritor) {
    const container = document.querySelector("#lista-obras-escritor");

    if (!container) return;

    const obras = obterObrasDoEscritor(escritor);

    if (obras.length === 0) {
        container.innerHTML = `
            <div class="escritor-vazio">
                <h3>Obras em construção</h3>

                <p>
                    Estamos organizando o catálogo para apresentar
                    as obras deste escritor.
                </p>

                <a href="obras.html" class="escritor-obra-link">
                    Explorar catálogo →
                </a>
            </div>
        `;

        return;
    }

    container.innerHTML = obras
        .map(criarCardObraEscritor)
        .join("");
}

// ============================================
// CARD DE OBRA
// ============================================

function criarCardObraEscritor(obra) {
    const capa = obra.capa
        ? `
            <img
                src="${escaparHTMLEscritor(obra.capa)}"
                alt="Capa de ${escaparHTMLEscritor(obra.titulo)}"
                loading="lazy"
            >
        `
        : `
            <div class="escritor-obra-sem-capa">
                <span aria-hidden="true">📖</span>
                <strong>${escaparHTMLEscritor(obra.titulo)}</strong>
            </div>
        `;

    return `
        <article class="escritor-obra-card">

            <div class="escritor-obra-capa">
                ${capa}
            </div>

            <div class="escritor-obra-info">

                <span class="escritor-obra-categoria">
                    ${escaparHTMLEscritor(
                        obra.categoria || "Literatura"
                    )}
                </span>

                <h3>
                    ${escaparHTMLEscritor(obra.titulo)}
                </h3>

                <p>
                    ${escaparHTMLEscritor(
                        obra.descricao || ""
                    )}
                </p>

                <a
                    href="obra.html?id=${encodeURIComponent(obra.id)}"
                    class="escritor-obra-link"
                >
                    Conhecer obra →
                </a>

            </div>

        </article>
    `;
}

// ============================================
// RENDERIZAR TEMAS
// ============================================

function renderizarTemasEscritor(escritor) {
    const container = document.querySelector("#temas-escritor");

    if (!container) return;

    const temas = Array.isArray(escritor.temas)
        ? escritor.temas
        : [];

    if (temas.length === 0) {
        container.innerHTML = `
            <p class="escritor-vazio">
                Os temas deste escritor serão adicionados em breve.
            </p>
        `;

        return;
    }

    container.innerHTML = temas
        .map(tema => `
            <span class="escritor-tema">
                ${escaparHTMLEscritor(tema)}
            </span>
        `)
        .join("");
}

// ============================================
// INFORMAÇÕES EXTRAS
// ============================================

function renderizarInformacoesExtras(escritor) {
    const categorias = Array.isArray(escritor.categoria)
        ? escritor.categoria
        : [escritor.categoria || "Literatura"];

    const containerCategorias = document.querySelector(
        "#categorias-escritor"
    );

    if (containerCategorias) {
        containerCategorias.innerHTML = categorias
            .map(categoria => `
                <span>
                    ${escaparHTMLEscritor(
                        formatarCategoriaEscritor(categoria)
                    )}
                </span>
            `)
            .join("");
    }

    const resumoObras = document.querySelector(
        "#resumo-obras-escritor"
    );

    if (resumoObras) {
        const quantidade = obterObrasDoEscritor(escritor).length;

        resumoObras.textContent =
            quantidade === 1
                ? "1 obra cadastrada no catálogo."
                : `${quantidade} obras cadastradas no catálogo.`;
    }

    const secaoVazia = document.querySelector(
        "#obras-escritor-vazio"
    );

    if (secaoVazia) {
        secaoVazia.hidden =
            obterObrasDoEscritor(escritor).length > 0;
    }
}

// ============================================
// FORMATAR CATEGORIAS
// ============================================

function formatarCategoriaEscritor(categoria) {
    const categorias = {
        "literatura-indigena": "Literatura indígena",
        "literatura-negra": "Literatura negra",
        "literatura-marginal": "Literatura marginal",
        "literatura-classica": "Literatura clássica",
        "literatura-regional": "Literatura regional",
        "literatura-contemporanea": "Literatura contemporânea"
    };

    return categorias[categoria] || categoria;
}

// ============================================
// ESCRITORES RELACIONADOS
// ============================================

function renderizarEscritoresRelacionados(escritor) {
    const container = document.querySelector(
        "#escritores-relacionados"
    );

    if (!container) return;

    const escritores = window.CLICKBOOK_DADOS?.escritores || [];

    const relacionados = escritores
        .filter(outro =>
            outro.id !== escritor.id &&
            outro.categoria === escritor.categoria
        )
        .slice(0, 3);

    if (relacionados.length === 0) {
        container.innerHTML = "";
        return;
    }

    container.innerHTML = relacionados
        .map(outro => `
            <a
                href="escritor.html?id=${encodeURIComponent(outro.id)}"
                class="escritor-relacionado-card"
            >

                <div class="escritor-relacionado-imagem">
                    <img
                        src="${escaparHTMLEscritor(outro.imagem || "")}"
                        alt="Retrato de ${escaparHTMLEscritor(outro.nome)}"
                        loading="lazy"
                    >
                </div>

                <div class="escritor-relacionado-info">
                    <h3>
                        ${escaparHTMLEscritor(outro.nome)}
                    </h3>

                    <p>
                        ${escaparHTMLEscritor(outro.origem || "")}
                    </p>
                </div>

            </a>
        `)
        .join("");
}

// ============================================
// ESCRITOR NÃO ENCONTRADO
// ============================================

function exibirEscritorNaoEncontrado() {
    const container = document.querySelector(
        "#escritor-nao-encontrado"
    );

    if (container) {
        container.hidden = false;
    }

    const conteudo = document.querySelector(
        ".escritor-pagina"
    );

    if (conteudo) {
        conteudo.hidden = true;
    }

    document.title = "Escritor não encontrado | ClickBook";
}

// ============================================
// UTILITÁRIOS
// ============================================

function definirTexto(seletor, valor) {
    const elemento = document.querySelector(seletor);

    if (elemento) {
        elemento.textContent = valor ?? "";
    }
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