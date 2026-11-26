
/* =====================================================
   CLICKBOOK — SISTEMA DE VÍDEOS
   Arquivo: js/video.js
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // ACERVO DE VÍDEOS
    const videos = [
        {
            titulo: "A Verdade que Liberta",
            arquivo: "A Verdade que Liberta.mp4",
            categoria: "obras",
            descricao: "Uma apresentação sobre a obra e suas reflexões."
        },
        {
            titulo: "Capão Pecado",
            arquivo: "Capão Pecado.mp4",
            categoria: "obras",
            descricao: "Conheça um pouco mais sobre esta obra da literatura brasileira."
        },
        {
            titulo: "Clara dos Anjos",
            arquivo: "Clara dos Anjos.mp4",
            categoria: "obras",
            descricao: "Uma oportunidade de explorar a narrativa e os temas da obra."
        },
        {
            titulo: "O Cortiço",
            arquivo: "O Cortiço.mp4",
            categoria: "obras",
            descricao: "Explore aspectos importantes de uma das obras marcantes do Naturalismo brasileiro."
        },
        {
            titulo: "Os Sertões",
            arquivo: "Os sertões.mp4",
            categoria: "obras",
            descricao: "Conheça mais sobre esta obra e seu contexto histórico e social."
        },
        {
            titulo: "Triste Fim de Policarpo Quaresma",
            arquivo: "Triste Fim de Policarpo Quaresma.mp4",
            categoria: "obras",
            descricao: "Uma apresentação sobre o romance e suas críticas à sociedade."
        },
        {
            titulo: "Vidas Secas",
            arquivo: "Vidas Secas.mp4",
            categoria: "obras",
            descricao: "Conheça uma das narrativas mais importantes do Modernismo brasileiro."
        },
        {
            titulo: "Entrevista — Professor José",
            arquivo: "entrevista professor jose ingles.mp4",
            categoria: "entrevistas",
            descricao: "Uma conversa com o professor José sobre educação e conhecimento."
        },
        {
            titulo: "Entrevista — Professora Laís",
            arquivo: "entrevista professor lais geografia.mp4",
            categoria: "entrevistas",
            descricao: "Uma conversa com a professora Laís sobre geografia e suas perspectivas."
        },
        {
            titulo: "Entrevista — Professor Lucas",
            arquivo: "entrevista professor lucas sociologia.mp4",
            categoria: "entrevistas",
            descricao: "Uma conversa com o professor Lucas sobre sociologia e sociedade."
        }
    ];

    // ELEMENTOS DA PÁGINA
    const grid = document.getElementById("video-grid");
    const player = document.getElementById("video-principal");
    const tituloPlayer = document.getElementById("video-titulo");
    const descricaoPlayer = document.getElementById("video-descricao");
    const categoriaPlayer = document.getElementById("video-categoria");
    const playerSection = document.getElementById("player-section");
    const filtros = document.querySelectorAll(".video-filtro");

    if (
        !grid ||
        !player ||
        !tituloPlayer ||
        !descricaoPlayer ||
        !categoriaPlayer ||
        !playerSection
    ) {
        console.error("ClickBook: elementos da página de vídeos não encontrados.");
        return;
    }

    // CRIAÇÃO DOS CARDS
    function criarCard(video, indice) {
        const card = document.createElement("article");
        card.className = "video-card";
        card.dataset.categoria = video.categoria;

        const categoriaTexto = video.categoria === "obras"
            ? "OBRA LITERÁRIA"
            : "ENTREVISTA";

        const conteudo = document.createElement("div");
        conteudo.className = "video-card-conteudo";

        const etiqueta = document.createElement("span");
        etiqueta.className = "video-card-categoria";
        etiqueta.textContent = categoriaTexto;

        const titulo = document.createElement("h3");
        titulo.textContent = video.titulo;

        const descricao = document.createElement("p");
        descricao.textContent = video.descricao;

        const botao = document.createElement("button");
        botao.className = "video-card-botao";
        botao.type = "button";
        botao.textContent = "Assistir vídeo →";
        botao.setAttribute("aria-label", `Assistir ${video.titulo}`);

        botao.addEventListener("click", () => {
            carregarVideo(indice);
        });

        const imagem = document.createElement("div");
        imagem.className = "video-card-imagem";
        imagem.setAttribute("aria-hidden", "true");

        const play = document.createElement("span");
        play.className = "video-card-play";
        play.textContent = "▶";

        imagem.appendChild(play);

        conteudo.append(etiqueta, titulo, descricao, botao);
        card.append(imagem, conteudo);

        return card;
    }

    // CARREGAMENTO E REPRODUÇÃO
    function carregarVideo(indice) {
        const video = videos[indice];

        if (!video) return;

        const caminho = "../imgs/videos/" +
            encodeURIComponent(video.arquivo);

        player.pause();
        player.src = caminho;
        player.load();

        tituloPlayer.textContent = video.titulo;
        descricaoPlayer.textContent = video.descricao;

        categoriaPlayer.textContent = video.categoria === "obras"
            ? "OBRA LITERÁRIA"
            : "ENTREVISTA";

        playerSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        // Tenta iniciar a reprodução após a escolha do usuário.
        const reproducao = player.play();

        if (reproducao !== undefined) {
            reproducao.catch(erro => {
                console.warn(
                    "ClickBook: não foi possível iniciar o vídeo automaticamente.",
                    erro
                );
            });
        }
    }

    // RENDERIZAÇÃO DO CATÁLOGO
    function renderizarVideos() {
        grid.innerHTML = "";

        videos.forEach((video, indice) => {
            grid.appendChild(criarCard(video, indice));
        });
    }

    // FILTROS DO CATÁLOGO
    function aplicarFiltro(categoriaSelecionada) {
        const cards = grid.querySelectorAll(".video-card");

        cards.forEach(card => {
            const corresponde = categoriaSelecionada === "todos" ||
                card.dataset.categoria === categoriaSelecionada;

            card.hidden = !corresponde;
        });

        filtros.forEach(filtro => {
            const ativo = filtro.dataset.filtro === categoriaSelecionada;

            filtro.classList.toggle("ativo", ativo);
            filtro.setAttribute("aria-pressed", String(ativo));
        });
    }

    filtros.forEach(filtro => {
        filtro.addEventListener("click", () => {
            aplicarFiltro(filtro.dataset.filtro);
        });
    });

    // INICIALIZAÇÃO
    renderizarVideos();
    aplicarFiltro("todos");

});
