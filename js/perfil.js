// ============================================
// CLICKBOOK — PERFIL DO LEITOR
// Arquivo: js/perfil.js
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    iniciarPerfil();
});

const CHAVE_PERFIL = "clickbook-perfil";
const CHAVE_ESTANTE_PERFIL = "clickbook-estante";
const CHAVE_BOOKMATCH_PERFIL = "clickbook-bookmatch";

// --------------------------------------------
// PERFIL PADRÃO
// --------------------------------------------

const perfilPadrao = {
    nome: "Leitor do ClickBook",
    apelido: "",
    bio: "Explorando histórias, culturas e novos mundos.",
    frase: "Cada livro abre uma nova janela.",
    generoFavorito: "Ainda descobrindo",
    corFavorita: "#315b49",
    criadoEm: new Date().toISOString()
};

// --------------------------------------------
// INICIALIZAÇÃO
// --------------------------------------------

function iniciarPerfil() {
    let perfil = obterPerfil();

    preencherFormularioPerfil(perfil);
    renderizarPerfil(perfil);
    atualizarEstatisticasPerfil();
    iniciarEdicaoPerfil();
    iniciarAvatarPerfil();
    iniciarRestauracaoPerfil();
}

// --------------------------------------------
// LER E SALVAR PERFIL
// --------------------------------------------

function obterPerfil() {
    try {
        const salvo = localStorage.getItem(CHAVE_PERFIL);

        if (!salvo) {
            return { ...perfilPadrao };
        }

        const perfil = JSON.parse(salvo);

        return {
            ...perfilPadrao,
            ...perfil
        };
    } catch (erro) {
        console.error("Erro ao carregar o perfil:", erro);
        return { ...perfilPadrao };
    }
}

function salvarPerfil(perfil) {
    try {
        localStorage.setItem(
            CHAVE_PERFIL,
            JSON.stringify(perfil)
        );

        return true;
    } catch (erro) {
        console.error("Erro ao salvar o perfil:", erro);

        mostrarAvisoPerfil(
            "Não foi possível salvar. Verifique o armazenamento do navegador.",
            "erro"
        );

        return false;
    }
}

// --------------------------------------------
// PREENCHER CAMPOS DO FORMULÁRIO
// --------------------------------------------

function preencherFormularioPerfil(perfil) {
    definirValorPerfil(
        ["#perfil-nome", "#nome-perfil", "[name='nome']"],
        perfil.nome
    );

    definirValorPerfil(
        ["#perfil-apelido", "#apelido-perfil", "[name='apelido']"],
        perfil.apelido
    );

    definirValorPerfil(
        ["#perfil-bio", "#bio-perfil", "[name='bio']"],
        perfil.bio
    );

    definirValorPerfil(
        ["#perfil-frase", "#frase-perfil", "[name='frase']"],
        perfil.frase
    );

    definirValorPerfil(
        ["#perfil-genero-favorito", "[name='generoFavorito']"],
        perfil.generoFavorito
    );

    definirValorPerfil(
        ["#perfil-cor", "[name='corFavorita']"],
        perfil.corFavorita
    );
}

function definirValorPerfil(seletores, valor) {
    const elemento = encontrarElementoPerfil(seletores);

    if (elemento && "value" in elemento) {
        elemento.value = valor ?? "";
    }
}

// --------------------------------------------
// MOSTRAR PERFIL
// --------------------------------------------

function renderizarPerfil(perfil) {
    definirTextoPerfil(
        ["#perfil-exibicao-nome", "#perfil-visual-nome", "[data-perfil-nome]"],
        perfil.nome
    );

    definirTextoPerfil(
        ["#perfil-exibicao-apelido", "#perfil-visual-apelido", "[data-perfil-apelido]"],
        perfil.apelido ? `@${perfil.apelido.replace(/^@/, "")}` : ""
    );

    definirTextoPerfil(
        ["#perfil-exibicao-bio", "#perfil-visual-bio", "[data-perfil-bio]"],
        perfil.bio
    );

    definirTextoPerfil(
        ["#perfil-exibicao-frase", "#perfil-visual-frase", "[data-perfil-frase]"],
        perfil.frase
    );

    definirTextoPerfil(
        ["#perfil-exibicao-genero", "[data-perfil-genero]"],
        perfil.generoFavorito
    );

    atualizarAvatarPerfil(perfil);
}

function definirTextoPerfil(seletores, texto) {
    const elemento = encontrarElementoPerfil(seletores);

    if (elemento) {
        elemento.textContent = texto ?? "";
    }
}

// --------------------------------------------
// EDIÇÃO DO PERFIL
// --------------------------------------------

function iniciarEdicaoPerfil() {
    const formulario =
        document.querySelector("#formulario-perfil") ||
        document.querySelector("#perfil-form") ||
        document.querySelector("[data-formulario-perfil]");

    const botaoSalvar =
        document.querySelector("#perfil-salvar") ||
        document.querySelector("#salvar-perfil") ||
        document.querySelector("[data-salvar-perfil]");

    if (formulario) {
        formulario.addEventListener("submit", evento => {
            evento.preventDefault();
            salvarDadosFormularioPerfil();
        });
    } else if (botaoSalvar) {
        botaoSalvar.addEventListener("click", evento => {
            evento.preventDefault();
            salvarDadosFormularioPerfil();
        });
    }

    const botaoEditar =
        document.querySelector("#perfil-editar") ||
        document.querySelector("[data-editar-perfil]");

    if (botaoEditar) {
        botaoEditar.addEventListener("click", () => {
            alternarEdicaoPerfil(true);
        });
    }

    const botaoCancelar =
        document.querySelector("#perfil-cancelar") ||
        document.querySelector("[data-cancelar-perfil]");

    if (botaoCancelar) {
        botaoCancelar.addEventListener("click", () => {
            preencherFormularioPerfil(obterPerfil());
            alternarEdicaoPerfil(false);
        });
    }
}

function salvarDadosFormularioPerfil() {
    const perfilAtual = obterPerfil();

    const nome = obterValorCampoPerfil(
        ["#perfil-nome", "#nome-perfil", "[name='nome']"]
    );

    const apelido = obterValorCampoPerfil(
        ["#perfil-apelido", "#apelido-perfil", "[name='apelido']"]
    );

    const bio = obterValorCampoPerfil(
        ["#perfil-bio", "#bio-perfil", "[name='bio']"]
    );

    const frase = obterValorCampoPerfil(
        ["#perfil-frase", "#frase-perfil", "[name='frase']"]
    );

    const genero = obterValorCampoPerfil(
        ["#perfil-genero-favorito", "[name='generoFavorito']"]
    );

    const cor = obterValorCampoPerfil(
        ["#perfil-cor", "[name='corFavorita']"]
    );

    const perfilAtualizado = {
        ...perfilAtual,
        nome: nome.trim() || perfilPadrao.nome,
        apelido: apelido.trim().replace(/^@/, ""),
        bio: bio.trim() || perfilPadrao.bio,
        frase: frase.trim() || perfilPadrao.frase,
        generoFavorito: genero || perfilPadrao.generoFavorito,
        corFavorita: validarCorPerfil(cor)
            ? cor
            : perfilPadrao.corFavorita
    };

    if (perfilAtualizado.nome.length > 60) {
        mostrarAvisoPerfil(
            "O nome deve ter no máximo 60 caracteres.",
            "erro"
        );
        return;
    }

    if (perfilAtualizado.apelido.length > 30) {
        mostrarAvisoPerfil(
            "O apelido deve ter no máximo 30 caracteres.",
            "erro"
        );
        return;
    }

    if (perfilAtualizado.bio.length > 240) {
        mostrarAvisoPerfil(
            "A biografia deve ter no máximo 240 caracteres.",
            "erro"
        );
        return;
    }

    if (perfilAtualizado.frase.length > 160) {
        mostrarAvisoPerfil(
            "A frase deve ter no máximo 160 caracteres.",
            "erro"
        );
        return;
    }

    if (salvarPerfil(perfilAtualizado)) {
        renderizarPerfil(perfilAtualizado);
        alternarEdicaoPerfil(false);

        mostrarAvisoPerfil(
            "Seu perfil foi salvo com sucesso!",
            "sucesso"
        );
    }
}

function obterValorCampoPerfil(seletores) {
    const campo = encontrarElementoPerfil(seletores);

    return campo && "value" in campo
        ? String(campo.value ?? "")
        : "";
}

function alternarEdicaoPerfil(editar) {
    const formulario =
        document.querySelector("#formulario-perfil") ||
        document.querySelector("#perfil-form") ||
        document.querySelector("[data-formulario-perfil]");

    const botaoEditar =
        document.querySelector("#perfil-editar") ||
        document.querySelector("[data-editar-perfil]");

    if (formulario) {
        formulario.hidden = !editar;
    }

    if (botaoEditar) {
        botaoEditar.hidden = editar;
    }
}

// --------------------------------------------
// AVATAR DO PERFIL
// --------------------------------------------

function iniciarAvatarPerfil() {
    const campoAvatar =
        document.querySelector("#perfil-avatar-url") ||
        document.querySelector("[name='avatarUrl']");

    const botaoAvatar =
        document.querySelector("#perfil-salvar-avatar") ||
        document.querySelector("[data-salvar-avatar]");

    if (!campoAvatar || !botaoAvatar) return;

    campoAvatar.value = obterPerfil().avatarUrl || "";

    botaoAvatar.addEventListener("click", () => {
        const url = campoAvatar.value.trim();

        if (url && !validarURLImagemPerfil(url)) {
            mostrarAvisoPerfil(
                "Informe uma URL de imagem válida usando HTTPS.",
                "erro"
            );
            return;
        }

        const perfil = obterPerfil();

        perfil.avatarUrl = url;

        if (salvarPerfil(perfil)) {
            atualizarAvatarPerfil(perfil);

            mostrarAvisoPerfil(
                "Avatar atualizado!",
                "sucesso"
            );
        }
    });
}

function atualizarAvatarPerfil(perfil) {
    const seletores = [
        "#perfil-avatar",
        "#perfil-foto",
        "[data-perfil-avatar]"
    ];

    const elemento = encontrarElementoPerfil(seletores);

    if (!elemento) return;

    if (elemento.tagName === "IMG") {
        elemento.onerror = () => {
            elemento.onerror = null;
            elemento.removeAttribute("src");
            elemento.alt = "Avatar padrão do leitor";
        };

        if (validarURLImagemPerfil(perfil.avatarUrl)) {
            elemento.src = perfil.avatarUrl;
            elemento.alt = `Avatar de ${perfil.nome}`;
        } else {
            elemento.removeAttribute("src");
            elemento.alt = "Avatar padrão do leitor";
        }
    } else {
        elemento.textContent = obterIniciaisPerfil(perfil.nome);
        elemento.style.backgroundColor = validarCorPerfil(
            perfil.corFavorita
        )
            ? perfil.corFavorita
            : perfilPadrao.corFavorita;
    }
}

function obterIniciaisPerfil(nome) {
    return String(nome || "Leitor")
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(palavra => palavra.charAt(0).toUpperCase())
        .join("");
}

function validarURLImagemPerfil(url) {
    if (!url) return true;

    try {
        const endereco = new URL(url);

        return endereco.protocol === "https:";
    } catch {
        return false;
    }
}

function validarCorPerfil(cor) {
    return /^#[0-9a-fA-F]{6}$/.test(String(cor || ""));
}

// --------------------------------------------
// ESTATÍSTICAS DO LEITOR
// --------------------------------------------

function atualizarEstatisticasPerfil() {
    const estante = obterDadosLocalStoragePerfil(
        CHAVE_ESTANTE_PERFIL,
        []
    );

    const resultadoQuiz = obterDadosLocalStoragePerfil(
        CHAVE_BOOKMATCH_PERFIL,
        null
    );

    const totalLivros = Array.isArray(estante)
        ? estante.length
        : 0;

    const totalLidos = Array.isArray(estante)
        ? estante.filter(livro => livro.status === "lido").length
        : 0;

    const totalLendo = Array.isArray(estante)
        ? estante.filter(livro => livro.status === "lendo").length
        : 0;

    const totalQueroLer = Array.isArray(estante)
        ? estante.filter(livro => livro.status === "quero-ler").length
        : 0;

    definirTextoPerfil(
        ["#perfil-total-livros", "[data-estatistica='livros']"],
        totalLivros
    );

    definirTextoPerfil(
        ["#perfil-total-lidos", "[data-estatistica='lidos']"],
        totalLidos
    );

    definirTextoPerfil(
        ["#perfil-total-lendo", "[data-estatistica='lendo']"],
        totalLendo
    );

    definirTextoPerfil(
        ["#perfil-total-quero-ler", "[data-estatistica='quero-ler']"],
        totalQueroLer
    );

    const nomeResultado =
        resultadoQuiz?.nome ||
        resultadoQuiz?.titulo ||
        resultadoQuiz?.perfil ||
        "";

    definirTextoPerfil(
        ["#perfil-resultado-bookmatch", "[data-perfil-bookmatch]"],
        typeof nomeResultado === "string" ? nomeResultado : ""
    );
}

function obterDadosLocalStoragePerfil(chave, valorPadrao) {
    try {
        const dado = localStorage.getItem(chave);

        return dado ? JSON.parse(dado) : valorPadrao;
    } catch (erro) {
        console.error(`Erro ao ler ${chave}:`, erro);
        return valorPadrao;
    }
}

// --------------------------------------------
// RESTAURAR PERFIL PADRÃO
// --------------------------------------------

function iniciarRestauracaoPerfil() {
    const botao =
        document.querySelector("#perfil-restaurar") ||
        document.querySelector("[data-restaurar-perfil]");

    if (!botao) return;

    botao.addEventListener("click", () => {
        const confirmar = window.confirm(
            "Deseja restaurar as informações padrão do perfil?"
        );

        if (!confirmar) return;

        const perfil = { ...perfilPadrao };

        if (salvarPerfil(perfil)) {
            preencherFormularioPerfil(perfil);
            renderizarPerfil(perfil);
            mostrarAvisoPerfil(
                "Perfil restaurado para os valores padrão.",
                "sucesso"
            );
        }
    });
}

// --------------------------------------------
// AVISOS
// --------------------------------------------

function mostrarAvisoPerfil(mensagem, tipo = "sucesso") {
    const aviso =
        document.querySelector("#perfil-aviso") ||
        document.querySelector("[data-perfil-aviso]");

    if (!aviso) {
        console.info(`[ClickBook — ${tipo}] ${mensagem}`);
        return;
    }

    aviso.textContent = mensagem;
    aviso.dataset.tipo = tipo;
    aviso.hidden = false;

    aviso.setAttribute("role", "status");
}