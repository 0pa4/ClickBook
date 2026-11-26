
/* ========================================
   CLICKBOOK — CATÁLOGO DE OBRAS
   Arquivo: js/obras.js
   ======================================== */

const OBRAS_POR_PAGINA = 12;

let obrasFiltradas = [];
let paginaAtual = 1;
let buscaAtual = "";
let categoriaAtual = "";
let ordenacaoAtual = "titulo-asc";

function iniciarCatalogoObras() {
    const lista = document.getElementById("lista-obras");

    if (!lista) return;

    const dados = window.CLICKBOOK_DADOS;

    if (!dados || !Array.isArray(dados.obras)) {
        lista.innerHTML = `
            <div class="obras-vazio">
                <h2>Não foi possível carregar as obras</h2>
                <p>Confira se o arquivo dados.js está carregado corretamente.</p>
            </div>
        `;
        return;
    }

    configurarPesquisaObras();
    configurarFiltrosObras();
    configurarOrdenacaoObras();
    configurarLimpezaFiltros();
    configurarVerTodasObras();

    aplicarFiltrosObras();
}

function configurarPesquisaObras() {
    const pesquisa = document.getElementById("pesquisa-obras");
    const limparPesquisa = document.getElementById("limpar-pesquisa");

    if (pesquisa) {
        pesquisa.addEventListener("input", () => {
            buscaAtual = pesquisa.value.trim();
            paginaAtual = 1;
            aplicarFiltrosObras();
        });
    }

    if (limparPesquisa) {
        limparPesquisa.addEventListener("click", () => {
            if (pesquisa) pesquisa.value = "";

            buscaAtual = "";
            paginaAtual = 1;
            aplicarFiltrosObras();
        });
    }
}

function configurarFiltrosObras() {
    const filtro = document.getElementById("filtro-genero");

    if (!filtro) return;

    filtro.addEventListener("change", () => {
        categoriaAtual = filtro.value;
        paginaAtual = 1;
        aplicarFiltrosObras();
    });
}

function configurarOrdenacaoObras() {
    const ordenacao = document.getElementById("ordenacao-obras");

    if (!ordenacao) return;

    if (ordenacao.value) {
        ordenacaoAtual = ordenacao.value;
    }

    ordenacao.addEventListener("change", () => {
        ordenacaoAtual = ordenacao.value;
        paginaAtual = 1;
        aplicarFiltrosObras();
    });
}

function configurarLimpezaFiltros() {
    const botao = document.getElementById("limpar-filtros");

    if (!botao) return;

    botao.addEventListener("click", limparFiltrosObras);
}

function configurarVerTodasObras() {
    const botao = document.getElementById("ver-todas-obras");

    if (!botao) return;

    botao.addEventListener("click", limparFiltrosObras);
}

function limparFiltrosObras() {
    const pesquisa = document.getElementById("pesquisa-obras");
    const filtro = document.getElementById("filtro-genero");
    const ordenacao = document.getElementById("ordenacao-obras");

    if (pesquisa) pesquisa.value = "";
    if (filtro) filtro.value = "";
    if (ordenacao) ordenacao.value = "titulo-asc";

    buscaAtual = "";
    categoriaAtual = "";
    ordenacaoAtual = "titulo-asc";
    paginaAtual = 1;

    aplicarFiltrosObras();
}

function aplicarFiltrosObras() {
    const todasObras = window.CLICKBOOK_DADOS?.obras || [];
    const termo = normalizarTexto(buscaAtual);
    const categoria = normalizarTexto(categoriaAtual);

    obrasFiltradas = todasObras.filter((obra) => {
        const temas = Array.isArray(obra.temas) ? obra.temas : [];

        const textoPesquisa = normalizarTexto([
            obra.titulo,
            obra.autor,
            obra.categoria,
            obra.descricao,
            ...temas
        ].filter(Boolean).join(" "));

        const correspondePesquisa =
            !termo || textoPesquisa.includes(termo);

        const categoriasObra = [
            obra.categoria,
            ...temas
        ].filter(Boolean).map(normalizarTexto);

        const correspondeCategoria =
            !categoria ||
            categoriasObra.some((item) => item === categoria);

        return correspondePesquisa && correspondeCategoria;
    });

    ordenarObras();

    const totalPaginas = Math.ceil(
        obrasFiltradas.length / OBRAS_POR_PAGINA
    );

    if (paginaAtual > totalPaginas) {
        paginaAtual = Math.max(1, totalPaginas);
    }

    renderizarObras();
}

function ordenarObras() {
    const comparadorTexto = (a, b) =>
        String(a || "").localeCompare(
            String(b || ""),
            "pt-BR",
            { sensitivity: "base" }
        );

    const obterAno = (obra) => {
        if (obra.ano === null || obra.ano === undefined || obra.ano === "") {
            return null;
        }

        const ano = Number(obra.ano);

        return Number.isFinite(ano) ? ano : null;
    };

    switch (ordenacaoAtual) {
        case "titulo-asc":
        case "titulo":
        case "az":
            obrasFiltradas.sort((a, b) =>
                comparadorTexto(a.titulo, b.titulo)
            );
            break;

        case "titulo-desc":
        case "za":
            obrasFiltradas.sort((a, b) =>
                comparadorTexto(b.titulo, a.titulo)
            );
            break;

        case "autor-asc":
        case "autor":
            obrasFiltradas.sort((a, b) =>
                comparadorTexto(a.autor, b.autor)
            );
            break;

        case "ano-asc":
        case "antigos":
            obrasFiltradas.sort((a, b) => {
                const anoA = obterAno(a);
                const anoB = obterAno(b);

                if (anoA === null && anoB === null) return 0;
                if (anoA === null) return 1;
                if (anoB === null) return -1;

                return anoA - anoB;
            });
            break;

        case "ano-desc":
        case "recentes":
            obrasFiltradas.sort((a, b) => {
                const anoA = obterAno(a);
                const anoB = obterAno(b);

                if (anoA === null && anoB === null) return 0;
                if (anoA === null) return 1;
                if (anoB === null) return -1;

                return anoB - anoA;
            });
            break;

        default:
            obrasFiltradas.sort((a, b) =>
                comparadorTexto(a.titulo, b.titulo)
            );
    }
}

function renderizarObras() {
    const lista = document.getElementById("lista-obras");

    if (!lista) return;

    const inicio = (paginaAtual - 1) * OBRAS_POR_PAGINA;
    const obrasPagina = obrasFiltradas.slice(
        inicio,
        inicio + OBRAS_POR_PAGINA
    );

    lista.innerHTML = "";

    if (obrasPagina.length === 0) {
        const termoSecreto = normalizarTexto(buscaAtual);

        if (termoSecreto === "biblioteca secreta") {
            lista.innerHTML = `
                <div class="biblioteca-secreta">
                    <div class="biblioteca-secreta-brilho">✧</div>

                    <span class="biblioteca-secreta-etiqueta">
                        REGISTRO NÃO IDENTIFICADO
                    </span>

                    <h2>Você encontrou algo...</h2>

                    <p class="biblioteca-secreta-frase">
                        "Nem todas as histórias foram catalogadas.
                        Algumas preferem esperar por leitores curiosos."
                    </p>

                    <div class="biblioteca-secreta-livro">
                        <span aria-hidden="true">📖</span>
                    </div>

                    <h3>Biblioteca Oculta</h3>

                    <p>
                        Este registro não deveria aparecer aqui.
                        Talvez exista muito mais nesta biblioteca
                        do que os olhos conseguem encontrar.
                    </p>

                    <button
                        type="button"
                        class="biblioteca-secreta-botao"
                        data-easter-egg="biblioteca"
                        data-easter-mensagem="Você encontrou a Biblioteca Oculta! 🗝️ Dizem que existem histórias que nunca foram adicionadas ao catálogo, páginas que guardam memórias e caminhos que só aparecem para quem tem curiosidade suficiente para procurar. Parabéns por encontrar uma das passagens escondidas do ClickBook!"
                    >
                        Investigar descoberta <span>→</span>
                    </button>

                    <span class="biblioteca-secreta-codigo">
                        CB // ARQUIVO 000
                    </span>
                </div>
            `;
        } else {
            lista.innerHTML = `
                <div class="obras-vazio">
                    <h2>Nenhuma obra encontrada</h2>
                    <p>
                        Tente mudar a pesquisa ou remover alguns filtros
                        para encontrar outras obras.
                    </p>
                    <button
                        type="button"
                        class="botao"
                        id="botao-limpar-vazio"
                    >
                        Limpar filtros
                    </button>
                </div>
            `;

            document
                .getElementById("botao-limpar-vazio")
                ?.addEventListener("click", limparFiltrosObras);
        }

        renderizarPaginacao(0);
        atualizarContagemObras(0);
        return;
    }

    obrasPagina.forEach((obra) => {
        lista.appendChild(criarCardCatalogo(obra));
    });

    renderizarPaginacao(obrasFiltradas.length);
    atualizarContagemObras(obrasFiltradas.length);
}

function criarCardCatalogo(obra) {
    const card = document.createElement("article");
    card.className = "obra-card";

    const link = document.createElement("a");
    link.className = "obra-card-link";
    link.href = `obra.html?id=${encodeURIComponent(obra.id)}`;
    link.setAttribute("aria-label", `Ver detalhes de ${obra.titulo}`);

    const capa = document.createElement("div");
    capa.className = "obra-card-capa";

    if (obra.capa) {
        const imagem = document.createElement("img");
        imagem.src = obra.capa;
        imagem.alt = `Capa do livro ${obra.titulo}`;
        imagem.loading = "lazy";

        imagem.onerror = () => {
            imagem.remove();
            capa.appendChild(criarCapaAlternativa(obra));
        };

        capa.appendChild(imagem);
    } else {
        capa.appendChild(criarCapaAlternativa(obra));
    }

    const conteudo = document.createElement("div");
    conteudo.className = "obra-card-conteudo";

    const categoria = document.createElement("span");
    categoria.className = "obra-card-categoria";
    categoria.textContent = obra.categoria || "Literatura";

    const titulo = document.createElement("h3");
    titulo.className = "obra-card-titulo";
    titulo.textContent = obra.titulo || "Obra sem título";

    const autor = document.createElement("p");
    autor.className = "obra-card-autor";
    autor.textContent = obra.autor
        ? `Por ${obra.autor}`
        : "Autor não informado";

    const temas = document.createElement("div");
    temas.className = "obra-card-temas";
    temas.setAttribute("aria-label", "Tópicos da obra");

    const listaTemas = Array.isArray(obra.temas)
        ? obra.temas.filter((tema) =>
            typeof tema === "string" && tema.trim()
        )
        : [];

    if (listaTemas.length > 0) {
        listaTemas.forEach((tema) => {
            const etiqueta = document.createElement("span");
            etiqueta.className = "obra-card-tema";
            etiqueta.textContent = tema;
            temas.appendChild(etiqueta);
        });
    } else {
        const semTemas = document.createElement("span");
        semTemas.className = "obra-card-sem-temas";
        semTemas.textContent = "Tópicos não cadastrados";
        temas.appendChild(semTemas);
    }

    conteudo.append(categoria, titulo, autor, temas);
    link.append(capa, conteudo);
    card.appendChild(link);

    return card;
}

function criarCapaAlternativa(obra) {
    const alternativa = document.createElement("div");
    alternativa.className = "obra-capa-sem-imagem";

    const simbolo = document.createElement("span");
    simbolo.textContent = "✦";

    const titulo = document.createElement("span");
    titulo.textContent = obra.titulo || "ClickBook";

    alternativa.append(simbolo, titulo);

    return alternativa;
}

function renderizarPaginacao(total) {
    const paginacao =
        document.getElementById("obras-paginacao") ||
        document.getElementById("paginacao-obras");

    if (!paginacao) return;

    paginacao.innerHTML = "";

    const totalPaginas = Math.ceil(total / OBRAS_POR_PAGINA);

    if (totalPaginas <= 1) return;

    const criarBotao = (texto, pagina, opcoes = {}) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.textContent = texto;

        if (opcoes.ativo) {
            botao.classList.add("ativo");
            botao.setAttribute("aria-current", "page");
        }

        if (opcoes.desabilitado) {
            botao.disabled = true;
        }

        botao.dataset.pagina = pagina;

        botao.addEventListener("click", () => {
            if (pagina < 1 || pagina > totalPaginas) return;

            paginaAtual = pagina;
            renderizarObras();

            document
                .getElementById("lista-obras")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
        });

        return botao;
    };

    paginacao.appendChild(
        criarBotao("Anterior", paginaAtual - 1, {
            desabilitado: paginaAtual === 1
        })
    );

    for (let pagina = 1; pagina <= totalPaginas; pagina++) {
        paginacao.appendChild(
            criarBotao(String(pagina), pagina, {
                ativo: pagina === paginaAtual
            })
        );
    }

    paginacao.appendChild(
        criarBotao("Próxima", paginaAtual + 1, {
            desabilitado: paginaAtual === totalPaginas
        })
    );
}

function atualizarContagemObras(total) {
    const contagem = document.getElementById("contagem-obras");
    const resumo = document.getElementById("resumo-resultados");
    const vazio = document.getElementById("catalogo-vazio");

    if (contagem) {
        contagem.textContent = total;
    }

    if (resumo) {
        resumo.textContent = total === 1
            ? "1 obra encontrada"
            : `${total} obras encontradas`;
    }

    if (vazio) {
        vazio.hidden = total !== 0;
    }
}

function normalizarTexto(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[-_]/g, " ")
        .trim();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarCatalogoObras);
} else {
    iniciarCatalogoObras();
}
