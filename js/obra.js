/* ============================================
   CLICKBOOK — DETALHES DA OBRA
   Arquivo: js/obra.js
   ============================================ */

const CHAVE_ESTANTE = "clickbook-estante";
const CHAVE_FAVORITOS = "clickbook-favoritos";

let obraAtual = null;

document.addEventListener("DOMContentLoaded", iniciarPaginaObra);


/* ============================================
   INICIALIZAÇÃO
============================================ */

function iniciarPaginaObra() {
    const dados = window.CLICKBOOK_DADOS;

    if (!dados || !Array.isArray(dados.obras)) {
        exibirErroObra("Não foi possível carregar o acervo.");
        return;
    }

    const parametros = new URLSearchParams(window.location.search);
    const idObra = parametros.get("id");

    if (!idObra) {
        exibirErroObra(
            "Nenhuma obra foi selecionada. Volte ao catálogo e escolha um livro."
        );
        return;
    }

    obraAtual = dados.obras.find(
        (obra) => String(obra.id) === String(idObra)
    );

    if (!obraAtual) {
        exibirErroObra("Não encontramos essa obra no acervo.");
        return;
    }

    renderizarDetalhesObra(obraAtual);
    renderizarTemasObra(obraAtual);
    renderizarInformacoesComplementares(obraAtual);
    renderizarObrasRelacionadas(obraAtual);

    configurarBotoesLeitura(obraAtual);
    configurarBotaoFavorito(obraAtual);
}


/* ============================================
   DETALHES PRINCIPAIS
============================================ */

function renderizarDetalhesObra(obra) {
    definirTexto("breadcrumb-titulo", obra.titulo);

    definirTexto(
        ["obra-titulo", "obra-detalhe-titulo"],
        obra.titulo
    );

    definirTexto(
        ["obra-autor", "obra-detalhe-autor"],
        obra.autor || "Autoria não informada"
    );

    definirTexto(
        ["obra-ano", "obra-detalhe-ano"],
        obra.ano || "Ano não informado"
    );

    definirTexto(
        "obra-editora",
        obra.editora || "Não informada"
    );

    definirTexto(
        "obra-paginas",
        obra.paginas ? `${obra.paginas} páginas` : "Não informado"
    );

    definirTexto(
        "obra-isbn",
        obra.isbn || "Não informado"
    );

    definirTexto(
    ["obra-sinopse-texto", "obra-descricao", "obra-detalhe-descricao"],
    obra.descricao || "Ainda não temos uma descrição para esta obra."
);

    definirTexto(
        ["obra-categoria", "obra-detalhe-categoria"],
        obra.categoria || "Literatura"
    );

    document.title = `${obra.titulo} | ClickBook`;

    const urlAutor =
        `escritor.html?nome=${encodeURIComponent(obra.autor || "")}`;

    const linkAutor = document.getElementById("obra-autor-link");

    const botaoConhecerAutor = document.getElementById(
        "botao-conhecer-autor"
    );

    if (linkAutor) {
        linkAutor.href = urlAutor;
    }

    if (botaoConhecerAutor) {
        botaoConhecerAutor.href = urlAutor;
    }

    // Renderiza a capa sem substituir o elemento original do HTML.
    renderizarCapaPrincipal(obra);
}


/* ============================================
   CAMINHOS DAS IMAGENS
============================================ */

function resolverCaminhoImagem(caminho) {
    if (!caminho || typeof caminho !== "string") {
        return "";
    }

    let caminhoLimpo = caminho.trim();

    // Corrige barras invertidas.
    caminhoLimpo = caminhoLimpo.replace(/\\/g, "/");

    // Não altera endereços externos ou caminhos absolutos.
    if (
        caminhoLimpo.startsWith("http://") ||
        caminhoLimpo.startsWith("https://") ||
        caminhoLimpo.startsWith("data:") ||
        caminhoLimpo.startsWith("/")
    ) {
        return caminhoLimpo;
    }

    // Se o caminho começar diretamente por imgs/,
    // acrescenta o caminho necessário a partir da pasta html/.
    if (caminhoLimpo.startsWith("imgs/")) {
        return `../${caminhoLimpo}`;
    }

    return caminhoLimpo;
}


/* ============================================
   CAPA PRINCIPAL
============================================ */

function renderizarCapaPrincipal(obra) {
    const container = document.getElementById("obra-capa-container");
    const imagem = document.getElementById("obra-capa");

    if (!container || !imagem) return;

    // Remove apenas uma capa alternativa anterior,
    // sem mexer na imagem original.
    const capaAnterior = container.querySelector(
        ".obra-capa-sem-imagem"
    );

    if (capaAnterior) {
        capaAnterior.remove();
    }

    // Caso a imagem não carregue, exibe a alternativa.
    imagem.onerror = () => {
        imagem.hidden = true;
        exibirCapaAlternativa(container, obra);
    };

    // Quando a imagem carregar, remove a alternativa.
    imagem.onload = () => {
        imagem.hidden = false;

        const alternativa = container.querySelector(
            ".obra-capa-sem-imagem"
        );

        if (alternativa) {
            alternativa.remove();
        }
    };

    // Caso a obra não tenha capa cadastrada.
    if (!obra.capa) {
        imagem.removeAttribute("src");
        imagem.alt = "Capa não disponível";
        imagem.hidden = true;

        exibirCapaAlternativa(container, obra);
        return;
    }

    imagem.alt = `Capa de ${obra.titulo}`;
    imagem.hidden = false;
    imagem.src = resolverCaminhoImagem(obra.capa);
}


/* ============================================
   CAPA ALTERNATIVA
============================================ */

function exibirCapaAlternativa(container, obra) {
    if (!container) return;

    // Evita criar várias alternativas.
    if (container.querySelector(".obra-capa-sem-imagem")) {
        return;
    }

    const capa = document.createElement("div");
    capa.className = "obra-capa-sem-imagem";

    const simbolo = document.createElement("span");
    simbolo.textContent = "✦";

    const titulo = document.createElement("span");
    titulo.textContent = obra.titulo || "ClickBook";

    capa.append(simbolo, titulo);

    container.appendChild(capa);
}


/* ============================================
   TEMAS DA OBRA
============================================ */

function renderizarTemasObra(obra) {
    const containerGeneros = document.getElementById("obra-generos");
    const containerTemas = document.getElementById("obra-temas");

    const temas = Array.isArray(obra.temas)
        ? obra.temas.filter(
            (tema) => typeof tema === "string" && tema.trim()
        )
        : [];

    // Preenche as etiquetas de gênero na apresentação principal.
    if (containerGeneros) {
        containerGeneros.replaceChildren();

        if (temas.length) {
            temas.slice(0, 3).forEach((tema) => {
                const etiqueta = document.createElement("span");

                etiqueta.textContent = tema;

                containerGeneros.appendChild(etiqueta);
            });
        } else {
            const etiqueta = document.createElement("span");

            etiqueta.textContent = obra.categoria || "Literatura";

            containerGeneros.appendChild(etiqueta);
        }
    }

    // Preenche as etiquetas da seção de temas.
    if (containerTemas) {
        containerTemas.replaceChildren();

        temas.forEach((tema) => {
            const etiqueta = document.createElement("span");

            etiqueta.className = "obra-tema";
            etiqueta.textContent = tema;

            containerTemas.appendChild(etiqueta);
        });
    }

    const possuiDescricao =
        typeof obra.descricaoTemas === "string" &&
        obra.descricaoTemas.trim().length > 0;

    controlarSecao(
        "secao-temas",
        temas.length > 0 || possuiDescricao
    );
}


/* ============================================
   INFORMAÇÕES COMPLEMENTARES
============================================ */

function renderizarInformacoesComplementares(obra) {
    const dados = window.CLICKBOOK_DADOS;

    // Procura o escritor na base de dados.
    const escritor = Array.isArray(dados.escritores)
        ? dados.escritores.find(
            (item) =>
                normalizarTexto(item.nome) ===
                normalizarTexto(obra.autor)
        )
        : null;

    renderizarApresentacaoAutor(obra, escritor);

    // Contexto histórico.
    renderizarSecaoTexto(
        "secao-contexto",
        "obra-contexto",
        obra.contextoHistorico
    );

    // Movimento literário.
    definirTexto(
        "obra-movimento-titulo",
        obra.movimentoLiterario || ""
    );

    renderizarSecaoTexto(
        "secao-movimento",
        "obra-movimento",
        obra.descricaoMovimento
    );

    // Mantém a seção de temas visível quando houver
    // descrição ou etiquetas, sem ocultá-la indevidamente.
    definirTexto(
        "obra-temas-descricao",
        obra.descricaoTemas || ""
    );

    const possuiTemas =
        Array.isArray(obra.temas) &&
        obra.temas.length > 0;

    const possuiDescricaoTemas =
        typeof obra.descricaoTemas === "string" &&
        obra.descricaoTemas.trim().length > 0;

    controlarSecao(
        "secao-temas",
        possuiTemas || possuiDescricaoTemas
    );

    // Importância cultural.
    renderizarSecaoTexto(
        "secao-importancia",
        "obra-importancia",
        obra.importanciaCultural
    );

    // Análise literária.
    renderizarSecaoTexto(
        "secao-analise",
        "obra-analise",
        obra.analiseLiteraria
    );

    // Curiosidades.
    renderizarCuriosidades(obra.curiosidades);
}


/* ============================================
   APRESENTAÇÃO DO ESCRITOR
============================================ */

function renderizarApresentacaoAutor(obra, escritor) {
    const nome = escritor?.nome || obra.autor;

    const biografia =
        escritor?.biografia ||
        obra.biografiaAutor ||
        "";

    const foto = escritor?.foto || "";

    if (!nome || !biografia.trim()) {
        controlarSecao("secao-sobre-autor", false);
        return;
    }

    controlarSecao("secao-sobre-autor", true);

    definirTexto("obra-autor-nome", nome);
    definirTexto("obra-biografia-autor", biografia);

    const imagem = document.getElementById("obra-autor-foto");

    if (imagem) {
        if (foto) {
            imagem.src = resolverCaminhoImagem(foto);
            imagem.alt = `Retrato de ${nome}`;
            imagem.hidden = false;

            imagem.onerror = () => {
                imagem.hidden = true;
            };
        } else {
            imagem.removeAttribute("src");
            imagem.hidden = true;
        }
    }

    const link = document.getElementById("botao-conhecer-autor");

    if (link) {
        link.href =
            `escritor.html?nome=${encodeURIComponent(nome)}`;
    }
}


/* ============================================
   RENDERIZAÇÃO DE TEXTOS
============================================ */

function renderizarSecaoTexto(idSecao, idElemento, conteudo) {
    const possuiConteudo =
        typeof conteudo === "string" &&
        conteudo.trim().length > 0;

    controlarSecao(idSecao, possuiConteudo);

    if (possuiConteudo) {
        definirTexto(idElemento, conteudo);
    } else {
        definirTexto(idElemento, "");
    }
}


/* ============================================
   CURIOSIDADES
============================================ */

function renderizarCuriosidades(curiosidades) {
    const lista = document.getElementById("obra-curiosidades");

    if (!lista) return;

    lista.replaceChildren();

    const itens = Array.isArray(curiosidades)
        ? curiosidades.filter(
            (item) =>
                typeof item === "string" &&
                item.trim().length > 0
        )
        : [];

    controlarSecao(
        "secao-curiosidades",
        itens.length > 0
    );

    itens.forEach((curiosidade) => {
        const item = document.createElement("li");

        item.textContent = curiosidade;

        lista.appendChild(item);
    });
}


/* ============================================
   OBRAS RELACIONADAS
============================================ */

function renderizarObrasRelacionadas(obraSelecionada) {
    const container = document.getElementById("obras-relacionadas");

    if (!container) return;

    const obras = window.CLICKBOOK_DADOS.obras;

    const temasAtuais = (obraSelecionada.temas || [])
        .map(normalizarTexto);

    const relacionadas = obras
        .filter(
            (obra) =>
                String(obra.id) !== String(obraSelecionada.id)
        )
        .map((obra) => {
            const temas = (obra.temas || [])
                .map(normalizarTexto);

            const temasComuns = temas.filter(
                (tema) => temasAtuais.includes(tema)
            ).length;

            const mesmaCategoria =
                normalizarTexto(obra.categoria || "") ===
                normalizarTexto(obraSelecionada.categoria || "");

            return {
                obra,
                pontuacao:
                    temasComuns + (mesmaCategoria ? 1 : 0)
            };
        })
        .filter((item) => item.pontuacao > 0)
        .sort((a, b) => b.pontuacao - a.pontuacao)
        .slice(0, 4);

    container.replaceChildren();

    if (relacionadas.length === 0) {
        const mensagem = document.createElement("p");

        mensagem.className = "obras-relacionadas-vazio";
        mensagem.textContent =
            "Em breve teremos mais obras relacionadas.";

        container.appendChild(mensagem);

        return;
    }

    relacionadas.forEach(({ obra }) => {
        const card = criarCardObraRelacionada(obra);

        container.appendChild(card);
    });
}


/* ============================================
   CRIAÇÃO DOS CARDS RELACIONADOS
============================================ */

function criarCardObraRelacionada(obra) {
    const card = document.createElement("article");

    card.className = "obra-relacionada-card";

    // Link principal.
    const link = document.createElement("a");

    link.className = "obra-relacionada-link";
    link.href =
        `obra.html?id=${encodeURIComponent(obra.id)}`;

    // Área da capa.
    const areaCapa = document.createElement("div");

    areaCapa.className = "obra-relacionada-capa";

    if (obra.capa) {
        const imagem = document.createElement("img");

        imagem.src = resolverCaminhoImagem(obra.capa);
        imagem.alt = `Capa de ${obra.titulo}`;
        imagem.loading = "lazy";

        imagem.addEventListener(
            "error",
            () => {
                areaCapa.replaceChildren();

                const alternativa = criarCapaAlternativaRelacionada(
                    obra
                );

                areaCapa.appendChild(alternativa);
            },
            { once: true }
        );

        areaCapa.appendChild(imagem);
    } else {
        const alternativa = criarCapaAlternativaRelacionada(
            obra
        );

        areaCapa.appendChild(alternativa);
    }

    // Área das informações.
    const informacoes = document.createElement("div");

    informacoes.className = "obra-relacionada-info";

    // Título.
    const titulo = document.createElement("h3");

    titulo.textContent = obra.titulo || "Obra sem título";

    // Autor.
    const autor = document.createElement("p");

    autor.textContent =
        obra.autor || "Autoria não informada";

    // Categoria.
    const categoria = document.createElement("span");

    categoria.className = "obra-relacionada-categoria";

    categoria.textContent =
        obra.categoria || "Literatura";

    informacoes.append(
        titulo,
        autor,
        categoria
    );

    link.append(
        areaCapa,
        informacoes
    );

    card.appendChild(link);

    return card;
}


/* ============================================
   CAPA ALTERNATIVA DOS RELACIONADOS
============================================ */

function criarCapaAlternativaRelacionada(obra) {
    const capa = document.createElement("div");

    capa.className = "obra-capa-sem-imagem";

    const simbolo = document.createElement("span");

    simbolo.textContent = "✦";

    const titulo = document.createElement("span");

    titulo.textContent = obra.titulo || "ClickBook";

    capa.append(
        simbolo,
        titulo
    );

    return capa;
}


/* ============================================
   ESTANTE E STATUS DE LEITURA
   Status:
   quero-ler | lendo | lido
============================================ */

function configurarBotoesLeitura(obra) {
    const botoes = [
        ["botao-quero-ler", "quero-ler"],
        ["botao-lendo", "lendo"],
        ["botao-ja-li", "lido"]
    ];

    botoes.forEach(([idBotao, status]) => {
        const botao = document.getElementById(idBotao);

        if (!botao) return;

        botao.onclick = () => {
            const estante = obterListaLocal(CHAVE_ESTANTE);

            let registro = estante.find(
                (item) =>
                    String(item.id) === String(obra.id)
            );

            if (registro) {
                registro.status = status;
            } else {
                registro = {
                    id: obra.id,
                    status,
                    adicionadaEm: new Date().toISOString(),
                    progresso: 0
                };

                estante.push(registro);
            }

            if (status === "lido") {
                registro.progresso = 100;
            } else if (status === "quero-ler") {
                registro.progresso = 0;
            } else if (Number(registro.progresso) >= 100) {
                registro.progresso = 0;
            }

            if (!salvarListaLocal(CHAVE_ESTANTE, estante)) {
                exibirAvisoObra(
                    "Não foi possível salvar sua estante."
                );

                return;
            }

            atualizarTodosBotoesLeitura(obra.id);

            const mensagens = {
                "quero-ler": "Obra adicionada à lista Quero ler!",
                lendo: "Obra marcada como Em leitura!",
                lido: "Obra marcada como Lida!"
            };

            exibirAvisoObra(mensagens[status]);
        };
    });

    configurarBotaoAdicionarEstante(obra);

    atualizarTodosBotoesLeitura(obra.id);
}


function atualizarTodosBotoesLeitura(idObra) {
    const estante = obterListaLocal(CHAVE_ESTANTE);

    const botoes = [
        ["botao-quero-ler", "quero-ler"],
        ["botao-lendo", "lendo"],
        ["botao-ja-li", "lido"]
    ];

    botoes.forEach(([idBotao, status]) => {
        const botao = document.getElementById(idBotao);

        if (!botao) return;

        const registro = estante.find(
            (item) =>
                String(item.id) === String(idObra)
        );

        const ativo = registro?.status === status;

        botao.setAttribute(
            "aria-pressed",
            String(ativo)
        );

        botao.classList.toggle("ativo", ativo);
    });

    document.querySelectorAll(
        "#obra-adicionar-estante, #adicionar-estante, [data-acao='adicionar-estante']"
    ).forEach((botao) => {
        atualizarBotaoEstante(botao, idObra);
    });
}


/* ============================================
   BOTÃO ADICIONAR À ESTANTE
============================================ */

function configurarBotaoAdicionarEstante(obra) {
    const botoes = document.querySelectorAll(
        "#obra-adicionar-estante, #adicionar-estante, [data-acao='adicionar-estante']"
    );

    botoes.forEach((botao) => {
        atualizarBotaoEstante(botao, obra.id);

        botao.onclick = () => {
            const estante = obterListaLocal(CHAVE_ESTANTE);

            const existe = estante.some(
                (item) =>
                    String(item.id) === String(obra.id)
            );

            if (existe) {
                exibirAvisoObra(
                    "Esta obra já está na sua estante."
                );

                return;
            }

            estante.push({
                id: obra.id,
                status: "quero-ler",
                adicionadaEm: new Date().toISOString(),
                progresso: 0
            });

            if (!salvarListaLocal(CHAVE_ESTANTE, estante)) {
                exibirAvisoObra(
                    "Não foi possível salvar sua estante."
                );

                return;
            }

            atualizarTodosBotoesLeitura(obra.id);

            exibirAvisoObra(
                "Obra adicionada à sua estante!"
            );
        };
    });
}


function atualizarBotaoEstante(botao, idObra) {
    const estante = obterListaLocal(CHAVE_ESTANTE);

    const existe = estante.some(
        (item) =>
            String(item.id) === String(idObra)
    );

    botao.textContent = existe
        ? "Já está na minha estante"
        : "Adicionar à minha estante";

    botao.setAttribute(
        "aria-pressed",
        String(existe)
    );
}


/* ============================================
   FAVORITOS
============================================ */

function configurarBotaoFavorito(obra) {
    const botao = document.getElementById("botao-favorito");

    if (!botao) return;

    atualizarBotaoFavorito(botao, obra.id);

    botao.onclick = () => {
        const favoritos = obterListaLocal(CHAVE_FAVORITOS);

        const indice = favoritos.findIndex(
            (id) =>
                String(id) === String(obra.id)
        );

        if (indice >= 0) {
            favoritos.splice(indice, 1);
        } else {
            favoritos.push(obra.id);
        }

        if (!salvarListaLocal(CHAVE_FAVORITOS, favoritos)) {
            exibirAvisoObra(
                "Não foi possível salvar os favoritos."
            );

            return;
        }

        atualizarBotaoFavorito(botao, obra.id);

        exibirAvisoObra(
            indice >= 0
                ? "Obra removida dos favoritos."
                : "Obra adicionada aos favoritos!"
        );
    };
}


function atualizarBotaoFavorito(botao, idObra) {
    const favoritos = obterListaLocal(CHAVE_FAVORITOS);

    const favorito = favoritos.some(
        (id) =>
            String(id) === String(idObra)
    );

    botao.setAttribute(
        "aria-pressed",
        String(favorito)
    );

    botao.classList.toggle("ativo", favorito);

    botao.textContent = favorito
        ? "♥ Favoritado"
        : "♡ Favoritar";
}


/* ============================================
   LOCALSTORAGE
============================================ */

function obterListaLocal(chave) {
    try {
        const dados = JSON.parse(
            localStorage.getItem(chave) || "[]"
        );

        return Array.isArray(dados) ? dados : [];

    } catch (erro) {
        console.error(`Erro ao ler ${chave}:`, erro);

        return [];
    }
}


function salvarListaLocal(chave, lista) {
    try {
        localStorage.setItem(
            chave,
            JSON.stringify(lista)
        );

        return true;

    } catch (erro) {
        console.error(`Erro ao salvar ${chave}:`, erro);

        return false;
    }
}


/* ============================================
   MENSAGENS
============================================ */

function exibirErroObra(mensagem) {
    const container =
        document.getElementById("obra-nao-encontrada") ||
        document.getElementById("detalhe-obra") ||
        document.querySelector("main");

    if (!container) return;

    const aviso = document.createElement("section");

    aviso.className = "obra-detalhe-erro";

    const titulo = document.createElement("h2");

    titulo.textContent = "Ops!";

    const texto = document.createElement("p");

    texto.textContent = mensagem;

    const link = document.createElement("a");

    link.href = "obras.html";
    link.className = "botao";
    link.textContent = "Voltar ao catálogo";

    aviso.append(
        titulo,
        texto,
        link
    );

    container.prepend(aviso);
}


function exibirAvisoObra(mensagem) {
    let aviso = document.getElementById("obra-aviso");

    if (!aviso) {
        aviso = document.createElement("p");

        aviso.id = "obra-aviso";
        aviso.className = "obra-aviso";

        aviso.setAttribute("role", "status");

        const container =
            document.getElementById("detalhe-obra") ||
            document.querySelector("main");

        if (!container) return;

        container.prepend(aviso);
    }

    aviso.textContent = mensagem;
}


/* ============================================
   AUXILIARES
============================================ */

function definirTexto(ids, valor) {
    const listaIds = Array.isArray(ids)
        ? ids
        : [ids];

    listaIds.forEach((id) => {
        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.textContent = valor ?? "";
        }
    });
}


function normalizarTexto(valor) {
    return String(valor ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}


/* =========================================
   ANIMAÇÕES DOS BOTÕES
========================================= */

document.addEventListener("click", function (evento) {
    const alvo = evento.target;

    if (!(alvo instanceof Element)) return;

    const botao = alvo.closest(
        "#botao-quero-ler, " +
        "#botao-lendo, " +
        "#botao-ja-li, " +
        "#obra-favoritar, " +
        "#botao-favorito, " +
        '[data-acao="favoritar"], ' +
        '[data-acao="adicionar-estante"]'
    );

    if (!botao) return;

    const ehFavorito = botao.matches(
        "#obra-favoritar, #botao-favorito, [data-acao='favoritar']"
    );

    const classeAnimacao = ehFavorito
        ? "clickbook-coracao"
        : "clickbook-animar";

    botao.classList.remove(
        "clickbook-animar",
        "clickbook-coracao"
    );

    void botao.offsetWidth;

    botao.classList.add(classeAnimacao);

    botao.addEventListener(
        "animationend",
        () => {
            botao.classList.remove(classeAnimacao);
        },
        { once: true }
    );
});


/* ============================================
   EXIBIÇÃO E OCULTAÇÃO DE SEÇÕES
============================================ */

function controlarSecao(id, exibir) {
    const secao = document.getElementById(id);

    if (secao) {
        secao.hidden = !exibir;
    }
}