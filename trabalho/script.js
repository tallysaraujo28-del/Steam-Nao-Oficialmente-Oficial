document.addEventListener("DOMContentLoaded", () => {
    // Menus suspensos: Explorar, Recomendações e Categorias
    const dropdowns = document.querySelectorAll(".suspensar");

    dropdowns.forEach((dropdown) => {
        const botao = dropdown.querySelector(".suspensar__botao");

        botao?.addEventListener("click", (evento) => {
            evento.stopPropagation();

            const vaiAbrir = !dropdown.classList.contains("aberto");

            dropdowns.forEach((outro) => {
                outro.classList.remove("aberto");
                outro.querySelector(".suspensar__botao")?.setAttribute("aria-expanded", "false");
            });

            if (vaiAbrir) {
                dropdown.classList.add("aberto");
                botao.setAttribute("aria-expanded", "true");
            }
        });
    });

    document.addEventListener("click", (evento) => {
        if (!evento.target.closest(".suspensar")) {
            dropdowns.forEach((dropdown) => {
                dropdown.classList.remove("aberto");
                dropdown.querySelector(".suspensar__botao")?.setAttribute("aria-expanded", "false");
            });
        }
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            dropdowns.forEach((dropdown) => {
                dropdown.classList.remove("aberto");
                dropdown.querySelector(".suspensar__botao")?.setAttribute("aria-expanded", "false");
            });
        }
    });

    // Pesquisa e filtro do catálogo
    const campoBusca = document.querySelector(".pesquisar__barra input");
    const formularioBusca = document.querySelector(".pesquisar__barra");
    const filtroGenero = document.querySelector("#filtro-genero");
    const cardsJogos = Array.from(document.querySelectorAll(".jogo-card"));
    const contador = document.querySelector("#contador-jogos");
    const semResultados = document.querySelector(".sem-resultados");

    function filtrarJogos() {
        if (!cardsJogos.length) return;

        const termo = (campoBusca?.value || "").trim().toLocaleLowerCase("pt-BR");
        const genero = filtroGenero?.value || "todos";
        let quantidade = 0;

        cardsJogos.forEach((card) => {
            const nome = card.dataset.nome || card.querySelector("h3")?.textContent.toLocaleLowerCase("pt-BR") || "";
            const categoria = (card.dataset.categoria || "").toLocaleLowerCase("pt-BR");
            const correspondeTexto = nome.includes(termo) || card.textContent.toLocaleLowerCase("pt-BR").includes(termo);
            const correspondeGenero = genero === "todos" || categoria === genero;
            const mostrar = correspondeTexto && correspondeGenero;

            card.hidden = !mostrar;
            if (mostrar) quantidade++;
        });

        if (contador) contador.textContent = `${quantidade} ${quantidade === 1 ? "jogo" : "jogos"}`;
        if (semResultados) semResultados.hidden = quantidade !== 0;
    }

    campoBusca?.addEventListener("input", filtrarJogos);
    filtroGenero?.addEventListener("change", filtrarJogos);

    formularioBusca?.addEventListener("submit", (evento) => {
        evento.preventDefault();
        filtrarJogos();
        document.querySelector(".pagina-catalogo")?.scrollIntoView({ behavior: "smooth" });
    });

    // Carrossel da página inicial
    const carrossel = document.querySelector(".destaques__cards");
    const cardsDestaque = Array.from(document.querySelectorAll(".destaques__cards .card"));
    const indicadores = Array.from(document.querySelectorAll(".indicador"));
    const proximo = document.querySelector(".destaques__setor--proximo");
    const anterior = document.querySelector(".destaques__setor--anterior");
    let indice = 0;

    function atualizarCarrossel() {
        if (!carrossel || !cardsDestaque.length) return;
        indice = (indice + cardsDestaque.length) % cardsDestaque.length;
        carrossel.style.transform = `translateX(-${indice * 100}%)`;
        indicadores.forEach((botao, posicao) => {
            botao.classList.toggle("ativo", posicao === indice);
        });
    }

    proximo?.addEventListener("click", () => {
        indice++;
        atualizarCarrossel();
    });

    anterior?.addEventListener("click", () => {
        indice--;
        atualizarCarrossel();
    });

    indicadores.forEach((botao, posicao) => {
        botao.addEventListener("click", () => {
            indice = posicao;
            atualizarCarrossel();
        });
    });

    // Mensagem demonstrativa dos botões de download já existentes
    document.querySelectorAll(".destaques__download").forEach((botao) => {
        botao.addEventListener("click", () => {
            alert("Este botão é demonstrativo: o catálogo ainda não possui downloads reais.");
        });
    });

    // Formulário de suporte
    const formularioSuporte = document.querySelector("#formulario-suporte");
    const resposta = document.querySelector("#resposta-formulario");

    formularioSuporte?.addEventListener("submit", (evento) => {
        evento.preventDefault();
        const nome = document.querySelector("#nome")?.value || "visitante";
        if (resposta) resposta.textContent = `Obrigado, ${nome}! Sua mensagem foi registrada nesta demonstração.`;
        formularioSuporte.reset();
    });
});
