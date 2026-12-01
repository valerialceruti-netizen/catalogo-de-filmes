
const movies = [

    {
        title: "A Ilha das Estrelas",
        year: 2024,
        category: "Aventura",
        icon: "🏝️",
        color: "#126b9b",
        description: "Uma jornada mágica por uma ilha cheia de mistérios."
    },

    {
        title: "O Reino Encantado",
        year: 2023,
        category: "Fantasia",
        icon: "🏰",
        color: "#7045a8",
        description: "Um reino distante guarda segredos surpreendentes."
    },

    {
        title: "Pequenos Heróis",
        year: 2022,
        category: "Animação",
        icon: "🦸",
        color: "#e07837",
        description: "Amigos descobrem que juntos podem ir mais longe."
    },

    {
        title: "Além do Oceano",
        year: 2025,
        category: "Aventura",
        icon: "🐬",
        color: "#20a9c2",
        description: "Uma aventura emocionante nas profundezas do mar."
    },

    {
        title: "O Guardião da Lua",
        year: 2021,
        category: "Fantasia",
        icon: "🌙",
        color: "#344c9d",
        description: "Uma missão especial em um mundo mágico."
    },

    {
        title: "Corrida Cósmica",
        year: 2024,
        category: "Ação",
        icon: "🚀",
        color: "#d34c79",
        description: "Uma equipe encara uma corrida pelo espaço."
    },

    {
        title: "Amigos da Floresta",
        year: 2023,
        category: "Animação",
        icon: "🦊",
        color: "#5b9c55",
        description: "Uma turma muito unida protege seu lar."
    },

    {
        title: "O Mistério do Castelo",
        year: 2022,
        category: "Aventura",
        icon: "🔮",
        color: "#5968c5",
        description: "Pistas misteriosas levam a uma descoberta incrível."
    }

];

const grid = document.querySelector("#movieGrid");

const searchInput = document.querySelector("#searchInput");

const categoryFilter = document.querySelector("#categoryFilter");

const resultCount = document.querySelector("#resultCount");

const emptyState = document.querySelector("#emptyState");


function renderMovies() {

    const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filteredMovies = movies.filter(movie => {

        const matchesName = movie.title
            .toLowerCase()
            .includes(searchTerm);

        const matchesCategory =
            selectedCategory === "todos" ||
            movie.category === selectedCategory;

        return matchesName && matchesCategory;

    });

    grid.innerHTML = filteredMovies.map(movie => `

        <article class="movie-card">

            <div
                class="poster"
                role="img"
                aria-label="Arte ilustrativa de ${movie.title}"
                style="background: linear-gradient(135deg, ${movie.color}, #07183d);"
            >
                ${movie.icon}
            </div>

            <div class="movie-info">

                <h3>${movie.title}</h3>

                <div class="movie-meta">
                    ${movie.year} · Filme
                </div>

                <p>${movie.description}</p>

                <span class="category-tag">
                    ${movie.category}
                </span>

            </div>

        </article>

    `).join("");

    resultCount.textContent =
        `${filteredMovies.length} filmes`;

    emptyState.hidden =
        filteredMovies.length !== 0;

}


// EVENTOS

searchInput.addEventListener("input", renderMovies);

categoryFilter.addEventListener("change", renderMovies);


// INICIAR CATÁLOGO

renderMovies();
```