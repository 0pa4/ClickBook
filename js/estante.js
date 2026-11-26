
/* ============================================
   CLICKBOOK — ESTANTE PESSOAL
   Compatível com estante.html
============================================ */

document.addEventListener("DOMContentLoaded", iniciarEstante);

const CHAVE_ESTANTE = "clickbook-estante";
const CHAVE_FAVORITOS = "clickbook-favoritos";
const CHAVE_META = "clickbook-meta-anual";

let categoriaAtiva = "todos";
let pesquisaAtual = "";
let ordenacaoAtual = "adicionados";

// ============================================
// INICIALIZAÇÃO
// ============================================

function iniciarEstante() {
    configurarFiltrosEstante();
    configurarEventosEstante();
    carregarMetaAnual();

    renderizarPerfilLiterarioEstante();
    renderizarEstante();
}
// ============================================
// LOCALSTORAGE
// ============================================

function obterEstante() {
    try {
        const dados = JSON.parse(
            localStorage.getItem(CHAVE_ESTANTE) || "[]"
        );

        if (!Array.isArray(dados)) return [];

        // Evita registros duplicados da mesma obra.
        const unicos = new Map();

        dados.forEach(item => {
            if (item?.id != null) {
                unicos.set(String(item.id), {
                    ...item,
                    status: normalizarStatus(item.status)
                });
            }
        });

        return [...unicos.values()];
    } catch (erro) {
        console.error("Erro ao carregar a estante:", erro);
        return [];
    }
}

function salvarEstante(estante) {
    try {
        localStorage.setItem(
            CHAVE_ESTANTE,
            JSON.stringify(estante)
        );
        return true;
    } catch (erro) {
        console.error("Erro ao salvar a estante:", erro);
        exibirAvisoEstante("Não foi possível salvar as alterações.");
        return false;
    }
}

function obterFavoritos() {
    try {
        const dados = JSON.parse(
            localStorage.getItem(CHAVE_FAVORITOS) || "[]"
        );

        if (!Array.isArray(dados)) return [];

        return dados.map(item =>
            String(typeof item === "object" ? item.id : item)
        );
    } catch (erro) {
        console.error("Erro ao carregar favoritos:", erro);
        return [];
    }
}

function normalizarStatus(status) {
    if (status === "ja-li") return "lido";
    if (["quero-ler", "lendo", "lido"].includes(status)) {
        return status;
    }

    return "quero-ler";
}

// ============================================
// OBRAS DA ESTANTE
// ============================================

function obterLivrosEstante() {
    const estante = obterEstante();
    const obras = window.CLICKBOOK_DADOS?.obras || [];
    const favoritos = obterFavoritos();

    return estante
        .map(item => {
            const obra = obras.find(
                livro => String(livro.id) === String(item.id)
            );

            if (!obra) return null;

            return {
                ...obra,
                statusLeitura: normalizarStatus(item.status),
                progresso: limitarProgresso(item.progresso),
                adicionadaEm: item.adicionadaEm || null,
                favorito: favoritos.includes(String(item.id))
            };
        })
        .filter(Boolean);
}

function limitarProgresso(valor) {
    const numero = Number(valor);

    if (!Number.isFinite(numero)) return 0;

    return Math.min(100, Math.max(0, Math.round(numero)));
}

// ============================================
// RENDERIZAÇÃO
// ============================================

function renderizarEstante() {
    const container = document.querySelector("#lista-estante");
    const estadoVazio = document.querySelector("#estante-vazia");

    if (!container) {
        console.error("Não encontrei #lista-estante no estante.html.");
        return;
    }

    const livros = obterLivrosEstante();

    atualizarContadoresEstante(livros);
    atualizarEstatisticas(livros);

    let filtrados = livros.filter(livro => {
        if (categoriaAtiva === "favoritos") {
            return livro.favorito;
        }

        if (categoriaAtiva === "todos") {
            return true;
        }

        return livro.statusLeitura === categoriaAtiva;
    });

    if (pesquisaAtual) {
        const termo = normalizarTexto(pesquisaAtual);

        filtrados = filtrados.filter(livro =>
            normalizarTexto(
                `${livro.titulo} ${livro.autor} ${livro.categoria || ""}`
            ).includes(termo)
        );
    }

    filtrados = ordenarLivros(filtrados);

    container.innerHTML = filtrados.map(criarCardEstante).join("");

    const semResultados = filtrados.length === 0;

    container.hidden = semResultados;

    if (estadoVazio) {
        estadoVazio.hidden = !semResultados;

        const titulo = document.querySelector("#estante-vazia-titulo");
        const texto = document.querySelector("#estante-vazia-texto");

        if (titulo) {
            titulo.textContent = livros.length === 0
                ? "Sua estante está esperando por você"
                : "Nenhum livro encontrado";
        }

        if (texto) {
            texto.textContent = livros.length === 0
                ? "Explore as obras do ClickBook e adicione aquelas que despertam sua curiosidade."
                : "Tente outra pesquisa ou selecione uma categoria diferente.";
        }
    }

    const resumo = document.querySelector("#resumo-estante");

    if (resumo) {
        resumo.textContent = `${filtrados.length} ${
            filtrados.length === 1 ? "livro encontrado" : "livros encontrados"
        }`;
    }
}

// ============================================
// ORDENAÇÃO
// ============================================

function ordenarLivros(livros) {
    const resultado = [...livros];

    resultado.sort((a, b) => {
        if (ordenacaoAtual === "titulo") {
            return compararTexto(a.titulo, b.titulo);
        }

        if (ordenacaoAtual === "titulo-desc") {
            return compararTexto(b.titulo, a.titulo);
        }

        if (ordenacaoAtual === "autor") {
            return compararTexto(a.autor, b.autor);
        }

        // Mais recentemente adicionados primeiro.
        return dataEmNumero(b.adicionadaEm) -
            dataEmNumero(a.adicionadaEm);
    });

    return resultado;
}

function compararTexto(a, b) {
    return String(a || "").localeCompare(
        String(b || ""),
        "pt-BR",
        { sensitivity: "base" }
    );
}

function dataEmNumero(data) {
    if (!data) return 0;

    const numero = new Date(data).getTime();

    return Number.isFinite(numero) ? numero : 0;
}

// ============================================
// CARDS
// ============================================

function criarCardEstante(obra) {
    const id = escaparHTML(obra.id);
    const titulo = escaparHTML(obra.titulo);
    const autor = escaparHTML(obra.autor);
    const status = obra.statusLeitura;

    const capa = obra.capa
        ? `<img
                src="${escaparHTML(obra.capa)}"
                alt="Capa de ${titulo}"
                class="estante-capa-imagem"
                loading="lazy"
            >`
        : `<div class="estante-capa-sem-imagem">
                <span aria-hidden="true">📖</span>
                <strong>${titulo}</strong>
                <small>${autor}</small>
            </div>`;

    return `
        <article class="estante-card" data-obra-id="${id}">

            <a
                href="obra.html?id=${encodeURIComponent(obra.id)}"
                class="estante-card-capa"
                aria-label="Ver detalhes de ${titulo}"
            >
                ${capa}
            </a>

            <div class="estante-card-conteudo">

                <div class="estante-card-etiquetas">
                    <span class="estante-card-status ${status}">
                        ${obterNomeStatus(status)}
                    </span>

                    ${obra.favorito ? `
                        <span class="estante-card-favorito">
                            ♥ Favorito
                        </span>
                    ` : ""}
                </div>

                <h3 class="estante-card-titulo">
                    <a href="obra.html?id=${encodeURIComponent(obra.id)}">
                        ${titulo}
                    </a>
                </h3>

                <p class="estante-card-autor">${autor}</p>

                <label class="estante-label-status" for="status-${id}">
                    Status de leitura
                </label>

                <select
                    id="status-${id}"
                    class="estante-seletor-status"
                    data-acao="alterar-status"
                    data-id="${id}"
                >
                    <option value="quero-ler" ${status === "quero-ler" ? "selected" : ""}>
                        Quero ler
                    </option>

                    <option value="lendo" ${status === "lendo" ? "selected" : ""}>
                        Lendo
                    </option>

                    <option value="lido" ${status === "lido" ? "selected" : ""}>
                        Já li
                    </option>
                </select>

                <button
                    type="button"
                    class="estante-botao-remover"
                    data-acao="remover"
                    data-id="${id}"
                >
                    Remover da estante
                </button>

            </div>
        </article>
    `;
}
// ============================================
// CONTADORES DAS ABAS
// ============================================

function atualizarContadoresEstante(livros) {
    const contagens = {
        todos: livros.length,
        "quero-ler": livros.filter(
            livro => livro.statusLeitura === "quero-ler"
        ).length,
        lendo: livros.filter(
            livro => livro.statusLeitura === "lendo"
        ).length,
        "ja-li": livros.filter(
            livro => livro.statusLeitura === "lido"
        ).length,
        favoritos: livros.filter(livro => livro.favorito).length
    };

    Object.entries(contagens).forEach(([categoria, quantidade]) => {
        const elemento = document.querySelector(
            `#contador-${categoria}`
        );

        if (elemento) {
            elemento.textContent = quantidade;
        }
    });
}

// ============================================
// ESTATÍSTICAS DO TOPO
// ============================================

function atualizarEstatisticas(livros) {
    definirTexto("#total-livros", livros.length);

    definirTexto(
        "#total-lendo",
        livros.filter(livro => livro.statusLeitura === "lendo").length
    );

    definirTexto(
        "#total-lidos",
        livros.filter(livro => livro.statusLeitura === "lido").length
    );

    definirTexto(
        "#total-favoritos",
        obterFavoritos().length
    );
}

function definirTexto(seletor, valor) {
    const elemento = document.querySelector(seletor);

    if (elemento) elemento.textContent = valor;
}

// ============================================
// ABAS / FILTROS
// ============================================

function configurarFiltrosEstante() {
    const filtros = document.querySelectorAll("[data-categoria]");

    filtros.forEach(filtro => {
        filtro.addEventListener("click", () => {
          categoriaAtiva = filtro.dataset.categoria === "ja-li"
    ? "lido"
    : filtro.dataset.categoria || "todos";

            filtros.forEach(botao => {
                const ativo = botao === filtro;

                botao.classList.toggle("ativo", ativo);
                botao.setAttribute("aria-pressed", String(ativo));
            });

            renderizarEstante();
        });
    });
}

// ============================================
// PESQUISA, ORDENAÇÃO E AÇÕES DOS CARDS
// ============================================

function configurarEventosEstante() {
    const pesquisa = document.querySelector("#pesquisa-estante");
    const ordenacao = document.querySelector("#filtro-estante");

    if (pesquisa) {
        pesquisa.addEventListener("input", () => {
            pesquisaAtual = pesquisa.value.trim();
            renderizarEstante();
        });
    }

    if (ordenacao) {
        ordenacao.addEventListener("change", () => {
            ordenacaoAtual = ordenacao.value || "adicionados";
            renderizarEstante();
        });
    }

    document.addEventListener("change", evento => {
        const elemento = evento.target;

        if (elemento.matches('[data-acao="alterar-status"]')) {
            alterarStatusLivro(elemento.dataset.id, elemento.value);
        }

        if (elemento.matches('[data-acao="alterar-progresso"]')) {
            alterarProgressoLivro(
                elemento.dataset.id,
                elemento.value
            );
        }
    });

    document.addEventListener("click", evento => {
        const botao = evento.target.closest('[data-acao="remover"]');

        if (botao) {
            removerLivroEstante(botao.dataset.id);
        }
    });

    const botaoMeta = document.querySelector("#salvar-meta");

    if (botaoMeta) {
        botaoMeta.addEventListener("click", salvarMetaAnual);
    }
}

// ============================================
// ALTERAR STATUS
// ============================================

function alterarStatusLivro(id, novoStatus) {
    const validos = ["quero-ler", "lendo", "lido"];

    if (!validos.includes(novoStatus)) return;

    const estante = obterEstante();
    const item = estante.find(
        livro => String(livro.id) === String(id)
    );

    if (!item) return;

    item.status = novoStatus;

    if (novoStatus === "lido") {
        item.progresso = 100;
    } else if (novoStatus === "quero-ler") {
        item.progresso = 0;
    } else {
        item.progresso = limitarProgresso(item.progresso);

        if (item.progresso === 100) item.progresso = 0;
    }

    if (salvarEstante(estante)) {
        renderizarEstante();
        exibirAvisoEstante("Status de leitura atualizado!");
    }
}

// ============================================
// ALTERAR PROGRESSO
// ============================================

function alterarProgressoLivro(id, valor) {
    if (String(valor).trim() === "") {
        exibirAvisoEstante("Digite um progresso entre 0 e 100.");
        renderizarEstante();
        return;
    }

    const numero = Number(valor);

    if (!Number.isFinite(numero) || numero < 0 || numero > 100) {
        exibirAvisoEstante("O progresso deve ficar entre 0 e 100%.");
        renderizarEstante();
        return;
    }

    const estante = obterEstante();
    const item = estante.find(
        livro => String(livro.id) === String(id)
    );

    if (!item) return;

    item.progresso = limitarProgresso(numero);

    if (item.progresso === 100) {
        item.status = "lido";
    } else {
        item.status = "lendo";
    }

    if (salvarEstante(estante)) {
        renderizarEstante();
        exibirAvisoEstante("Progresso atualizado!");
    }
}

// ============================================
// REMOVER LIVRO
// ============================================

function removerLivroEstante(id) {
    const estante = obterEstante();

    const novaEstante = estante.filter(
        livro => String(livro.id) !== String(id)
    );

    if (novaEstante.length === estante.length) return;

    if (salvarEstante(novaEstante)) {
        renderizarEstante();
        exibirAvisoEstante("Livro removido da sua estante.");
    }
}

// ============================================
// META ANUAL
// ============================================

function carregarMetaAnual() {
    const campo = document.querySelector("#meta-anual");

    if (!campo) return;

    const salva = Number(localStorage.getItem(CHAVE_META));

    if (Number.isFinite(salva) && salva > 0) {
        campo.value = salva;
    }

    atualizarProgressoMeta();
}

function salvarMetaAnual() {
    const campo = document.querySelector("#meta-anual");

    if (!campo) return;

    const meta = Number(campo.value);

    if (!Number.isInteger(meta) || meta < 1) {
        exibirAvisoEstante("Defina uma meta de pelo menos 1 livro.");
        return;
    }

    try {
        localStorage.setItem(CHAVE_META, String(meta));
        atualizarProgressoMeta();
        exibirAvisoEstante("Meta anual salva!");
    } catch (erro) {
        console.error("Erro ao salvar a meta:", erro);
        exibirAvisoEstante("Não foi possível salvar a meta.");
    }
}

function atualizarProgressoMeta() {
    const campo = document.querySelector("#meta-anual");
    const texto = document.querySelector("#texto-meta");
    const barra = document.querySelector("#barra-progresso");
    const progresso = document.querySelector("#progresso-meta");

    if (!campo) return;

    const meta = Math.max(1, Number(campo.value) || 12);
    const lidos = obterLivrosEstante().filter(
        livro => livro.statusLeitura === "lido"
    ).length;

    const porcentagem = Math.min(
        100,
        Math.round((lidos / meta) * 100)
    );

    if (texto) {
        texto.textContent = `${lidos} de ${meta} livros lidos`;
    }

    if (barra) {
        barra.style.width = `${porcentagem}%`;
    }

    if (progresso) {
        progresso.setAttribute("aria-valuemin", "0");
        progresso.setAttribute("aria-valuemax", "100");
        progresso.setAttribute("aria-valuenow", String(porcentagem));
    }
}

// ============================================
// UTILITÁRIOS
// ============================================

function obterNomeStatus(status) {
    const nomes = {
        "quero-ler": "Quero ler",
        lendo: "Lendo",
        lido: "Já li"
    };

    return nomes[normalizarStatus(status)] || "Quero ler";
}

function normalizarTexto(texto) {
    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function escaparHTML(valor) {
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

function exibirAvisoEstante(mensagem) {
    let aviso = document.querySelector("#estante-aviso");

    if (!aviso) {
        aviso = document.createElement("div");
        aviso.id = "estante-aviso";
        aviso.className = "estante-aviso";
        aviso.setAttribute("role", "status");
        aviso.setAttribute("aria-live", "polite");
        document.body.appendChild(aviso);
    }

    aviso.textContent = mensagem;
    aviso.classList.add("visivel");

    window.clearTimeout(aviso._temporizador);

    aviso._temporizador = window.setTimeout(() => {
        aviso.classList.remove("visivel");
    }, 3000);
}
// ============================================
// PERFIL LITERÁRIO — BOOKMATCH
// ============================================

function renderizarPerfilLiterarioEstante() {
    const container = document.querySelector(
        "#perfil-literario-conteudo"
    );

    if (!container) return;

    let resultado;

    try {
        resultado = JSON.parse(
            localStorage.getItem("clickbook-bookmatch") || "null"
        );
    } catch (erro) {
        console.error("Erro ao carregar perfil literário:", erro);
    }

    const principal = resultado?.perfilPrincipalDados;
    const secundario = resultado?.perfilSecundarioDados;

    // Ainda não realizou o quiz ou possui um resultado antigo.
    if (!principal || !secundario) {
        container.innerHTML = `
            <div class="perfil-literario-convite">

                <div class="perfil-literario-convite-icone">
                    📖
                </div>

                <div class="perfil-literario-convite-texto">
                    <span class="sobretitulo">
                        Uma descoberta espera por você
                    </span>

                    <h3>Qual é a sua personalidade literária?</h3>

                    <p>
                        Responda ao BookMatch e descubra seu perfil
                        literário. Seu resultado aparecerá aqui,
                        junto da sua coleção.
                    </p>

                    <a
                        href="bookmatch.html"
                        class="botao botao-principal"
                    >
                        Descobrir meu perfil
                    </a>
                </div>

            </div>
        `;

        return;
    }

    const criarEtiquetas = itens => {
        if (!Array.isArray(itens)) return "";

        return itens.map(item => `
            <span class="perfil-literario-etiqueta">
                ${escaparHTML(item)}
            </span>
        `).join("");
    };

    container.innerHTML = `

        <div class="perfil-literario-layout">

            <!-- PERFIL PRINCIPAL -->
            <article class="perfil-literario-principal">

                <div class="perfil-literario-identidade">

                    <div class="perfil-literario-emoji">
                        ${escaparHTML(principal.emoji || "📚")}
                    </div>

                    <div>
                        <span class="perfil-literario-sobretitulo">
                            Seu perfil principal
                        </span>

                        <h3>
                            ${escaparHTML(principal.nome)}
                        </h3>
                    </div>

                </div>

                <p class="perfil-literario-descricao">
                    ${escaparHTML(principal.descricao)}
                </p>

                <div class="perfil-literario-grupo">

                    <h4>Seus gêneros literários</h4>

                    <div class="perfil-literario-etiquetas">
                        ${criarEtiquetas(principal.generos)}
                    </div>

                </div>

                <div class="perfil-literario-grupo">

                    <h4>Temas que despertam seu interesse</h4>

                    <div class="perfil-literario-etiquetas">
                        ${criarEtiquetas(principal.temas)}
                    </div>

                </div>

                <div class="perfil-literario-grupo">

                    <h4>Suas características</h4>

                    <div class="perfil-literario-etiquetas">
                        ${criarEtiquetas(principal.caracteristicas)}
                    </div>

                </div>

            </article>


            <!-- PERFIL SECUNDÁRIO -->
            <aside class="perfil-literario-secundario">

                <span class="perfil-literario-sobretitulo">
                    Seu lado complementar
                </span>

                <div class="perfil-literario-secundario-emoji">
                    ${escaparHTML(secundario.emoji || "✨")}
                </div>

                <h3>
                    ${escaparHTML(secundario.nome)}
                </h3>

                <p>
                    ${escaparHTML(secundario.descricao)}
                </p>

                <div class="perfil-literario-grupo">

                    <h4>Também combina com você</h4>

                    <div class="perfil-literario-etiquetas">
                        ${criarEtiquetas(secundario.generos)}
                    </div>

                </div>

            </aside>

        </div>


        <!-- ATUALIZAR RESULTADO -->
        <div class="perfil-literario-rodape">

            <span>
                ✦ Resultado da sua jornada no BookMatch
            </span>

            <a href="bookmatch.html">
                Refazer quiz →
            </a>

        </div>

    `;
}