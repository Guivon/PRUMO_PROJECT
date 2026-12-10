// ============================================================
// script.js do Prumo: um bloco por funcionalidade.
// Cada bloco só age se achar os elementos na página,
// por isso o mesmo arquivo serve para todas as páginas.
// ============================================================

// ---------- Ajudantes para ler o que está guardado no navegador ----------
function lerLista(chave) {
    try {
        return JSON.parse(localStorage.getItem(chave)) || [];
    } catch (erro) {
        return [];
    }
}

function lerSessao() {
    try {
        return JSON.parse(sessionStorage.getItem("sessao"));
    } catch (erro) {
        return null;
    }
}

const NOMES_AREA = { fiscal: "Fiscal", tributario: "Tributário", economico: "Econômico" };


// ============================================================
// ETAPA 3: Acessibilidade (tamanho da fonte e contraste)
// ============================================================
let tamanho = Number(localStorage.getItem("tamanho")) || 100;
let contraste = localStorage.getItem("contraste") || "padrao";

function aplicarAcessibilidade() {
    // tamanho: muda a fonte base da página (tudo em rem acompanha)
    document.documentElement.style.fontSize = tamanho + "%";

    // contraste: troca a classe na tag <html>
    document.documentElement.classList.remove("contraste-amarelo", "contraste-claro");
    if (contraste !== "padrao") {
        document.documentElement.classList.add("contraste-" + contraste);
    }

    localStorage.setItem("tamanho", tamanho);
    localStorage.setItem("contraste", contraste);

    // só existem na página de acessibilidade
    const saida = document.getElementById("tamanho-atual");
    if (saida) { saida.textContent = tamanho + "%"; }

    document.querySelectorAll(".contraste").forEach(function (botao) {
        const ativo = botao.dataset.contraste === contraste;
        botao.classList.toggle("active", ativo);
        botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    });
}
aplicarAcessibilidade();

document.querySelectorAll(".fonte").forEach(function (botao) {
    botao.addEventListener("click", function () {
        const passo = Number(botao.dataset.passo);   // -10, 10 ou 0 (padrão)
        if (passo === 0) {
            tamanho = 100;
        } else {
            tamanho = Math.min(160, Math.max(80, tamanho + passo));
        }
        aplicarAcessibilidade();
    });
});

document.querySelectorAll(".contraste").forEach(function (botao) {
    botao.addEventListener("click", function () {
        contraste = botao.dataset.contraste;
        aplicarAcessibilidade();
    });
});


// ============================================================
// ETAPA 2: Login (simulado) e "Entrar / Sair" no menu
// ============================================================
const sessao = lerSessao();

// No menu: "Entrar" vira "Sair (Cliente)" ou "Sair (Empresa)"
const linkLogin = document.getElementById("link-login");
if (linkLogin && sessao) {
    linkLogin.textContent = "Sair (" + (sessao.tipo === "empresa" ? "Empresa" : "Cliente") + ")";
    linkLogin.addEventListener("click", function (evento) {
        evento.preventDefault();
        sessionStorage.removeItem("sessao");
        window.location.href = "./index.html";
    });
}

// Na página de login: os dois formulários (cliente e empresa)
document.querySelectorAll(".form-login").forEach(function (formulario) {
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();                       // não recarrega a página
        const tipo = formulario.dataset.tipo;          // "cliente" ou "empresa"
        sessionStorage.setItem("sessao", JSON.stringify({ tipo: tipo }));
        window.location.href = (tipo === "empresa") ? "./anunciar.html" : "./catalogo.html";
    });
});


// ============================================================
// Contador de pedidos (aparece no menu de todas as páginas)
// ============================================================
const contador = document.getElementById("contador");
let pedidos = Number(localStorage.getItem("pedidos")) || 0;

function mostrarPedidos() {
    if (contador) { contador.textContent = pedidos; }
    localStorage.setItem("pedidos", pedidos);
}

function somarPedido() {
    pedidos = pedidos + 1;
    mostrarPedidos();
}
mostrarPedidos();

// Cada botão "Pedir contato" que já está no HTML soma 1
document.querySelectorAll(".pedir").forEach(function (botao) {
    botao.addEventListener("click", somarPedido);
});

const limpar = document.getElementById("limpar");
if (limpar) {
    limpar.addEventListener("click", function () {
        pedidos = 0;
        mostrarPedidos();
    });
}


// ============================================================
// ETAPA 1: Anunciar -> Catálogo
// ============================================================

// ----- 1A) Página "Anunciar": guarda o anúncio no navegador -----
const formAnuncio = document.getElementById("form-anuncio");
if (formAnuncio) {
    // só empresa logada vê o formulário
    const ehEmpresa = sessao !== null && sessao.tipo === "empresa";
    formAnuncio.classList.toggle("d-none", !ehEmpresa);
    document.getElementById("aviso-login").classList.toggle("d-none", ehEmpresa);

    // este evento só dispara se os campos "required" estiverem corretos
    formAnuncio.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const dados = new FormData(formAnuncio);

        const anuncio = {
            nome: dados.get("nome"),
            cnpj: dados.get("cnpj"),
            email: dados.get("email"),
            area: dados.get("area"),
            tipo: dados.get("tipo"),
            descricao: dados.get("descricao"),
            valor: dados.get("valor")
        };

        const lista = lerLista("anuncios");
        lista.push(anuncio);
        localStorage.setItem("anuncios", JSON.stringify(lista));

        formAnuncio.reset();
        document.getElementById("sucesso").classList.remove("d-none");
    });
}

// ----- 1B) Página "Catálogo": desenha um card para cada anúncio -----
function criarCard(anuncio) {
    const coluna = document.createElement("div");
    coluna.className = "prestadora";
    coluna.dataset.areas = anuncio.area;              // o filtro lê isto

    const cartao = document.createElement("article");
    cartao.className = "card h-100";

    const corpo = document.createElement("div");
    corpo.className = "card-body";

    const titulo = document.createElement("h2");
    titulo.textContent = anuncio.nome;

    const paragrafoSelo = document.createElement("p");
    const selo = document.createElement("span");
    selo.className = "badge theme-success";
    selo.textContent = NOMES_AREA[anuncio.area] || anuncio.area;
    paragrafoSelo.appendChild(selo);

    const descricao = document.createElement("p");
    descricao.textContent = anuncio.descricao;

    const lista = document.createElement("ul");
    const item = document.createElement("li");
    item.textContent = "Serviço " + anuncio.tipo + ": " + (anuncio.valor ? anuncio.valor : "sob consulta");
    lista.appendChild(item);

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-solid theme-success pedir";
    botao.textContent = "Pedir contato";
    botao.addEventListener("click", somarPedido);

    corpo.append(titulo, paragrafoSelo, descricao, lista, botao);
    cartao.appendChild(corpo);
    coluna.appendChild(cartao);
    return coluna;
}

const listaCatalogo = document.querySelector(".lista-prestadoras");
if (listaCatalogo) {
    lerLista("anuncios").forEach(function (anuncio) {
        listaCatalogo.appendChild(criarCard(anuncio));
    });
}

const limparAnuncios = document.getElementById("limpar-anuncios");
if (limparAnuncios) {
    limparAnuncios.addEventListener("click", function () {
        localStorage.removeItem("anuncios");
        window.location.reload();
    });
}


// ============================================================
// Filtro por área (no catálogo)
// ============================================================
const botoesFiltro = document.querySelectorAll(".filtro");

botoesFiltro.forEach(function (botao) {
    botao.addEventListener("click", function () {
        const area = botao.dataset.area;               // "todas", "fiscal"...

        botoesFiltro.forEach(function (b) {
            b.classList.remove("active");
            b.setAttribute("aria-pressed", "false");
        });
        botao.classList.add("active");
        botao.setAttribute("aria-pressed", "true");

        // busca os cards AGORA, para incluir os anúncios criados
        document.querySelectorAll(".prestadora").forEach(function (card) {
            const mostrar = area === "todas" || card.dataset.areas.includes(area);
            card.classList.toggle("d-none", !mostrar);
        });
    });
});