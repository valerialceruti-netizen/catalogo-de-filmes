// LISTA DE FILMES POR CATEGORIA

const categorias = [
    {
        nome: "Recomendados para você",
        filmes: [
            ["Luca", "8tABCBpzu3mZbzMB3sRzMEHEvJi"],
            ["Divertida Mente", "2H1TmgdfNtsKlU9jKdeNyYL5y8T"],
            ["Moana", "4JeejGugONWpJkbnvL12hVoYEDa"],
            ["Frozen", "kgwjIb2JDHRhNk13lmSxiClFjVk"],
            ["Encanto", "4j0PNHkMr5ax3IA8tjtxcmPU3QT"]
        ]
    },

    {
        nome: "Filmes da Marvel",
        filmes: [
            ["Vingadores", "RYMX2wcKCBAr24UyPD7xwmjaTn"],
            ["Homem-Aranha", "1g0dhYtq4irTY1GPXvft6k4YLjm"],
            ["Pantera Negra", "uxzzxijgPIY7slzFvMotPv8wjKA"],
            ["Guardiões da Galáxia", "r7vmZjiyZw9rpJMQJdXpjgiCOk9"],
            ["Doutor Estranho", "uGBVj3bEbCoZbDjjl9wTxcygko1"]
        ]
    },

    {
        nome: "Clássicos Disney",
        filmes: [
            ["O Rei Leão", "sKCr78MXSLixwmZ8DyJLrpMsd15"],
            ["Aladdin", "ykUEbfpkf8d0w49pHh0AD2KrT52"],
            ["A Bela e a Fera", "6aUWe0GSl69wMTSWWexsorMIvwU"],
            ["Mulan", "5TYgKxYhnhRNNwqnRAKHkgfqi2G"],
            ["A Pequena Sereia", "ym1dxyOk4jFcSl4Q2zmRrA5BEEN"]
        ]
    },

    {
        nome: "Aventuras e Fantasia",
        filmes: [
            ["Avatar", "kyeqWdyUXW608qlYkRqosgbbJyK"],
            ["Piratas do Caribe", "poHwCZeWzJCShH7tOjg8RIoyjcw"],
            ["Thor", "prSfAi1xGrhLQNxVSUFh61xQ4Qy"],
            ["Jurassic World", "A0LZHXUzo5C60Oahvt7VxvwuzHw"],
            ["Lightyear", "b9t3w1loraDh7hjdWmpcRCGODjZ"]
        ]
    },

    {
        nome: "Animações",
        filmes: [
            ["Toy Story", "uXDfjJbdP4ijW5hWSBrPrlKpxab"],
            ["Procurando Nemo", "eHuGQ10FUzK1mdOY69wF5pGgEf5"],
            ["Ratatouille", "t3vaWRPSf6WjDSamIkKDs1iQWna"],
            ["Os Incríveis", "2LqaLgk4Z226KkgPJuiOQ58wvrm"],
            ["Monstros S.A.", "sgheSKxZkttIe8ONsf2sWXPgip3"]
        ]
    }
];


// CRIAR AS FILEIRAS

const fileiras = document.getElementById("fileiras");

categorias.forEach(categoria => {

    const secao = document.createElement("section");

    secao.classList.add("fileira");

    secao.innerHTML = `
        <h2>${categoria.nome}</h2>

        <div class="filmes">

            ${categoria.filmes.map(filme => `

                <div class="filme">

                    <img
                        src="https://image.tmdb.org/t/p/w500/${filme[1]}.jpg"
                        alt="${filme[0]}"
                    >

                    <h3>${filme[0]}</h3>

                </div>

            `).join("")}

        </div>
    `;

    fileiras.appendChild(secao);

});


// PESQUISAR FILMES

const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", function() {

    const texto = pesquisa.value.toLowerCase();

    const todosFilmes = document.querySelectorAll(".filme");

    const todasFileiras = document.querySelectorAll(".fileira");

    todosFilmes.forEach(filme => {

        const nome = filme.querySelector("h3").textContent.toLowerCase();

        filme.style.display = nome.includes(texto) ? "block" : "none";

    });

    todasFileiras.forEach(fileira => {

        const filmesVisiveis = fileira.querySelectorAll(
            '.filme:not([style*="display: none"])'
        );

        fileira.style.display =
            filmesVisiveis.length > 0 ? "block" : "none";

    });

});


// BOTÃO DO BANNER

function irParaCatalogo() {

    document.getElementById("catalogo").scrollIntoView({
        behavior: "smooth"
    });

}