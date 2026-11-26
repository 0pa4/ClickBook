/* =====================================================
   CLICKBOOK — SISTEMA DE EASTER EGGS
   Arquivo: js/easter-eggs.js
   HTML + CSS + JavaScript | Sem backend
   ===================================================== */

(() => {
    "use strict";

    if (window.clickBookEasterEggsIniciado) return;
    window.clickBookEasterEggsIniciado = true;

    const CHAVE = "clickbook_easter_eggs_v1";
    const CHAVE_TEMA = "clickbook_tema_noturno";
    const CHAVE_RASTRO = "clickbook_rastro_poesia";
    const CHAVE_NOME = "clickbook_efeito_nome";

function lerPreferencia(chave) {
    try {
        return localStorage.getItem(chave) || "";
    } catch (erro) {
        return "";
    }
}

function salvarPreferencia(chave, valor) {
    try {
        localStorage.setItem(chave, valor);
    } catch (erro) {
        console.warn("Não foi possível salvar a preferência:", erro);
    }
}
    // ================================================
    // LISTA DOS 17 SEGREDOS
    // ================================================

    const SEGREDOS = [
        {
            id: "logo",
            nome: "A biblioteca tem seus mistérios",
            descricao: "Você descobriu que até a logo guarda segredos.",
            icone: "📚"
        },
        {
            id: "palavra",
            nome: "Palavra secreta",
            descricao: "Uma palavra abriu uma passagem escondida.",
            icone: "🔐"
        },
        {
            id: "rastro",
            nome: "Rastro de Poesia",
            descricao: "Você descobriu que até o movimento do cursor pode deixar poesia pelo caminho.",
            icone: "✨"
        },
        {
            id: "tempo",
            nome: "O tempo conta histórias",
            descricao: "Você encontrou uma memória escondida no rodapé.",
            icone: "⌛"
        },
        {
            id: "livro",
            nome: "O livro misterioso",
            descricao: "Nem toda obra aparece no catálogo por acaso.",
            icone: "📕"
        },
        {
            id: "carta",
            nome: "Uma carta perdida",
            descricao: "Alguém deixou uma mensagem escondida para você.",
            icone: "✉️"
        },
        {
            id: "simbolos",
            nome: "Caçador de símbolos",
            descricao: "Você encontrou um dos símbolos secretos do ClickBook.",
            icone: "🌟"
        },
        {
            id: "mascote",
            nome: "O guardião peludo",
            descricao: "Até o mascote da biblioteca tem seus mistérios.",
            icone: "🐈"
        },
        {
            id: "mensagem",
            nome: "Uma mensagem especial",
            descricao: "Você encontrou uma mensagem escondida da equipe.",
            icone: "⌨️"
        },
        {
            id: "sequencia",
            nome: "O código perdido",
            descricao: "Você descobriu uma sequência que poucos conseguiriam encontrar.",
            icone: "🔡"
        },
        {
        id: "biblioteca",
        nome: "A biblioteca oculta",
        descricao: "Você encontrou uma passagem que não aparece nos mapas da biblioteca.",
        icone: "🗝️"
    },
        {
            id: "equipe",
            nome: "Os guardiões das histórias",
            descricao: "Você encontrou a passagem para conhecer a equipe.",
            icone: "👥"
        },
       
            {
        id: "noite",
        nome: "Uma biblioteca sob as estrelas",
        descricao: "Você descobriu que até a escuridão pode revelar novas histórias.",
        icone: "🌙"
    },
    {
        id: "cliques",
        nome: "O detalhe esquecido",
        descricao: "Você percebeu que até os menores detalhes podem esconder grandes descobertas.",
        icone: "⭐"
    },
        {   
            id: "inatividade",
            nome: "A biblioteca em silêncio",
            descricao: "Você descobriu que até o silêncio pode guardar mensagens.",
            icone: "💭"
        },
        {
            id: "terminal",
            nome: "O sistema esquecido",
            descricao: "Você encontrou um terminal escondido nos arquivos do ClickBook.",
            icone: "💻"
        },
        {
        id: "furacao",
        nome: "O caos tomou conta!",
        descricao: "Você despertou uma força capaz de bagunçar toda a biblioteca.",
        icone: "🌪️"
        },

    


         {  
            id: "capitulo",
            nome: "O último capítulo",
            descricao: "Você reuniu pistas suficientes para encontrar o final.",
            icone: "🏆"
        },

    ];

    const ESTADO_INICIAL = {
        encontrados: [],
        finalDesbloqueado: false
    };

    let estado = carregarEstado();

    // ================================================
    // SALVAMENTO E CARREGAMENTO
    // ================================================

    function carregarEstado() {
        try {
            const salvo = JSON.parse(localStorage.getItem(CHAVE));

            if (!salvo || !Array.isArray(salvo.encontrados)) {
                return { ...ESTADO_INICIAL };
            }

            const encontrados = [
                ...new Set(
                    salvo.encontrados.filter(id =>
                        SEGREDOS.some(segredo => segredo.id === id)
                    )
                )
            ];

            return {
                encontrados,
                finalDesbloqueado: encontrados.includes("capitulo")
            };

        } catch (erro) {
            console.warn("Erro ao carregar os Easter Eggs:", erro);
            return { ...ESTADO_INICIAL };
        }
    }

    function salvarEstado() {
        try {
            localStorage.setItem(CHAVE, JSON.stringify(estado));
        } catch (erro) {
            console.warn("Não foi possível salvar os Easter Eggs.", erro);
        }
    }

    function contarEncontrados() {
        return estado.encontrados.length;
    }

    function segredoEncontrado(id) {
        return estado.encontrados.includes(id);
    }

    // ================================================
    // DICAS DOS SEGREDOS
    // ================================================

    function obterDica() {
        const dicas = {
            logo: "Às vezes, prestar atenção na identidade visual revela mais do que parece.",
            palavra: "Algumas passagens não precisam de mouse para serem encontradas.",
            rastro: "Nem tudo que passa pela biblioteca desaparece sem deixar rastros.",
            tempo: "O final das páginas também guarda pequenas histórias.",
            livro: "Nem tudo que merece ser lido está na lista principal.",
            carta: "Algumas mensagens parecem ter sido esquecidas em algum lugar.",
            simbolos: "Observe os pequenos detalhes decorativos das páginas.",
            mascote: "Nem todo visitante da biblioteca é humano. 🐈",
            mensagem: "Às vezes, o teclado pode revelar mais do que palavras.",
            equipe: "Por trás de toda história existem pessoas que ajudam a escrevê-la.",
            biblioteca: "Nem tudo que existe na biblioteca aparece nas buscas comuns. Experimente procurar pelo que parece impossível.",
            noite: "Quando a biblioteca silencia, algumas palavras começam a brilhar. 🌙",
            cliques: "Nem toda estrela está no céu. Algumas estão escondidas bem diante dos seus olhos... ⭐",
            inatividade: "Às vezes, basta parar um pouquinho e deixar a biblioteca falar... 🤫",
            terminal: "Alguns sistemas só respondem a combinações especiais de teclas... 💻",
            furacao: "Às vezes, até a biblioteca mais organizada pode perder o controle... 🌪️",
            
            
        };

        const proximo = SEGREDOS.find(segredo =>
            segredo.id !== "capitulo" &&
            !segredoEncontrado(segredo.id)
        );

        if (!proximo) {
            return "Você já encontrou todos os outros segredos. Talvez esteja na hora de procurar o último capítulo...";
        }

        return dicas[proximo.id] ||
            "Continue observando os detalhes do ClickBook.";
    }

    // ================================================
    // MODAL
    // ================================================

    function criarModal() {
        if (document.querySelector("#cb-egg-modal")) return;

        const modal = document.createElement("div");

        modal.id = "cb-egg-modal";
        modal.className = "cb-egg-modal";
        modal.hidden = true;

        modal.innerHTML = `
            <div class="cb-egg-overlay" data-cb-fechar></div>

            <section
                class="cb-egg-caixa"
                role="dialog"
                aria-modal="true"
                aria-labelledby="cb-egg-titulo"
                tabindex="-1"
            >
                <button
                    class="cb-egg-fechar"
                    type="button"
                    aria-label="Fechar mensagem"
                    data-cb-fechar
                >×</button>

                <div class="cb-egg-icone" id="cb-egg-icone">✨</div>

                <span class="cb-egg-etiqueta">
                    DESCOBERTA DO CLICKBOOK
                </span>

                <h2 id="cb-egg-titulo">
                    Você encontrou um segredo!
                </h2>

                <p id="cb-egg-descricao"></p>

                <button
                    class="cb-egg-botao"
                    type="button"
                    data-cb-fechar
                >
                    Continuar explorando
                </button>
            </section>
        `;

        document.body.appendChild(modal);

        modal.addEventListener("click", evento => {
            if (evento.target.closest("[data-cb-fechar]")) {
                fecharModal();
            }
        });

        document.addEventListener("keydown", evento => {
            if (evento.key === "Escape" && !modal.hidden) {
                fecharModal();
            }
        });
    }

    function abrirModal(titulo, descricao, icone = "✨") {
        const modal = document.querySelector("#cb-egg-modal");

        if (!modal) return;

        modal.querySelectorAll(".cb-egg-link-especial").forEach(link => {
            link.remove();
        });

        modal.querySelector("#cb-egg-titulo").textContent = titulo;
        modal.querySelector("#cb-egg-descricao").textContent = descricao;
        modal.querySelector("#cb-egg-icone").textContent = icone;

        modal.hidden = false;
        document.body.classList.add("cb-egg-aberto");

        modal.querySelector(".cb-egg-caixa")?.focus();
    }

    function fecharModal() {
        const modal = document.querySelector("#cb-egg-modal");

        if (!modal) return;

        modal.hidden = true;
        document.body.classList.remove("cb-egg-aberto");
    }

    // ================================================
    // LINKS ESPECIAIS
    // ================================================

    function adicionarLinkEspecial(id) {
        const modal = document.querySelector("#cb-egg-modal");
        const descricao = modal?.querySelector("#cb-egg-descricao");

        if (!modal || !descricao) return;

        const links = {
            equipe: {
                href: "guardioes.html",
                classe: "cb-egg-link-guardioes",
                texto: "Conhecer os guardiões →"
            },
            capitulo: {
                href: "capitulo-final.html",
                classe: "cb-egg-link-final",
                texto: "Abrir o último capítulo →"
            }
        };

        const configuracao = links[id];

        if (!configuracao) return;

        if (modal.querySelector(`.${configuracao.classe}`)) return;

        const link = document.createElement("a");

        link.href = configuracao.href;
        link.className = `cb-egg-botao cb-egg-link-especial ${configuracao.classe}`;
        link.textContent = configuracao.texto;

        descricao.after(link);
    }

    // ================================================
    // DESCOBRIR SEGREDOS
    // ================================================

    function descobrir(id, mensagemPersonalizada) {
        const segredo = SEGREDOS.find(item => item.id === id);

        if (!segredo) return;

        if (segredoEncontrado(id)) {
            abrirModal(
                "Você já descobriu esse segredo!",
                `Esse já faz parte da sua coleção. 🔎

${obterDica()}`,
                "✨"
            );

            adicionarLinkEspecial(id);
            return;
        }

        estado.encontrados.push(id);

        if (id === "capitulo") {
            estado.finalDesbloqueado = true;
        }

        salvarEstado();
        atualizarCaderno();

        abrirModal(
            segredo.nome,
            mensagemPersonalizada || segredo.descricao,
            segredo.icone
        );

        adicionarLinkEspecial(id);

        if (id !== "capitulo") {
            verificarCapituloFinal();
        }
    }

    // ================================================
    // CADERNO DO EXPLORADOR
    // ================================================

    function criarCaderno() {
        if (document.querySelector("#cb-egg-caderno")) return;

        const botao = document.createElement("button");

        botao.id = "cb-egg-caderno";
        botao.className = "cb-egg-caderno-botao";
        botao.type = "button";
        botao.setAttribute("aria-label", "Abrir Caderno do Explorador");

        botao.innerHTML = `
            <span aria-hidden="true">🧭</span>
            <span class="cb-egg-contador">0/${SEGREDOS.length}</span>
        `;

        const painel = document.createElement("aside");

        painel.id = "cb-egg-painel";
        painel.className = "cb-egg-painel";
        painel.hidden = true;

        painel.innerHTML = `
            <div class="cb-egg-painel-topo">
                <div>
                    <span class="cb-egg-etiqueta">MISSÃO SECRETA</span>
                    <h2>Caderno do Explorador</h2>
                </div>

                <button
                    type="button"
                    data-cb-painel-fechar
                    aria-label="Fechar"
                >×</button>
            </div>

            <p class="cb-egg-painel-intro">
                Existem ${SEGREDOS.length} segredos espalhados pelo ClickBook.
                Será que você consegue encontrar todos?
            </p>

            <div class="cb-egg-progresso">
                <div class="cb-egg-progresso-texto">
                    <strong>Seu progresso</strong>
                    <span id="cb-egg-progresso-numero">0 de ${SEGREDOS.length}</span>
                </div>

                <div class="cb-egg-barra">
                    <span id="cb-egg-barra-preenchimento"></span>
                </div>
            </div>

            <div id="cb-egg-lista" class="cb-egg-lista"></div>

            <p class="cb-egg-aviso">
                Suas descobertas ficam salvas neste navegador.
            </p>
        `;

        document.body.append(botao, painel);

        botao.addEventListener("click", () => {
            painel.hidden = !painel.hidden;
            atualizarCaderno();
        });

        painel.addEventListener("click", evento => {
            if (evento.target.closest("[data-cb-painel-fechar]")) {
                painel.hidden = true;
            }
        });

        atualizarCaderno();
    }

    function atualizarCaderno() {
        const contador = document.querySelector(".cb-egg-contador");
        const numero = document.querySelector("#cb-egg-progresso-numero");
        const barra = document.querySelector("#cb-egg-barra-preenchimento");
        const lista = document.querySelector("#cb-egg-lista");

        if (!contador || !numero || !barra || !lista) return;

        const total = contarEncontrados();
        const porcentagem = (total / SEGREDOS.length) * 100;

        contador.textContent = `${total}/${SEGREDOS.length}`;
        numero.textContent = `${total} de ${SEGREDOS.length}`;
        barra.style.width = `${porcentagem}%`;

        lista.replaceChildren();

        SEGREDOS.forEach((segredo, indice) => {
            const encontrado = segredoEncontrado(segredo.id);

            const item = document.createElement("div");

            item.className = `cb-egg-item ${
                encontrado ? "encontrado" : "bloqueado"
            }`;

            const icone = document.createElement("span");

            icone.className = "cb-egg-item-icone";
            icone.textContent = encontrado ? segredo.icone : "🔒";

            const texto = document.createElement("div");

            texto.className = "cb-egg-item-texto";

            const nome = document.createElement("strong");

            nome.textContent = encontrado
                ? segredo.nome
                : `Segredo ${String(indice + 1).padStart(2, "0")}`;

            const descricao = document.createElement("small");

            descricao.textContent = encontrado
                ? "Descoberto!"
                : "Ainda não encontrado";

            texto.append(nome, descricao);
            item.append(icone, texto);
            lista.appendChild(item);
        });
    }

    // ================================================
    // DESBLOQUEIO DO CAPÍTULO FINAL
    // ================================================

    function verificarCapituloFinal() {
        const outrosSegredos = SEGREDOS.filter(
            segredo => segredo.id !== "capitulo"
        );

        const todosEncontrados = outrosSegredos.every(
            segredo => segredoEncontrado(segredo.id)
        );

        if (
            todosEncontrados &&
            !segredoEncontrado("capitulo")
        ) {
            descobrir(
                "capitulo",
                "Você encontrou todos os segredos do ClickBook! 🏆 Todas as descobertas agora fazem parte da sua coleção. Você explorou cada canto desta biblioteca e conquistou o direito de conhecer o último capítulo. 📖"
            );
        }
    }

    // ================================================
    // EASTER EGG — RASTRO DE POESIA
    // Digite "poesia" para ativar ou desativar.
    // ================================================


let rastroPoesiaAtivo =
    lerPreferencia(CHAVE_RASTRO) === "true";
let ultimoRastroPoesia = 0;

let posicaoRastroPoesiaX = window.innerWidth / 2;
let posicaoRastroPoesiaY = window.innerHeight / 2;

// ================================================
// EXPLOSÃO DE POESIA
// ================================================

function criarExplosaoPoesia() {
    const quantidade = 28;

    const simbolos = ["✦", "✧", "✨", "❋", "✺"];

    for (let i = 0; i < quantidade; i++) {
        const particula = document.createElement("span");

        particula.className = "cb-poesia-explosao";

        particula.textContent =
            simbolos[Math.floor(Math.random() * simbolos.length)];

        const angulo = (Math.PI * 2 * i) / quantidade;
        const distancia = 100 + Math.random() * 160;

        const movimentoX = Math.cos(angulo) * distancia;
        const movimentoY = Math.sin(angulo) * distancia;

        particula.style.left = `${posicaoRastroPoesiaX}px`;
        particula.style.top = `${posicaoRastroPoesiaY}px`;

        particula.style.setProperty("--poesia-x", `${movimentoX}px`);
        particula.style.setProperty("--poesia-y", `${movimentoY}px`);

        particula.style.setProperty(
            "--poesia-tamanho",
            `${20 + Math.random() * 25}px`
        );

        particula.style.animationDelay = `${Math.random() * 0.12}s`;

        document.body.appendChild(particula);

        particula.addEventListener("animationend", () => {
            particula.remove();
        }, { once: true });

        setTimeout(() => particula.remove(), 1800);
    }
}

// ================================================
// RASTRO CONTÍNUO DE POESIA
// ================================================

function iniciarRastroDePoesia() {
    document.addEventListener("pointermove", evento => {
        posicaoRastroPoesiaX = evento.clientX;
        posicaoRastroPoesiaY = evento.clientY;

        if (!rastroPoesiaAtivo) return;
        if (evento.pointerType === "touch") return;

        const agora = Date.now();

        if (agora - ultimoRastroPoesia < 25) return;

        ultimoRastroPoesia = agora;

        const particula = document.createElement("span");

        particula.className = "cb-rastro-particula";

        particula.textContent =
            Math.random() > 0.5 ? "✦" : "✧";

        particula.setAttribute("aria-hidden", "true");

        particula.style.left = `${evento.clientX}px`;
        particula.style.top = `${evento.clientY}px`;

        document.body.appendChild(particula);

        particula.addEventListener("animationend", () => {
            particula.remove();
        }, { once: true });

        setTimeout(() => particula.remove(), 1400);
    });
}

// ================================================
// ATIVAR E DESATIVAR
// ================================================

function alternarRastroDePoesia() {
    rastroPoesiaAtivo = !rastroPoesiaAtivo;

    salvarPreferencia(
        CHAVE_RASTRO,
        String(rastroPoesiaAtivo)
    );

    if (rastroPoesiaAtivo) {
        criarExplosaoPoesia();

        if (!segredoEncontrado("rastro")) {
            descobrir(
                "rastro",
                "Você encontrou o Rastro de Poesia! ✨ Agora seus movimentos deixam pequenos brilhos dourados pela biblioteca. Até os caminhos mais simples podem guardar poesia."
            );
        }
    }
}


    // ================================================
    // SEGREDOS AUTOMÁTICOS
    // ================================================

    function iniciarSegredoDaLogo() {
        const logos = document.querySelectorAll(".logo");

        if (!logos.length) return;

        let cliques = 0;
        let temporizador;

        logos.forEach(logo => {
            logo.addEventListener("click", evento => {
                evento.preventDefault();

                cliques++;

                clearTimeout(temporizador);

                temporizador = setTimeout(() => {
                    cliques = 0;
                }, 3000);

                if (cliques >= 7) {
                    cliques = 0;
                    clearTimeout(temporizador);

                    descobrir(
                        "logo",
                        "Você encontrou o primeiro grande segredo do ClickBook! 📚 Dizem que a identidade de uma biblioteca revela muito sobre suas histórias. Você teve curiosidade suficiente para descobrir que até nossa logo guarda uma passagem secreta!"
                    );
                }
            });
        });
    }
// ================================================
// EXPLOSÃO DO CÓDIGO PERDIDO
// ================================================

function criarExplosaoSequencia() {
    const simbolos = ["✦", "✧", "✨", "❋", "📖"];
    const centroX = window.innerWidth / 2;
    const centroY = window.innerHeight / 2;

    for (let i = 0; i < 36; i++) {
        const particula = document.createElement("span");

        particula.textContent =
            simbolos[Math.floor(Math.random() * simbolos.length)];

        particula.setAttribute("aria-hidden", "true");

        particula.style.position = "fixed";
        particula.style.left = `${centroX}px`;
        particula.style.top = `${centroY}px`;
        particula.style.zIndex = "99999";
        particula.style.pointerEvents = "none";
        particula.style.color = "#d99b59";
        particula.style.fontSize = `${18 + Math.random() * 22}px`;

        document.body.appendChild(particula);

        const angulo = Math.random() * Math.PI * 2;
        const distancia = 100 + Math.random() * 220;

        const x = Math.cos(angulo) * distancia;
        const y = Math.sin(angulo) * distancia;

        const animacao = particula.animate(
            [
                {
                    transform: "translate(-50%, -50%) scale(0.2) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1.3) rotate(${Math.random() * 360}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: 1000 + Math.random() * 700,
                easing: "cubic-bezier(.16, 1, .3, 1)"
            }
        );

        animacao.onfinish = () => particula.remove();
    }
}
    // ================================================
    // EASTER EGG — MODO NOTURNO
    // Digite "noite" para ativar ou desativar.
    // ================================================

    function criarEstrelasNoturnas() {
        let camada = document.querySelector("#cb-noite-estrelas");

        if (camada) return;

        camada = document.createElement("div");
        camada.id = "cb-noite-estrelas";
        camada.setAttribute("aria-hidden", "true");

        for (let i = 0; i < 45; i++) {
            const estrela = document.createElement("span");

            estrela.className = "cb-noite-estrela";

            estrela.style.left = `${Math.random() * 100}%`;
            estrela.style.top = `${Math.random() * 100}%`;
            estrela.style.setProperty(
                "--estrela-tamanho",
                `${2 + Math.random() * 3}px`
            );
            estrela.style.setProperty(
                "--estrela-duracao",
                `${2 + Math.random() * 4}s`
            );
            estrela.style.animationDelay = `${Math.random() * 4}s`;

            camada.appendChild(estrela);
        }

        document.body.appendChild(camada);
    }

    function alternarModoNoturno() {
    const ativado = !document.body.classList.contains("cb-modo-noturno");

    document.body.classList.toggle(
        "cb-modo-noturno",
        ativado
    );

    salvarPreferencia(
        CHAVE_TEMA,
        String(ativado)
    );

    if (ativado) {
        criarEstrelasNoturnas();
    } else {
        document.querySelector("#cb-noite-estrelas")?.remove();
    }
}
   function iniciarSegredoDoTeclado() {
    let digitacao = "";

    const palavras = {
        clickbook: "Você encontrou uma passagem secreta! 📚",
        memoria: "Um povo sem memória perde parte de sua história. 🌿",
        engrama: "Uma boa história sempre encontra novos leitores. 📖"
    };

    document.addEventListener("keydown", evento => {
        const elemento = evento.target;
        if (document.querySelector(".cb-fuga-jogo")) return;
        if (
            elemento instanceof HTMLElement &&
            (
                elemento.isContentEditable ||
                ["INPUT", "TEXTAREA", "SELECT"].includes(elemento.tagName)
            )
        ) {
            return;
        }

        if (evento.ctrlKey || evento.altKey || evento.metaKey) return;
        if (evento.key.length !== 1) return;

        digitacao += evento.key.toLowerCase();
        digitacao = digitacao.slice(-30);
            // Easter Egg do gato: digite "miau".
// Easter Egg do gato: digite "miau".
if (digitacao.endsWith("miau")) {
    digitacao = "";

    if (!gatoMiauChamado) {
        gatoMiauChamado = true;

        mostrarGatoMiau(
            "MIAAAU! 🐾 Você encontrou o verdadeiro guardião desta biblioteca! Eu sabia que alguém curioso como você acabaria me encontrando. Agora pode continuar explorando... mas não esqueça de trazer um livrinho para mim!"
        );

        descobrir(
            "mascote",
            "MIAAAU! 🐾 Você encontrou o verdadeiro guardião desta biblioteca! Eu sabia que alguém curioso como você acabaria me encontrando. Agora pode continuar explorando... mas não esqueça de trazer um livrinho para mim!"
        );

    } else {
        mostrarGatoMiau(
            "MIAU DE NOVO?! KKKK 🐾 Quer continuar conversando comigo? Então vai me visitar lá no BookMatch! Estou esperando você por lá! 📚"
        );
    }

    return;
}

        // Código perdido: K O C B K I L O C
        if (digitacao.endsWith("kocbkiloc")) {
            digitacao = "";

            if (!segredoEncontrado("sequencia")) {
                criarExplosaoSequencia();
            }

            descobrir(
                "sequencia",
                "Você encontrou o código perdido do ClickBook! 🔐 Algumas histórias estão escritas nas páginas. Outras estão escondidas nos próprios caminhos que levam até elas. Obrigado por explorar nossa biblioteca com tanta curiosidade. — Equipe ClickBook"
            );

            return;
        }

        // Palavra secreta que ativa/desativa o rastro.
        if (digitacao.endsWith("poesia")) {
            digitacao = "";
            alternarRastroDePoesia();
            return;
        }

       // Palavra secreta que ativa/desativa o modo noturno.
if (
    digitacao.endsWith("noite") ||
    digitacao.endsWith("tema")
) {
    digitacao = "";

    alternarModoNoturno();

    const ativado = document.body.classList.contains(
        "cb-modo-noturno"
    );

    if (ativado && !segredoEncontrado("noite")) {
        descobrir(
            "noite",
            "Você encontrou o segredo da noite! 🌙✨ Algumas histórias parecem diferentes quando a biblioteca fica em silêncio. As estrelas agora iluminam seu caminho pelo ClickBook. Aproveite essa pequena mudança de universo!"
        );
    }

    return;
}

        // Outras palavras secretas.
        for (const [palavra, mensagem] of Object.entries(palavras)) {
            if (digitacao.endsWith(palavra)) {
                digitacao = "";
                descobrir("palavra", mensagem);
                break;
            }
        }
    });
}
    function iniciarSegredoDoRodape() {
        const ano =
            document.querySelector("#ano-atual") ||
            document.querySelector("[data-ano-atual]");

        if (!ano) return;

        let cliques = 0;

        ano.style.cursor = "pointer";
        ano.title = "Talvez exista uma memória escondida aqui...";

        ano.addEventListener("click", () => {
            cliques++;

            if (cliques >= 4) {
                cliques = 0;
                descobrir("tempo");
            }
        });
    }
// ================================================
// EASTER EGG — O DETALHE ESQUECIDO
// Clique 7 vezes na estrelinha da página inicial.
// ================================================

function iniciarSegredoDosCliques() {
    const elementos = document.querySelectorAll(
        '[data-easter-cliques="cantinho"]'
    );

    if (!elementos.length) return;

    elementos.forEach(elemento => {
        let cliques = 0;
        let temporizador = null;

        function registrarClique() {
            if (segredoEncontrado("cliques")) return;

            cliques++;

            clearTimeout(temporizador);

            // Pequena animação a cada clique.
            elemento.animate(
                [
                    {
                        transform: "scale(1) rotate(0deg)"
                    },
                    {
                        transform: "scale(1.65) rotate(25deg)"
                    },
                    {
                        transform: "scale(1) rotate(0deg)"
                    }
                ],
                {
                    duration: 350,
                    easing: "cubic-bezier(.16, 1, .3, 1)"
                }
            );

            // Brilho progressivo.
            elemento.style.filter =
                `drop-shadow(0 0 ${cliques * 2}px #d99b59)`;

            elemento.style.color = "#d99b59";

            // O usuário tem 3 segundos para continuar.
            temporizador = setTimeout(() => {
                cliques = 0;
                elemento.style.filter = "";
                elemento.style.color = "";
            }, 3000);

            if (cliques >= 7) {
                clearTimeout(temporizador);
                cliques = 0;

                criarExplosaoCantinho(elemento);

                descobrir(
                    "cliques",
                    "VOCÊ DESCOBRIU! ⭐✨ Parece que aquela estrelinha não estava ali apenas para decorar. Você teve curiosidade de olhar mais de perto e encontrou um segredo escondido entre os detalhes do ClickBook. Afinal, algumas das melhores descobertas acontecem quando prestamos atenção naquilo que quase ninguém percebe. 📖"
                );

                elemento.style.filter = "";
                elemento.style.color = "";
            }
        }

        elemento.addEventListener("click", registrarClique);

        // Acessibilidade: permite ativar com Enter ou Espaço.
        elemento.addEventListener("keydown", evento => {
            if (evento.key === "Enter" || evento.key === " ") {
                evento.preventDefault();
                registrarClique();
            }
        });
    });
}

// ================================================
// EXPLOSÃO DOURADA DA ESTRELINHA
// ================================================

function criarExplosaoCantinho(elemento) {
    const retangulo = elemento.getBoundingClientRect();

    const centroX = retangulo.left + retangulo.width / 2;
    const centroY = retangulo.top + retangulo.height / 2;

    const simbolos = ["✦", "✧", "✨", "⭐", "❋"];

    for (let i = 0; i < 24; i++) {
        const particula = document.createElement("span");

        particula.textContent =
            simbolos[Math.floor(Math.random() * simbolos.length)];

        particula.setAttribute("aria-hidden", "true");

        particula.style.position = "fixed";
        particula.style.left = `${centroX}px`;
        particula.style.top = `${centroY}px`;
        particula.style.zIndex = "99999";
        particula.style.pointerEvents = "none";
        particula.style.color = "#d99b59";
        particula.style.fontSize = `${18 + Math.random() * 20}px`;

        document.body.appendChild(particula);

        const angulo = (Math.PI * 2 * i) / 24;
        const distancia = 65 + Math.random() * 115;

        const x = Math.cos(angulo) * distancia;
        const y = Math.sin(angulo) * distancia;

        const animacao = particula.animate(
            [
                {
                    transform: "translate(-50%, -50%) scale(0.2) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1.5) rotate(240deg)`,
                    opacity: 0
                }
            ],
            {
                duration: 900 + Math.random() * 500,
                easing: "cubic-bezier(.16, 1, .3, 1)"
            }
        );

        animacao.onfinish = () => particula.remove();
    }
}

// ================================================
// EASTER EGG — O GATO MISTERIOSO
// Digite "miau" para encontrar o mascote.
// ================================================
let gatoMiauChamado = false;
let temporizadorGatoMiau = null;

function mostrarGatoMiau(mensagem) {
    let gato = document.querySelector("#cb-gato-miau");

    // Se já estiver na tela, reinicia sua aparição.
    if (gato) {
        clearTimeout(temporizadorGatoMiau);
        gato.remove();
    }

    gato = document.createElement("div");
    gato.id = "cb-gato-miau";
    gato.className = "cb-gato-miau";

    gato.innerHTML = `
    <div class="cb-gato-miau-balao">
        <p class="cb-gato-miau-fala"></p>
    </div>

    <img
        class="cb-gato-miau-imagem"
        src="../imgs/gato/gato-boca-aberta1.png"
        alt="Mascote gato do ClickBook"
    >

    <button
        class="cb-gato-miau-fechar"
        type="button"
        aria-label="Fechar o gato"
        title="Até mais, gatinho!"
    >×</button>
`;

gato.querySelector(".cb-gato-miau-fala").textContent =
    mensagem;

    document.body.appendChild(gato);

    const imagem = gato.querySelector(".cb-gato-miau-imagem");
    const botaoFechar = gato.querySelector(".cb-gato-miau-fechar");

    // Entrada animada.
    requestAnimationFrame(() => {
        gato.classList.add("cb-gato-miau-visivel");
    });

    // Boca aberta enquanto o gato "fala".
    imagem.src = "../imgs/gato/gato-boca-aberta1.png";

    // Ao terminar a fala, troca para a expressão fechada.
    setTimeout(() => {
        if (imagem.isConnected) {
            imagem.src = "../imgs/gato/gato-boca-fechada1.png";
        }
    }, 2400);

    function fecharGato() {
        gato.classList.remove("cb-gato-miau-visivel");

        setTimeout(() => {
            gato.remove();
        }, 500);

        clearTimeout(temporizadorGatoMiau);
    }

    botaoFechar.addEventListener("click", fecharGato);

    // O gato fica disponível por alguns segundos.
    temporizadorGatoMiau = setTimeout(fecharGato, 8500);
}

// ================================================
// EASTER EGG — A BIBLIOTECA EM SILÊNCIO
// 35 segundos sem interação.
// ================================================

let temporizadorInatividade = null;
let inatividadeMostrada = false;

function mostrarMensagemInatividade() {
    if (inatividadeMostrada || segredoEncontrado("inatividade")) {
        return;
    }

    // Não interrompe o usuário enquanto ele está lendo outro segredo.
    const modal = document.querySelector("#cb-egg-modal");
    const painel = document.querySelector("#cb-egg-painel");

    if (
        (modal && !modal.hidden) ||
        (painel && !painel.hidden)
    ) {
        iniciarTemporizadorInatividade();
        return;
    }

    inatividadeMostrada = true;

    const mensagem = document.createElement("div");

    mensagem.className = "cb-inatividade-mensagem";

    mensagem.innerHTML = `
        <span class="cb-inatividade-icone">📖</span>

        <div>
            <strong>PSIU... VOCÊ AINDA ESTÁ AÍ?</strong>
            <p>
                A biblioteca ficou quietinha...
                mas ainda existem muitas histórias esperando por você. ✨
            </p>
        </div>

        <span class="cb-inatividade-brilho">✦</span>
    `;

    document.body.appendChild(mensagem);

    requestAnimationFrame(() => {
        mensagem.classList.add("visivel");
    });

    // Registra a descoberta sem abrir o modal.
    estado.encontrados.push("inatividade");

    salvarEstado();
    atualizarCaderno();

    // Desbloqueia o capítulo final, se for o último segredo.
    verificarCapituloFinal();

    setTimeout(() => {
        mensagem.classList.remove("visivel");

        setTimeout(() => mensagem.remove(), 500);
    }, 7500);
}

function iniciarTemporizadorInatividade() {
    clearTimeout(temporizadorInatividade);

    if (inatividadeMostrada || segredoEncontrado("inatividade")) {
        return;
    }

    temporizadorInatividade = setTimeout(() => {
        mostrarMensagemInatividade();
    }, 35000);
}

function iniciarSegredoDaInatividade() {
    const eventosDeAtividade = [
        "pointermove",
        "pointerdown",
        "keydown",
        "scroll",
        "touchstart",
        "click"
    ];

    eventosDeAtividade.forEach(tipo => {
        document.addEventListener(tipo, iniciarTemporizadorInatividade, {
            passive: true
        });
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            clearTimeout(temporizadorInatividade);
        } else {
            iniciarTemporizadorInatividade();
        }
    });

    iniciarTemporizadorInatividade();
}

// ================================================
// EASTER EGG — TERMINAL SECRETO
// Atalho: CTRL + SHIFT + K
// ================================================

let terminalAberto = false;

function registrarSegredoSilencioso(id) {
    if (segredoEncontrado(id)) return;

    const segredo = SEGREDOS.find(item => item.id === id);

    if (!segredo) return;

    estado.encontrados.push(id);

    salvarEstado();
    atualizarCaderno();

    verificarCapituloFinal();
}

function criarTerminalSecreto() {
    if (document.querySelector("#cb-terminal")) return;

    const terminal = document.createElement("section");

    terminal.id = "cb-terminal";
    terminal.className = "cb-terminal";
    terminal.hidden = true;

    terminal.innerHTML = `
        <div class="cb-terminal-janela">

            <header class="cb-terminal-topo">
                <div class="cb-terminal-identidade">
                    <span class="cb-terminal-indicador"></span>
                    CLICKBOOK_SYSTEM.exe
                </div>

                <button
                    type="button"
                    class="cb-terminal-fechar"
                    aria-label="Fechar terminal"
                >×</button>
            </header>

            <div class="cb-terminal-conteudo">

                <div class="cb-terminal-cabecalho">
                    <pre>
   _____ _      ___ ____ _  _______ ___   ___  _  __
  / ____| |    |_ _/ ___| |/ / ____|__ \\ / _ \\| |/ /
 | |    | |     | | |   | ' / |     __) | | | | ' /
 | |____| |___  | | |___| . \\ |___ / __/| |_| | . \\
  \\_____|_____|___|\\____|_|\\_\\_____|_____|\\___/|_|\\_\\
                    </pre>

                    <p>TERMINAL SECRETO — VERSÃO 1.0</p>
                </div>

                <div
                    class="cb-terminal-saida"
                    aria-live="polite"
                ></div>

                <form class="cb-terminal-form">
                    <label for="cb-terminal-input">
                        <span>visitante@clickbook:~$</span>
                    </label>

                    <input
                        id="cb-terminal-input"
                        type="text"
                        autocomplete="off"
                        spellcheck="false"
                        placeholder="Digite um comando..."
                    >

                </form>

                <div class="cb-terminal-rodape">
                    SISTEMA PROTEGIDO • CLICKBOOK ©
                </div>

            </div>
        </div>
    `;

    document.body.appendChild(terminal);

    const saida = terminal.querySelector(".cb-terminal-saida");
    const formulario = terminal.querySelector(".cb-terminal-form");
    const campo = terminal.querySelector("#cb-terminal-input");
    const botaoFechar = terminal.querySelector(".cb-terminal-fechar");
    let sairDoJogoAtual = null;
   
function iniciarFugaBiblioteca() {
    if (terminal.querySelector(".cb-fuga-jogo")) return;

    saida.replaceChildren();
    formulario.hidden = true;

    const jogo = document.createElement("div");
    jogo.className = "cb-fuga-jogo";

    jogo.innerHTML = `
        <div class="cb-fuga-topo">
            <div class="cb-fuga-titulo">
                <span class="cb-fuga-ponto"></span>
                LIBRARY_ESCAPE.exe
            </div>
            <span class="cb-fuga-versao">BUILD 02.06</span>
        </div>

        <div class="cb-fuga-hud">
            <div class="cb-fuga-dado">
                <small>ARQUIVOS</small>
                <strong id="cb-fuga-contador">0/6</strong>
            </div>

            <div class="cb-fuga-dado">
                <small>VIDAS</small>
                <strong id="cb-fuga-vidas">♥ ♥</strong>
            </div>

            <div class="cb-fuga-dado">
                <small>TEMPO</small>
                <strong id="cb-fuga-tempo">100</strong>
            </div>

            <div class="cb-fuga-dado">
                <small>CHECKPOINT</small>
                <strong id="cb-fuga-checkpoint">01</strong>
            </div>
        </div>

        <div class="cb-fuga-tela">
            <canvas
                id="cb-fuga-canvas"
                width="760"
                height="360"
                tabindex="0"
                aria-label="Jogo Fuga da Biblioteca"
            ></canvas>

            <div class="cb-fuga-carregamento">
                <span>INICIALIZANDO AMBIENTE...</span>
            </div>
        </div>

        <div class="cb-fuga-status">
            <span id="cb-fuga-status-texto">SISTEMA ATIVO</span>
            <span>MISSION: ESCAPE</span>
        </div>

        <div class="cb-fuga-instrucoes">
            <span><kbd>A</kbd> <kbd>D</kbd> ou <kbd>←</kbd> <kbd>→</kbd> ANDAR</span>
            <span><kbd>ESPAÇO</kbd> PULAR</span>
            <span><kbd>SHIFT</kbd> CORRER</span>
        </div>

        <div class="cb-fuga-acoes">
            <button type="button" class="cb-fuga-reiniciar" hidden>
                Tentar novamente
            </button>

            <button type="button" class="cb-fuga-sair">
                Voltar ao terminal
            </button>
        </div>
    `;

    formulario.before(jogo);

    const canvas = jogo.querySelector("canvas");
    const ctx = canvas.getContext("2d");

    const contador = jogo.querySelector("#cb-fuga-contador");
    const vidasTexto = jogo.querySelector("#cb-fuga-vidas");
    const tempoTexto = jogo.querySelector("#cb-fuga-tempo");
    const checkpointTexto = jogo.querySelector("#cb-fuga-checkpoint");
    const statusTexto = jogo.querySelector("#cb-fuga-status-texto");

    const botaoSair = jogo.querySelector(".cb-fuga-sair");
    const botaoReiniciar = jogo.querySelector(".cb-fuga-reiniciar");

    const LARGURA = canvas.width;
    const ALTURA = canvas.height;
    const MUNDO = 1900;

    const GRAVIDADE = 0.58;
    const TEMPO_INICIAL = 80;

    let animacao = null;
    let encerrado = false;
    let venceu = false;

    let cameraX = 0;
    let livrosColetados = 0;
    let vidas = 2;
    let tempoRestante = TEMPO_INICIAL;

    let ultimoTempo = Date.now();
    let ultimoDano = 0;

    let checkpointAtivo = false;
    let mensagemCheckpoint = 0;

    const teclas = {};

   const jogador = {
    x: 35,
    y: 270,
    largura: 22,
    altura: 30,

    velocidade: 3.2,
    velocidadeX: 0,
    velocidadeY: 0,

    forcaPulo: 11.8,

    noChao: false,
    olhando: 1,
    animacao: 0
};

    const pontoInicial = {
        x: 35,
        y: 270
    };

    const pontoCheckpoint = {
        x: 1030,
        y: 260
    };

    // ==========================================
    // MAPA DA BIBLIOTECA
    // ==========================================

    const plataformas = [
        { x: 0, y: 320, largura: 470, altura: 40 },
        { x: 550, y: 320, largura: 420, altura: 40 },
        { x: 1050, y: 320, largura: 300, altura: 40 },
        { x: 1430, y: 320, largura: 470, altura: 40 },

        { x: 130, y: 260, largura: 120, altura: 13 },
        { x: 320, y: 215, largura: 120, altura: 13 },
        { x: 520, y: 265, largura: 100, altura: 13 },
        { x: 690, y: 220, largura: 130, altura: 13 },
        { x: 880, y: 175, largura: 120, altura: 13 },
        { x: 1090, y: 255, largura: 120, altura: 13 },
        { x: 1260, y: 205, largura: 110, altura: 13 },
        { x: 1460, y: 250, largura: 130, altura: 13 },
        { x: 1650, y: 195, largura: 130, altura: 13 }
    ];

    const livros = [
        { x: 185, y: 225, coletado: false },
        { x: 365, y: 180, coletado: false },
        { x: 735, y: 185, coletado: false },
        { x: 925, y: 140, coletado: false },
        { x: 1300, y: 170, coletado: false },
        { x: 1700, y: 160, coletado: false }
    ];

    const armadilhas = [
        {
            x: 340,
            y: 298,
            largura: 28,
            altura: 22,
            inicio: 320,
            fim: 440,
            velocidade: 2.3,
            direcao: 1
        },
        {
            x: 730,
            y: 298,
            largura: 28,
            altura: 22,
            inicio: 690,
            fim: 900,
            velocidade: 2.7,
            direcao: -1
        },
        {
            x: 1510,
            y: 298,
            largura: 28,
            altura: 22,
            inicio: 1460,
            fim: 1740,
            velocidade: 3,
            direcao: 1
        },
        {
    x: 600,
    y: 298,
    largura: 28,
    altura: 22,
    inicio: 560,
    fim: 950,
    velocidade: 2.5,
    direcao: 1
},
{
    x: 1150,
    y: 298,
    largura: 28,
    altura: 22,
    inicio: 1050,
    fim: 1330,
    velocidade: 2.8,
    direcao: -1
}
    ];

    const saidaFinal = 1815;

    // ==========================================
    // FUNÇÕES AUXILIARES
    // ==========================================

    function colisao(a, b) {
        return (
            a.x < b.x + b.largura &&
            a.x + a.largura > b.x &&
            a.y < b.y + b.altura &&
            a.y + a.altura > b.y
        );
    }

    function atualizarHUD() {
        contador.textContent = `${livrosColetados}/6`;
        vidasTexto.textContent = "♥ ".repeat(vidas).trim() || "—";
        tempoTexto.textContent = Math.max(0, Math.ceil(tempoRestante));
        checkpointTexto.textContent = checkpointAtivo ? "02" : "01";
    }

    function escreverStatus(texto) {
        statusTexto.textContent = texto;
    }

    function reiniciarPosicao() {
        jogador.x = checkpointAtivo
            ? pontoCheckpoint.x
            : pontoInicial.x;

        jogador.y = checkpointAtivo
            ? pontoCheckpoint.y
            : pontoInicial.y;

        jogador.velocidadeX = 0;
        jogador.velocidadeY = 0;
        jogador.noChao = false;

        cameraX = Math.max(
            0,
            Math.min(jogador.x - 250, MUNDO - LARGURA)
        );
    }

    function receberDano() {
        const agora = Date.now();

        if (agora - ultimoDano < 1100) return;

        ultimoDano = agora;
        vidas--;

        atualizarHUD();

        if (vidas <= 0) {
            terminarJogo(false);
            return;
        }

        escreverStatus("ERRO: DANO DETECTADO");

        reiniciarPosicao();
    }

    // ==========================================
    // DESENHO DO CENÁRIO
    // ==========================================

    function desenharFundo() {
        ctx.fillStyle = "#07130e";
        ctx.fillRect(0, 0, LARGURA, ALTURA);

        // Grade de terminal.
        ctx.strokeStyle = "rgba(93, 180, 119, 0.08)";
        ctx.lineWidth = 1;

        for (let x = 0; x < LARGURA; x += 24) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, ALTURA);
            ctx.stroke();
        }

        for (let y = 0; y < ALTURA; y += 24) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(LARGURA, y);
            ctx.stroke();
        }

        // Pontos luminosos ao fundo.
        for (let i = 0; i < 45; i++) {
            const x = (i * 97 - cameraX * 0.2) % LARGURA;
            const y = (i * 43) % 250;

            ctx.fillStyle = i % 3 === 0
                ? "rgba(217, 155, 89, .7)"
                : "rgba(112, 233, 154, .5)";

            ctx.fillRect(
                (x + LARGURA) % LARGURA,
                y,
                2,
                2
            );
        }
    }

    function desenharEstante(x, y) {
        // Estrutura.
        ctx.fillStyle = "#183b2a";
        ctx.fillRect(x, y, 130, 78);

        ctx.fillStyle = "#315b49";
        ctx.fillRect(x, y + 36, 130, 6);
        ctx.fillRect(x, y + 75, 130, 6);

        // Livros da estante.
        const cores = [
            "#d99b59",
            "#a86e47",
            "#6eaa7c",
            "#e3ece5",
            "#8b6f9c",
            "#b7c78c"
        ];

        for (let i = 0; i < 6; i++) {
            const altura = 20 + (i % 3) * 5;

            ctx.fillStyle = cores[i];
            ctx.fillRect(
                x + 8 + i * 19,
                y + 34 - altura,
                14,
                altura
            );

            ctx.fillStyle = "rgba(0,0,0,.25)";
            ctx.fillRect(
                x + 10 + i * 19,
                y + 10,
                2,
                altura - 10
            );
        }
    }

    function desenharEstantes() {
        for (let x = 35; x < MUNDO; x += 245) {
            desenharEstante(x, 78);
        }

        // Colunas decorativas.
        for (let x = 0; x < MUNDO; x += 475) {
            ctx.fillStyle = "#142c20";
            ctx.fillRect(x, 30, 9, 220);

            ctx.fillStyle = "#315b49";
            ctx.fillRect(x - 4, 30, 17, 7);
        }
    }

    function desenharPlataformas() {
        plataformas.forEach(p => {
            ctx.fillStyle = "#142c20";
            ctx.fillRect(p.x, p.y, p.largura, p.altura);

            ctx.fillStyle = "#315b49";
            ctx.fillRect(p.x, p.y, p.largura, 5);

            ctx.fillStyle = "rgba(217, 155, 89, .45)";
            ctx.fillRect(p.x, p.y + 6, p.largura, 2);

            // Detalhes pixelados.
            for (let x = p.x + 12; x < p.x + p.largura; x += 35) {
                ctx.fillStyle = "rgba(227, 236, 229, .12)";
                ctx.fillRect(x, p.y + 15, 12, 3);
            }
        });
    }

    function desenharLivro(livro) {
        if (livro.coletado) return;

        const brilho = Math.sin(Date.now() / 180) * 3;

        ctx.save();
        ctx.translate(livro.x, livro.y + brilho);

        // Brilho externo.
        ctx.fillStyle = "rgba(217, 155, 89, .13)";
        ctx.fillRect(-9, -9, 34, 34);

        // Capa.
        ctx.fillStyle = "#d99b59";
        ctx.fillRect(0, 0, 17, 21);

        ctx.fillStyle = "#8b5e3c";
        ctx.fillRect(3, 3, 11, 15);

        ctx.fillStyle = "#f5d7a4";
        ctx.fillRect(6, 6, 5, 2);
        ctx.fillRect(6, 11, 5, 2);

        ctx.fillStyle = "#e3ece5";
        ctx.fillRect(0, 0, 2, 21);

        ctx.restore();
    }

    function desenharArmadilha(armadilha) {
        const pulso = Math.sin(Date.now() / 90) * 2;

        ctx.fillStyle = "#5a3027";
        ctx.fillRect(
            armadilha.x,
            armadilha.y + pulso,
            armadilha.largura,
            armadilha.altura
        );

        ctx.fillStyle = "#d99b59";

        for (let i = 0; i < 3; i++) {
            ctx.fillRect(
                armadilha.x + i * 10,
                armadilha.y - 5 + pulso,
                7,
                8
            );
        }

        ctx.fillStyle = "#ff8066";
        ctx.fillRect(
            armadilha.x + 10,
            armadilha.y + 8 + pulso,
            7,
            5
        );
    }

    function desenharCheckpoint() {
        const x = pontoCheckpoint.x - 22;

        ctx.fillStyle = "#315b49";
        ctx.fillRect(x, 235, 5, 85);

        ctx.fillStyle = checkpointAtivo
            ? "#70e99a"
            : "#8b5e3c";

        ctx.fillRect(x + 5, 238, 28, 18);

        ctx.fillStyle = "#07130e";
        ctx.fillRect(x + 10, 244, 15, 3);

        if (checkpointAtivo) {
            ctx.fillStyle = "rgba(112, 233, 154, .2)";
            ctx.fillRect(x - 12, 220, 60, 100);
        }
    }

    function desenharSaida() {
        const brilho = Math.sin(Date.now() / 200) * 5;

        ctx.fillStyle = "#183b2a";
        ctx.fillRect(saidaFinal, 235, 48, 85);

        ctx.fillStyle = "#d99b59";
        ctx.fillRect(saidaFinal + 5, 240, 38, 80);

        ctx.fillStyle = "#07130e";
        ctx.fillRect(saidaFinal + 12, 250, 24, 70);

        ctx.fillStyle = "#70e99a";
        ctx.fillRect(saidaFinal + 29, 280 + brilho, 4, 4);

        ctx.fillStyle = "#d99b59";
        ctx.font = "bold 10px monospace";
        ctx.textAlign = "center";
        ctx.fillText("EXIT", saidaFinal + 24, 228);
    }

    function desenharJogador() {
        const piscando = Date.now() - ultimoDano < 1000 &&
            Math.floor(Date.now() / 90) % 2 === 0;

        if (piscando) return;

        const x = jogador.x;
        const y = jogador.y;

        // Sombra.
        ctx.fillStyle = "rgba(0,0,0,.35)";
        ctx.fillRect(x - 3, y + jogador.altura, 28, 4);

        // Corpo pixelado.
        ctx.fillStyle = "#e3ece5";
        ctx.fillRect(x + 3, y + 8, 16, 18);

        // Cabeça.
        ctx.fillStyle = "#d99b59";
        ctx.fillRect(x + 2, y, 18, 13);

        // Cabelo.
        ctx.fillStyle = "#234535";
        ctx.fillRect(x + 2, y, 18, 5);
        ctx.fillRect(x, y + 4, 4, 5);

        // Olhos.
        ctx.fillStyle = "#07130e";

        const olhoX = jogador.olhando === 1 ? 13 : 5;

        ctx.fillRect(x + olhoX, y + 7, 3, 3);

        // Pernas animadas.
        ctx.fillStyle = "#315b49";

        if (Math.abs(jogador.velocidadeX) > 0.1) {
            const passo = Math.sin(jogador.animacao) * 3;

            ctx.fillRect(x + 4, y + 24, 6, 6 + passo);
            ctx.fillRect(x + 13, y + 24, 6, 6 - passo);
        } else {
            ctx.fillRect(x + 4, y + 24, 6, 6);
            ctx.fillRect(x + 13, y + 24, 6, 6);
        }

        // Contorno.
        ctx.strokeStyle = "#70e99a";
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 1, y, 20, 30);
    }

    function desenharMundo() {
        desenharFundo();

        ctx.save();
        ctx.translate(-cameraX, 0);

        desenharEstantes();
        desenharPlataformas();
        desenharCheckpoint();

        armadilhas.forEach(desenharArmadilha);
        livros.forEach(desenharLivro);

        desenharSaida();
        desenharJogador();

        ctx.restore();

        // Vinheta superior.
        ctx.fillStyle = "rgba(0,0,0,.2)";
        ctx.fillRect(0, 0, LARGURA, 18);

        ctx.fillStyle = "#70e99a";
        ctx.font = "10px monospace";
        ctx.textAlign = "left";
        ctx.fillText(
            `POS: ${Math.floor(jogador.x).toString().padStart(4, "0")}`,
            12,
            13
        );
    }

    // ==========================================
    // MOVIMENTAÇÃO E FÍSICA
    // ==========================================

function atualizarJogador() {
    const andandoDireita = teclas.arrowright || teclas.d;
    const andandoEsquerda = teclas.arrowleft || teclas.a;
    const correndo = teclas.shift;

    const velocidadeAtual = correndo
        ? jogador.velocidade * 1.7
        : jogador.velocidade;

    // Movimento horizontal
    if (andandoDireita) {
        jogador.velocidadeX = velocidadeAtual;
        jogador.olhando = 1;
    } else if (andandoEsquerda) {
        jogador.velocidadeX = -velocidadeAtual;
        jogador.olhando = -1;
    } else {
        jogador.velocidadeX *= 0.75;
    }

    // Pulo
    if (
        (teclas.space || teclas.arrowup || teclas.w) &&
        jogador.noChao
    ) {
        jogador.velocidadeY = -jogador.forcaPulo;
        jogador.noChao = false;
    }

    // Animação
    if (Math.abs(jogador.velocidadeX) > 0.1) {
        jogador.animacao += correndo ? 0.4 : 0.25;
    }

    const anteriorY = jogador.y;

    // Movimento
    jogador.x += jogador.velocidadeX;

    jogador.x = Math.max(
        0,
        Math.min(MUNDO - jogador.largura, jogador.x)
    );

    // Gravidade
    jogador.velocidadeY += GRAVIDADE;
    jogador.y += jogador.velocidadeY;

    jogador.noChao = false;

    // Colisão com plataformas
    plataformas.forEach(p => {
        const estavaAcima =
            anteriorY + jogador.altura <= p.y;

        const estaAbaixo =
            jogador.y + jogador.altura >= p.y;

        const horizontal =
            jogador.x + jogador.largura > p.x &&
            jogador.x < p.x + p.largura;

        if (
            jogador.velocidadeY >= 0 &&
            estavaAcima &&
            estaAbaixo &&
            horizontal
        ) {
            jogador.y = p.y - jogador.altura;
            jogador.velocidadeY = 0;
            jogador.noChao = true;
        }
    });

    // Caiu em um buraco
    if (jogador.y > ALTURA + 35) {
        receberDano();
        return;
    }

    // Coleta dos livros
    livros.forEach(livro => {
        if (livro.coletado) return;

        const caixaLivro = {
            x: livro.x - 3,
            y: livro.y - 5,
            largura: 25,
            altura: 28
        };

        if (colisao(jogador, caixaLivro)) {
            livro.coletado = true;
            livrosColetados++;

            atualizarHUD();
            escreverStatus("ARQUIVO RECUPERADO");
        }
    });

    // Colisão com armadilhas
    armadilhas.forEach(a => {
        if (colisao(jogador, a)) {
            receberDano();
        }
    });

    // Checkpoint
    if (!checkpointAtivo && jogador.x >= 1000) {
        checkpointAtivo = true;
        mensagemCheckpoint = Date.now();

        escreverStatus("CHECKPOINT SALVO");
        atualizarHUD();
    }

    // Saída
    if (jogador.x >= saidaFinal - 8) {
        if (livrosColetados === 6) {
            terminarJogo(true);
            return;
        }

        jogador.x = saidaFinal - 12;
        escreverStatus("ACESSO NEGADO: FALTAM ARQUIVOS");
    }

    // Câmera
    cameraX = Math.max(
        0,
        Math.min(jogador.x - 260, MUNDO - LARGURA)
    );
}

function atualizarArmadilhas() {
    armadilhas.forEach(a => {
        a.x += a.velocidade * a.direcao;

        if (a.x <= a.inicio) {
            a.x = a.inicio;
            a.direcao = 1;
        }

        if (a.x + a.largura >= a.fim) {
            a.x = a.fim - a.largura;
            a.direcao = -1;
        }
    });
}

    // ==========================================
    // TELAS DE RESULTADO
    // ==========================================

    function desenharTelaResultado(titulo, linha1, linha2, cor) {
        ctx.fillStyle = "rgba(3, 12, 8, .94)";
        ctx.fillRect(0, 0, LARGURA, ALTURA);

        ctx.strokeStyle = cor;
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, LARGURA - 48, ALTURA - 48);

        ctx.textAlign = "center";

        ctx.fillStyle = cor;
        ctx.font = "bold 28px monospace";
        ctx.fillText(titulo, LARGURA / 2, 125);

        ctx.fillStyle = "#e3ece5";
        ctx.font = "14px monospace";
        ctx.fillText(linha1, LARGURA / 2, 175);

        ctx.fillStyle = "#8da997";
        ctx.font = "12px monospace";
        ctx.fillText(linha2, LARGURA / 2, 210);

        ctx.fillStyle = "#d99b59";
        ctx.font = "11px monospace";
        ctx.fillText(
            "CLICKBOOK_SYSTEM.exe",
            LARGURA / 2,
            275
        );
    }

    function terminarJogo(resultado) {
        if (encerrado) return;

        encerrado = true;
        venceu = resultado;

        cancelAnimationFrame(animacao);

        if (venceu) {
            escreverStatus("MISSÃO CONCLUÍDA");

            desenharTelaResultado(
                "ACESSO CONCEDIDO",
                "Todos os 6 arquivos foram recuperados.",
                "Você encontrou a saída da biblioteca.",
                "#70e99a"
            );

            descobrir(
                "terminal",
                "VOCÊ ESCAPOU DA BIBLIOTECA! 🏆📚 Você recuperou os seis arquivos, superou as armadilhas e encontrou a saída. O sistema reconheceu sua conquista. Parabéns, explorador! Parece que você merece conhecer um pouco mais dos arquivos secretos do ClickBook..."
            );

            const mensagem = document.createElement("p");
            mensagem.className = "cb-fuga-vitoria";
            mensagem.textContent =
                ">> CONQUISTA DESBLOQUEADA: O SISTEMA ESQUECIDO";

            jogo.appendChild(mensagem);

            botaoReiniciar.hidden = true;
            return;
        }

        escreverStatus("MISSÃO FALHOU");

        desenharTelaResultado(
            "ACESSO NEGADO",
            "O sistema encerrou sua tentativa.",
            "Não desista. A biblioteca ainda guarda seus arquivos.",
            "#ff8066"
        );

        botaoReiniciar.hidden = false;
    }

    // ==========================================
    // LOOP PRINCIPAL
    // ==========================================

    function atualizar() {
        if (encerrado) return;

        const agora = Date.now();
        const delta = Math.min((agora - ultimoTempo) / 1000, 0.05);

        ultimoTempo = agora;
        tempoRestante -= delta;

        if (tempoRestante <= 0) {
            tempoRestante = 0;
            atualizarHUD();
            terminarJogo(false);
            return;
        }

        atualizarArmadilhas();
        atualizarJogador();

        if (encerrado) return;

        atualizarHUD();
        desenharMundo();

        if (
            checkpointAtivo &&
            Date.now() - mensagemCheckpoint < 1800
        ) {
            ctx.fillStyle = "#70e99a";
            ctx.font = "bold 15px monospace";
            ctx.textAlign = "center";
            ctx.fillText(
                ">> CHECKPOINT SALVO!",
                LARGURA / 2,
                45
            );
        }

        animacao = requestAnimationFrame(atualizar);
    }

    // ==========================================
    // CONTROLES
    // ==========================================
function aoPressionar(evento) {
    const tecla = evento.key === " "
        ? "space"
        : evento.key.toLowerCase();

    if (
        ["arrowup", "arrowdown", "arrowleft",
         "arrowright", "space"].includes(tecla)
    ) {
        evento.preventDefault();
    }

    teclas[tecla] = true;
}

function aoSoltar(evento) {
    const tecla = evento.key === " "
        ? "space"
        : evento.key.toLowerCase();

    teclas[tecla] = false;
}
    function limparTeclas() {
        Object.keys(teclas).forEach(tecla => {
            teclas[tecla] = false;
        });
    }

    function removerControles() {
        document.removeEventListener("keydown", aoPressionar);
        document.removeEventListener("keyup", aoSoltar);
        window.removeEventListener("blur", limparTeclas);
    }

    document.addEventListener("keydown", aoPressionar);
    document.addEventListener("keyup", aoSoltar);
    window.addEventListener("blur", limparTeclas);

    // ==========================================
    // REINICIAR E SAIR
    // ==========================================

    function reiniciarJogo() {
        cancelAnimationFrame(animacao);
        limparTeclas();
        encerrado = false;
        venceu = false;

        livrosColetados = 0;
        vidas = 2;
        tempoRestante = TEMPO_INICIAL;

        ultimoTempo = Date.now();
        ultimoDano = 0;

        checkpointAtivo = false;
        mensagemCheckpoint = 0;

        livros.forEach(livro => {
            livro.coletado = false;
        });

        armadilhas[0].x = 340;
        armadilhas[0].direcao = 1;

        armadilhas[1].x = 730;
        armadilhas[1].direcao = -1;

        armadilhas[2].x = 1510;
            armadilhas[2].direcao = 1;
        armadilhas[3].x = 600;
        armadilhas[3].direcao = 1;

        armadilhas[4].x = 1150;
        armadilhas[4].direcao = -1;
            reiniciarPosicao();

        botaoReiniciar.hidden = true;

        atualizarHUD();
        escreverStatus("SISTEMA REINICIADO");

        animacao = requestAnimationFrame(atualizar);

        canvas.focus();
    }

    function sairDoJogo() {
        encerrado = true;

        cancelAnimationFrame(animacao);
        removerControles();

        sairDoJogoAtual = null;

        jogo.remove();
        formulario.hidden = false;
        campo.focus();
    }

    botaoSair.addEventListener("click", sairDoJogo);
    botaoReiniciar.addEventListener("click", reiniciarJogo);



    // ==========================================
    // INICIALIZAÇÃO
    // ==========================================

    atualizarHUD();
    desenharMundo();

    escreverStatus("SISTEMA ATIVO");

    canvas.focus();

    animacao = requestAnimationFrame(atualizar);

    sairDoJogoAtual = sairDoJogo;
}


    function escreverLinha(texto, classe = "") {
        const linha = document.createElement("p");

        linha.className = `cb-terminal-linha ${classe}`;
        linha.textContent = texto;

        saida.appendChild(linha);
        saida.scrollTop = saida.scrollHeight;
    }

    function abrirTerminal() {
        if (terminalAberto) return;

        terminalAberto = true;
        terminal.hidden = false;

        document.body.classList.add("cb-terminal-aberto");

        saida.replaceChildren();

        const mensagens = [
            "Inicializando sistema...",
            "Carregando arquivos da biblioteca...",
            "Verificando conexões...",
            "Conexão estabelecida.",
            "",
            "Bem-vindo ao sistema oculto do ClickBook!",
            "Digite 'ajuda' para conhecer os comandos disponíveis."
        ];

        let indice = 0;

        function proximaMensagem() {
            if (!terminalAberto || indice >= mensagens.length) {
                campo.focus();
                return;
            }

            escreverLinha(mensagens[indice]);

            indice++;

            setTimeout(proximaMensagem, 280);
        }

        proximaMensagem();

    }
function fecharTerminal() {
    if (sairDoJogoAtual) {
        sairDoJogoAtual();
        sairDoJogoAtual = null;
    }

    terminalAberto = false;
    terminal.hidden = true;

    document.body.classList.remove("cb-terminal-aberto");
}

    function executarComando(comando) {
        const texto = comando.trim().toLowerCase();

        if (!texto) return;

        escreverLinha(`visitante@clickbook:~$ ${comando}`, "comando");

        switch (texto) {

            case "ajuda":
                escreverLinha("COMANDOS DISPONÍVEIS:");
                escreverLinha("ajuda   - Exibe os comandos.");
                escreverLinha("sobre   - Informações sobre o sistema.");
                escreverLinha("equipe  - Mensagem dos criadores.");
                escreverLinha("limpar  - Limpa a tela.");
                escreverLinha("jogar   - Inicia a Fuga da Biblioteca.");
                escreverLinha("sair    - Fecha o terminal.");
                break;

            case "sobre":
                escreverLinha("CLICKBOOK SYSTEM v1.0");
                escreverLinha("Uma biblioteca digital feita de histórias,");
                escreverLinha("memórias, cultura e descobertas.");
                escreverLinha("Alguns arquivos ainda escondem surpresas...");
                break;

            case "equipe":
                escreverLinha("==================================");
                escreverLinha("MENSAGEM ENCONTRADA!");
                escreverLinha("");
                escreverLinha("Por trás de cada página, cada detalhe");
                escreverLinha("e cada história existe uma equipe.");
                escreverLinha("");
                escreverLinha("Este projeto foi construído com");
                escreverLinha("criatividade, dedicação e curiosidade.");
                escreverLinha("");
                escreverLinha("Obrigado por explorar o ClickBook!");
                escreverLinha("agradeça o professor lucas prudente pela quantidade de easter eggs");
                escreverLinha("— Equipe ClickBook");
                escreverLinha("==================================");
                break;

            case "limpar":
                saida.replaceChildren();
                break;

            case "sair":
                escreverLinha("Encerrando conexão...");
                setTimeout(fecharTerminal, 500);
                break;

          case "jogar":
            iniciarFugaBiblioteca();
            break;
            default:
                escreverLinha(
                    `Comando não reconhecido: "${comando}".`,
                    "erro"
                );
                escreverLinha("Digite 'ajuda' para consultar os comandos.");
        }

        saida.scrollTop = saida.scrollHeight;
    }

    formulario.addEventListener("submit", evento => {
        evento.preventDefault();

        const comando = campo.value;

        campo.value = "";

        executarComando(comando);
        campo.focus();
    });

    botaoFechar.addEventListener("click", fecharTerminal);

    terminal.addEventListener("click", evento => {
        if (evento.target === terminal) {
            fecharTerminal();
        }
    });

    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape" && terminalAberto) {
            fecharTerminal();
        }
    });

    // Disponibiliza a abertura do terminal.
    window.abrirTerminalClickBook = abrirTerminal;
}

function iniciarTerminalSecreto() {
    criarTerminalSecreto();

    document.addEventListener("keydown", evento => {
        if (
            evento.ctrlKey &&
            evento.shiftKey &&
            evento.key.toLowerCase() === "k"
        ) {
            evento.preventDefault();

            window.abrirTerminalClickBook?.();
        }
    });
}
    // ================================================
    // ELEMENTOS SECRETOS NAS PÁGINAS
    // ================================================

    function iniciarElementosPersonalizados() {
        document.addEventListener("click", evento => {
            if (!(evento.target instanceof Element)) return;

            const elemento = evento.target.closest("[data-easter-egg]");

            if (!elemento) return;

            const id = elemento.dataset.easterEgg;
            const mensagem = elemento.dataset.easterMensagem;

            descobrir(id, mensagem);
        });
    }

// ================================================
// EFEITOS SECRETOS DOS NOMES DA EQUIPE
// ================================================

function iniciarEfeitosDosNomes() {
    const nomes = {
        iago: "😎",
        maite: "🐴",
        suri: "💖",
        massani: "🎮",
        micael: "☠️",
        eike: "🔩",
        gisele: "📖"
    };

  let digitacaoNomes = "";

const nomeSalvo = lerPreferencia(CHAVE_NOME);

let nomeAtivo = nomes[nomeSalvo]
    ? nomeSalvo
    : null;

let ultimoRastro = 0;
    let posicaoX = window.innerWidth / 2;
    let posicaoY = window.innerHeight / 2;

    // Explosão de emojis
    function criarExplosao(nome, emoji) {
        const quantidade = 9;

        for (let i = 0; i < quantidade; i++) {
            const particula = document.createElement("span");

            particula.className = `cb-nome-efeito cb-nome-${nome}`;
            particula.textContent = emoji;
            particula.setAttribute("aria-hidden", "true");

            const angulo = (Math.PI * 2 * i) / quantidade;
            const distancia = 65 + Math.random() * 100;

            const deslocamentoX = Math.cos(angulo) * distancia;
            const deslocamentoY = Math.sin(angulo) * distancia;

            particula.style.left = `${posicaoX}px`;
            particula.style.top = `${posicaoY}px`;

            particula.style.setProperty("--movimento-x", `${deslocamentoX}px`);
            particula.style.setProperty("--movimento-y", `${deslocamentoY}px`);

            document.body.appendChild(particula);

            particula.addEventListener("animationend", () => {
                particula.remove();
            }, { once: true });

            setTimeout(() => particula.remove(), 1800);
        }
    }

    // Rastro contínuo
    function criarRastro(nome, emoji, x, y) {
        const particula = document.createElement("span");

        particula.className = `cb-nome-efeito cb-nome-rastro cb-nome-${nome}`;
        particula.textContent = emoji;
        particula.setAttribute("aria-hidden", "true");

        particula.style.left = `${x}px`;
        particula.style.top = `${y}px`;

        document.body.appendChild(particula);

        particula.addEventListener("animationend", () => {
            particula.remove();
        }, { once: true });

        setTimeout(() => particula.remove(), 1200);
    }

    // Acompanha o mouse e cria o rastro
    document.addEventListener("pointermove", evento => {
        posicaoX = evento.clientX;
        posicaoY = evento.clientY;

        if (!nomeAtivo) return;

        const agora = Date.now();

        // Controla a quantidade de emojis criados
        if (agora - ultimoRastro < 65) return;

        ultimoRastro = agora;

        criarRastro(
            nomeAtivo,
            nomes[nomeAtivo],
            posicaoX,
            posicaoY
        );
    });

    // Detecta os nomes digitados
  document.addEventListener("keydown", evento => {
    if (document.querySelector(".cb-fuga-jogo")) return;

    const elemento = evento.target;
  
        if (
            elemento instanceof HTMLElement &&
            (
                elemento.isContentEditable ||
                ["INPUT", "TEXTAREA", "SELECT"].includes(elemento.tagName)
            )
        ) {
            return;
        }

        if (evento.ctrlKey || evento.altKey || evento.metaKey) return;
        if (evento.key.length !== 1) return;

        digitacaoNomes += evento.key.toLowerCase();
        digitacaoNomes = digitacaoNomes.slice(-20);

        for (const [nome, emoji] of Object.entries(nomes)) {
            if (digitacaoNomes.endsWith(nome)) {
                digitacaoNomes = "";

                // Digitar o mesmo nome novamente desativa o efeito
               if (nomeAtivo === nome) {
    nomeAtivo = null;

    salvarPreferencia(CHAVE_NOME, "");

    return;
}

// Ativa ou troca o efeito
nomeAtivo = nome;

salvarPreferencia(CHAVE_NOME, nome);

ultimoRastro = 0;

                // Mantém a explosão original
                criarExplosao(nome, emoji);

                break;
            }
        }
    });
}
// ================================================
// EASTER EGG — MINI FURACÃO
// Clique no pequeno redemoinho para bagunçar a página.
// ================================================

function iniciarMiniFuracao() {
    if (document.querySelector("#cb-mini-furacao")) return;

    // Estilos do efeito
    const estilo = document.createElement("style");

    estilo.id = "cb-mini-furacao-estilos";

    estilo.textContent = `
        #cb-mini-furacao {
            position: fixed;
            right: 24px;
            bottom: 24px;
            z-index: 99990;
            width: 54px;
            height: 54px;
            border: 1px solid rgba(217,155,89,.65);
            border-radius: 50%;
            background: #234535;
            color: #faf8f4;
            font-size: 27px;
            cursor: pointer;
            box-shadow: 0 5px 22px rgba(0,0,0,.22);
            transition: transform .3s ease, box-shadow .3s ease;
        }

        #cb-mini-furacao:hover {
            transform: scale(1.15) rotate(20deg);
            box-shadow: 0 0 25px rgba(217,155,89,.65);
        }

        #cb-mini-furacao.cb-furacao-carregando {
            animation: cb-furacao-carregar .55s ease-in-out infinite alternate;
        }

        @keyframes cb-furacao-carregar {
            from { transform: rotate(0deg) scale(1); }
            to { transform: rotate(180deg) scale(1.3); }
        }

        #cb-furacao-cena {
            position: fixed;
            inset: 0;
            z-index: 99989;
            pointer-events: none;
            overflow: hidden;
            display: grid;
            place-items: center;
            background: radial-gradient(
                circle,
                rgba(35,69,53,.08),
                rgba(7,19,14,.25)
            );
            opacity: 0;
            transition: opacity .5s ease;
        }

        #cb-furacao-cena.cb-furacao-visivel {
            opacity: 1;
        }

        .cb-furacao-redemoinho {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 30px;
            height: 30px;
            display: grid;
            place-items: center;
            font-size: 30px;
            filter: drop-shadow(0 0 15px rgba(217,155,89,.7));
            transform: translate(-50%, -50%);
        }

        .cb-furacao-redemoinho.cb-furacao-crescendo {
            animation: cb-furacao-crescer 4.2s ease-in-out forwards;
        }

        @keyframes cb-furacao-crescer {
            0% {
                transform: translate(-50%, -50%) rotate(0deg) scale(.5);
            }
            35% {
                transform: translate(-50%, -50%) rotate(720deg) scale(5);
            }
            70% {
                transform: translate(-50%, -50%) rotate(1500deg) scale(9);
            }
            100% {
                transform: translate(-50%, -50%) rotate(2200deg) scale(13);
                opacity: .2;
            }
        }

        .cb-furacao-particula {
            position: absolute;
            left: 50%;
            top: 50%;
            font-size: var(--tamanho);
            color: #d99b59;
            opacity: 0;
            animation: cb-furacao-particula 1.8s ease-out forwards;
            animation-delay: var(--atraso);
        }

        @keyframes cb-furacao-particula {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(.2) rotate(0deg);
            }
            20% {
                opacity: 1;
            }
            100% {
                opacity: 0;
                transform:
                    translate(
                        calc(-50% + var(--x)),
                        calc(-50% + var(--y))
                    )
                    scale(1.5)
                    rotate(540deg);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            #cb-mini-furacao,
            #cb-furacao-cena,
            .cb-furacao-redemoinho,
            .cb-furacao-particula {
                animation-duration: .01ms !important;
                transition-duration: .01ms !important;
            }
        }
    `;

    document.head.appendChild(estilo);

    // Botão discreto
        const botao = document.querySelector("#btn-mini-furacao");

        if (!botao) return;
    let furacaoAtivo = false;

    function criarCena() {
        const cena = document.createElement("div");

        cena.id = "cb-furacao-cena";

        cena.innerHTML = `
            <div class="cb-furacao-redemoinho">🌪️</div>
        `;

        document.body.appendChild(cena);

        return cena;
    }

    function criarParticulas(cena) {
        const simbolos = ["📖", "✦", "✧", "🍃", "✨", "📜", "★"];

        for (let i = 0; i < 45; i++) {
            const particula = document.createElement("span");

            particula.className = "cb-furacao-particula";
            particula.textContent =
                simbolos[Math.floor(Math.random() * simbolos.length)];

            particula.style.setProperty(
                "--x",
                `${(Math.random() - .5) * window.innerWidth}px`
            );

            particula.style.setProperty(
                "--y",
                `${(Math.random() - .5) * window.innerHeight}px`
            );

            particula.style.setProperty(
                "--tamanho",
                `${14 + Math.random() * 24}px`
            );

            particula.style.setProperty(
                "--atraso",
                `${Math.random() * .8}s`
            );

            cena.appendChild(particula);
        }
    }

    function obterElementosDaPagina() {
        const ignorar = [
            "#cb-mini-furacao",
            "#cb-furacao-cena",
            "#cb-egg-modal",
            "#cb-egg-caderno",
            "#cb-egg-painel",
            "#cb-terminal",
            "#cb-gato-miau"
        ];

        return [...document.body.querySelectorAll("*")].filter(elemento => {
            if (ignorar.some(seletor => elemento.closest(seletor))) {
                return false;
            }

            if (
                ["SCRIPT", "STYLE", "LINK", "META", "NOSCRIPT"].includes(
                    elemento.tagName
                )
            ) {
                return false;
            }

            if (elemento.closest("[hidden]")) return false;

            const retangulo = elemento.getBoundingClientRect();

            return (
                retangulo.width > 0 &&
                retangulo.height > 0 &&
                getComputedStyle(elemento).visibility !== "hidden"
            );
        });
    }

    function baguncarPagina(elementos) {
        const animacoes = [];

        elementos.forEach(elemento => {
            const distanciaX = (Math.random() - .5) * window.innerWidth * 1.8;
            const distanciaY = (Math.random() - .5) * window.innerHeight * 1.8;

          const rotacao = (Math.random() - .5) * 650;

            const animacao = elemento.animate(
                [
                    {
                        translate: "0px 0px",
                        rotate: "0deg",
                        scale: "1"
                    },
                    {
                        translate: "0px 0px",
                        rotate: `${rotacao * .25}deg`,
                        scale: ".65",
                        offset: .28
                    },
                    {
                        translate: `${distanciaX * .25}px ${distanciaY * .25}px`,
                        rotate: `${rotacao * .55}deg`,
                        scale: ".8",
                        offset: .55
                    },
                    {
                        translate: `${distanciaX}px ${distanciaY}px`,
                        rotate: `${rotacao}deg`,
                        scale: `${.5 + Math.random() * 1.2}`,
                        offset: .78
                    },
                    {
                        translate: "0px 0px",
                        rotate: "0deg",
                        scale: "1"
                    }
                ],
                {
                    duration: 3500 + Math.random() * 500,
                    easing: "cubic-bezier(.55,.05,.25,1)",
                    fill: "none"
                }
            );

            animacoes.push(animacao);
        });

        return animacoes;
    }

    function ativarFuracao() {
        if (furacaoAtivo) return;

        furacaoAtivo = true;
        botao.disabled = true;
        botao.classList.add("cb-furacao-carregando");

        const cena = criarCena();
        const redemoinho = cena.querySelector(".cb-furacao-redemoinho");

        // Pequena preparação antes do caos.
        setTimeout(() => {
            if (!cena.isConnected) return;

            botao.classList.remove("cb-furacao-carregando");

            cena.classList.add("cb-furacao-visivel");
            redemoinho.classList.add("cb-furacao-crescendo");

            criarParticulas(cena);

            const elementos = obterElementosDaPagina();
            const animacoes = baguncarPagina(elementos);

            // Restaura tudo depois da bagunça.
            setTimeout(() => {
                animacoes.forEach(animacao => animacao.cancel());

                cena.classList.remove("cb-furacao-visivel");

                setTimeout(() => {
                    cena.remove();

                    furacaoAtivo = false;
                    botao.disabled = false;

                    descobrir(
                        "furacao",
                        "SOCORRO, O QUE ACONTECEU COM A BIBLIOTECA?! 🌪️📚 Você encontrou o Mini Furacão do ClickBook e desencadeou uma confusão daquelas! Ainda bem que as histórias sempre encontram o caminho de volta para suas páginas."
                    );
                }, 550);

            }, 5100);

        }, 1000);
    }

    botao.addEventListener("click", ativarFuracao);
}

function restaurarPreferencias() {
    const temaAtivo =
        lerPreferencia(CHAVE_TEMA) === "true";

    document.body.classList.toggle(
        "cb-modo-noturno",
        temaAtivo
    );

    if (temaAtivo) {
        criarEstrelasNoturnas();
    }
}
    // ================================================
    // INICIALIZAÇÃO
    // ================================================
function iniciar() {
    criarModal();
    criarCaderno();

    restaurarPreferencias();
    iniciarSegredoDaLogo();
    iniciarSegredoDoTeclado();
    iniciarRastroDePoesia();
    iniciarEfeitosDosNomes();
    iniciarSegredoDoRodape();
    iniciarSegredoDosCliques();
    iniciarTerminalSecreto();
    iniciarMiniFuracao();
    iniciarSegredoDaInatividade();
    iniciarElementosPersonalizados();

    verificarCapituloFinal();
}

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciar);
    } else {
        iniciar();
    }

})();