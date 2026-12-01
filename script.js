const movies = [
    {
        title: "Frozen",
        category: "Animação",
        year: 2013,
        image: "https://image.tmdb.org/t/p/w500/ym1dxyOk4jFcSl4Q2ozLm0JFVba.jpg"
    },
    {
        title: "Moana",
        category: "Aventura",
        year: 2016,
        image: "https://image.tmdb.org/t/p/w500/4JeejGugONWpJkbnvL12hR7B9Z9.jpg"
    },
    {
        title: "Toy Story 4",
        category: "Animação",
        year: 2019,
        image: "https://image.tmdb.org/t/p/w500/w9kR8qbmQ01HwnvK4alvnQ2ca0L.jpg"
    },
    {
        title: "Divertida Mente",
        category: "Animação",
        year: 2015,
        image: "https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg"
    },
    {
        title: "Vingadores: Ultimato",
        category: "Ação",
        year: 2019,
        image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
    },
    {
        title: "O Rei Leão",
        category: "Aventura",
        year: 2019,
        image: "https://image.tmdb.org/t/p/w500/dzBtMocZe5bjw6r4Nhz0j5D6s7M.jpg"
    },
    {
        title: "Procurando Nemo",
        category: "Animação",
        year: 2003,
        image: "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg"
    },
    {
        title: "Zootopia",
        category: "Aventura",
        year: 2016,
        image: "https://image.tmdb.org/t/p/w500/hlK0e0wAQ3VLuJcsfIYPvb4JVud.jpg"
    },
    {
        title: "Coco",
        category: "Fantasia",
        year: 2017,
        image: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg"
    },
    {
        title: "Star Wars",
        category: "Ação",
        year: 2015,
        image: "https://image.tmdb.org/t/p/w500/wqnLdwFVUkz3iaj6vETiebrozm.jpg"
    }
];

const movieGrid = document.getElementById("movieGrid");
const search = document.getElementById("search");
const category = document.getElementById("category");
const empty = document.getElementById("empty");

function showMovies() {

    const term = search.value.toLowerCase();
    const selectedCategory = category.value;

    const filtered = movies.filter(movie => {

        const nameMatches = movie.title.toLowerCase().includes(term);

        const categoryMatches =
            selectedCategory === "todas" ||
            movie.category === selectedCategory;

        return nameMatches && categoryMatches;
    });

    movieGrid.innerHTML = "";

    filtered.forEach(movie => {

        const card = document.createElement("article");
        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.image}" alt="Pôster de ${movie.title}"
                 onerror="this.style.display='none'">

            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p>${movie.year} · ${movie.category}</p>
            </div>
        `;

        movieGrid.appendChild(card);
    });

    empty.hidden = filtered.length > 0;
}

search.addEventListener("input", showMovies);
category.addEventListener("change", showMovies);

showMovies();