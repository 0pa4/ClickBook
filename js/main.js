// ============================================
// CLICKBOOK — FUNÇÕES GERAIS
// Arquivo: js/main.js
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    iniciarMenuMobile();
    atualizarAnoRodape();
    carregarObrasDestaque();
    iniciarCompartilhamento();
    iniciarNavegacaoAtiva();
});

// ============================================
// NAVEGAÇÃO — PÁGINA ATUAL
// ============================================

function iniciarNavegacaoAtiva() {
    const paginaAtual = window.location.pathname
        .split("/")
        .pop();

    const links = document.querySelectorAll(
        ".navegacao .nav-link, .navegacao-mobile a"
    );

    links.forEach(link => {
        const destino = link.getAttribute("href");

        if (destino === paginaAtual) {
            link.classList.add("ativo");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("ativo");
            link.removeAttribute("aria-current");
        }
    });
}
// ============================================
// MENU MOBILE
// ============================================

function iniciarMenuMobile() {
    const botao = document.getElementById("menu-mobile");
    const menu = document.getElementById("navegacao-mobile");

    if (!botao || !menu) return;

    botao.addEventListener("click", () => {
        const aberto = botao.getAttribute("aria-expanded") === "true";

        menu.hidden = aberto;
        botao.setAttribute("aria-expanded", String(!aberto));
        botao.setAttribute(
            "aria-label",
            aberto ? "Abrir menu" : "Fechar menu"
        );
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menu.hidden = true;
            botao.setAttribute("aria-expanded", "false");
            botao.setAttribute("aria-label", "Abrir menu");
        });
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            menu.hidden = true;
            botao.setAttribute("aria-expanded", "false");
            botao.setAttribute("aria-label", "Abrir menu");
        }
    });
}


// ============================================
// ATUALIZAR ANO DO RODAPÉ
// ============================================

function atualizarAnoRodape() {
    const ano = document.getElementById("ano-atual");

    if (ano) {
        ano.textContent = new Date().getFullYear();
    }
}


// ============================================
// CARREGAR OBRAS EM DESTAQUE
// ============================================

function carregarObrasDestaque() {
    const container = document.getElementById("obras-destaque");

    if (!container) return;

    const dados = window.CLICKBOOK_DADOS;

    if (!dados || !Array.isArray(dados.obras)) {
        exibirMensagem(
            container,
            "Não foi possível carregar as obras. Verifique o arquivo dados.js."
        );
        return;
    }

    const obras = dados.obras
        .filter((obra) => obra.destaque)
        .slice(0, 4);

    if (obras.length === 0) {
        exibirMensagem(container, "Novas obras serão adicionadas em breve.");
        return;
    }

    container.replaceChildren();

    obras.forEach((obra) => {
        container.appendChild(criarCardObra(obra));
    });
}


// ============================================
// CRIAR CARD DE LIVRO
// ============================================

function criarCardObra(obra) {
    const card = document.createElement("article");
    card.className = "obra-card";

    const capa = document.createElement("div");
    capa.className = "obra-capa";

    if (obra.capa) {
        const imagem = document.createElement("img");

        imagem.src = obra.capa;
        imagem.alt = `Capa de ${obra.titulo}`;
        imagem.loading = "lazy";

        imagem.addEventListener("error", () => {
            imagem.remove();
            capa.textContent = "ClickBook";
            capa.classList.add("obra-capa-sem-imagem");
        });

        capa.appendChild(imagem);
    } else {
        capa.classList.add("obra-capa-sem-imagem");

        const textoCapa = document.createElement("span");
        textoCapa.textContent = "ClickBook";
        capa.appendChild(textoCapa);
    }

    const conteudo = document.createElement("div");
    conteudo.className = "obra-card-conteudo";

    const categoria = document.createElement("span");
    categoria.className = "obra-card-categoria";
    categoria.textContent = obra.categoria || "Literatura";

    const titulo = document.createElement("h3");
    titulo.className = "obra-card-titulo";

    const link = document.createElement("a");
    link.href = `obra.html?id=${encodeURIComponent(obra.id)}`;
    link.textContent = obra.titulo;

    titulo.appendChild(link);

    const autor = document.createElement("p");
    autor.className = "obra-card-autor";
    autor.textContent = obra.autor || "Autoria não informada";

    const descricao = document.createElement("p");
    descricao.className = "obra-card-descricao";
    descricao.textContent = obra.descricao || "";

    conteudo.append(categoria, titulo, autor, descricao);
    card.append(capa, conteudo);

    return card;
}


// ============================================
// MENSAGENS DE ESTADO
// ============================================

function exibirMensagem(container, mensagem) {
    container.replaceChildren();

    const paragrafo = document.createElement("p");
    paragrafo.className = "mensagem-carregamento";
    paragrafo.textContent = mensagem;

    container.appendChild(paragrafo);
}
// ============================================
// COMPARTILHAMENTO DO CLICKBOOK
// ============================================

function iniciarCompartilhamento() {
    const botao = document.getElementById("btn-compartilhar");

    if (!botao) return;

    botao.addEventListener("click", async () => {
        const dadosCompartilhamento = {
            title: "ClickBook",
            text: "Conheça o ClickBook! Explore obras, escritores e histórias que conectam pessoas e culturas.",
            url: window.location.href
        };

        // Compartilhamento nativo
        if (navigator.share) {
            try {
                await navigator.share(dadosCompartilhamento);
                return;
            } catch (erro) {
                if (erro.name === "AbortError") return;
            }
        }

        // Alternativa: copiar o link
        try {
            await navigator.clipboard.writeText(window.location.href);

            if (window.ClickBookAnimacoes) {
                window.ClickBookAnimacoes.notificar(
                    "Link do ClickBook copiado!",
                    "🔗"
                );
            } else {
                alert("Link do ClickBook copiado!");
            }

        } catch (erro) {
            alert("Não foi possível compartilhar automaticamente. Copie o endereço da página.");
        }
    });
}