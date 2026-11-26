
/* ==========================================
   CLICKBOOK — MICROINTERAÇÕES GERAIS
========================================== */

(() => {
    "use strict";

    let temporizadorNotificacao;

    // ----------------------------------------
    // NOTIFICAÇÕES
    // ----------------------------------------

    function notificar(mensagem, icone = "✓") {
        let elemento = document.querySelector("#cb-notificacao");

        if (!elemento) {
            elemento = document.createElement("div");
            elemento.id = "cb-notificacao";
            elemento.className = "cb-notificacao";
            elemento.setAttribute("role", "status");
            elemento.setAttribute("aria-live", "polite");

            elemento.innerHTML = `
                <span class="cb-notificacao-icone" aria-hidden="true"></span>
                <span class="cb-notificacao-texto"></span>
            `;

            document.body.appendChild(elemento);
        }

        clearTimeout(temporizadorNotificacao);

        elemento.querySelector(".cb-notificacao-icone").textContent = icone;
        elemento.querySelector(".cb-notificacao-texto").textContent = mensagem;

        elemento.classList.remove("cb-notificacao-visivel");
        void elemento.offsetWidth;
        elemento.classList.add("cb-notificacao-visivel");

        temporizadorNotificacao = setTimeout(() => {
            elemento.classList.remove("cb-notificacao-visivel");
        }, 2800);
    }

    // ----------------------------------------
    // PARTÍCULAS
    // ----------------------------------------

    function criarParticulas(elemento, simbolos = ["✦", "✧", "·", "✦"]) {
        if (!elemento) return;

        elemento.querySelector(".cb-favorito-particulas")?.remove();

        const camada = document.createElement("span");
        camada.className = "cb-favorito-particulas";
        camada.setAttribute("aria-hidden", "true");

        const direcoes = [
            [-18, -15],
            [17, -20],
            [-22, 5],
            [22, 6]
        ];

        direcoes.forEach(([x, y], indice) => {
            const particula = document.createElement("span");

            particula.className = "cb-particula";
            particula.textContent = simbolos[indice % simbolos.length];
            particula.style.setProperty("--cb-x", `${x}px`);
            particula.style.setProperty("--cb-y", `${y}px`);
            particula.style.animationDelay = `${indice * 40}ms`;

            camada.appendChild(particula);
        });

        if (getComputedStyle(elemento).position === "static") {
            elemento.style.position = "relative";
        }

        elemento.appendChild(camada);
        setTimeout(() => camada.remove(), 1200);
    }

    function criarBrilhos(botao) {
        criarParticulas(botao, ["✦", "✧", "♥", "✦"]);
    }

    // ----------------------------------------
    // EFEITO DE CLIQUE
    // ----------------------------------------

    function animarClique(botao) {
        if (!botao || botao.disabled) return;

        botao.classList.remove("cb-botao-clicado");
        void botao.offsetWidth;
        botao.classList.add("cb-botao-clicado");

        setTimeout(() => {
            botao.classList.remove("cb-botao-clicado");
        }, 350);
    }

    // ----------------------------------------
    // IDENTIFICAÇÃO DOS BOTÕES
    // ----------------------------------------

    function identificarAcao(botao) {
        const identificacao = [
            botao.id,
            botao.className,
            botao.textContent,
            botao.getAttribute("aria-label"),
            botao.getAttribute("data-acao"),
            botao.getAttribute("data-status")
        ].join(" ").toLowerCase();

        if (/favorit|coração|coracao|heart/.test(identificacao)) {
            return "favorito";
        }

        if (/botao-quero-ler|quero ler|quero-ler/.test(identificacao)) {
            return "quero-ler";
        }

        if (/botao-lendo|estou lendo|data-status="lendo"/.test(identificacao)) {
            return "lendo";
        }

        if (/botao-ja-li|já li|ja-li|lido/.test(identificacao)) {
            return "lido";
        }

        if (/salvar-meta|salvar meta/.test(identificacao)) {
            return "meta";
        }

        if (/adicionar.*estante|estante.*adicionar/.test(identificacao)) {
            return "estante";
        }

        if (/pesquisar|buscar|pesquisa/.test(identificacao)) {
            return "pesquisa";
        }

        if (/remover|excluir/.test(identificacao)) {
            return "remover";
        }

        return "geral";
    }

    // ----------------------------------------
    // CLIQUES
    // ----------------------------------------

    document.addEventListener("click", evento => {
        const botao = evento.target.closest(
            "button, input[type='button'], input[type='submit'], " +
            "[role='button']"
        );

        if (!botao) return;

        animarClique(botao);

        const acao = identificarAcao(botao);

        // O favorito mantém seu comportamento original.
        if (acao === "favorito") {
            setTimeout(() => {
                criarBrilhos(botao);

                const ativo =
                    botao.getAttribute("aria-pressed") === "true" ||
                    botao.classList.contains("favoritado") ||
                    botao.classList.contains("ativo");

                notificar(
                    ativo
                        ? "Obra adicionada aos favoritos!"
                        : "Favoritos atualizados!",
                    "♥"
                );
            }, 80);

            return;
        }

        // Efeitos visuais nos botões de leitura.
        if (["quero-ler", "lendo", "lido"].includes(acao)) {
            criarParticulas(botao, ["✦", "📖", "✧", "·"]);

            const mensagens = {
                "quero-ler": "Sua lista de leitura foi atualizada!",
                "lendo": "Boa leitura! Continue sua jornada!",
                "lido": "Mais uma história concluída!"
            };

            setTimeout(() => {
                notificar(mensagens[acao], "📚");
            }, 100);

            return;
        }

        if (acao === "meta") {
            setTimeout(() => {
                notificar("Confira sua meta de leitura!", "🎯");
            }, 100);

            return;
        }

        if (acao === "estante") {
            setTimeout(() => {
                notificar("Confira sua estante!", "📚");
            }, 100);

            return;
        }

        if (acao === "remover") {
            setTimeout(() => {
                notificar("Ação de remoção realizada.", "✓");
            }, 100);
        }
    });

    // ----------------------------------------
    // API PARA OUTROS ARQUIVOS
    // ----------------------------------------

    window.ClickBookAnimacoes = {
        notificar,
        criarBrilhos,
        criarParticulas,
        animarClique
    };
})();
