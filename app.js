const API_KEY = "2e742c91"; 

const searchBtn = document.getElementById("searchBtn");
const queryInput = document.getElementById("query");
const moviesContainer = document.getElementById("movies");

searchBtn.addEventListener("click", () => {
  const query = queryInput.value.trim();
  if (query) {
    searchMovies(query);
  }
});

function searchMovies(query) {
  const url = `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`;
  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.Response === "True") {
        displayMovies(data.Search);
      } else {
        moviesContainer.innerHTML = `<p>No results found for "${query}"</p>`;
      }
    })
    .catch(error => {
      console.error("Fetch error:", error);
      moviesContainer.innerHTML = "<p>Error fetching movie data.</p>";
    });
}

function displayMovies(movies) {
  moviesContainer.innerHTML = "";

  movies.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("movie-card");
    card.addEventListener("click", () => showMovieDetails(movie.imdbID));

    card.innerHTML = `
      <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}" alt="${movie.Title}">
      <div class="movie-info">
        <div class="movie-title">${movie.Title}</div>
        <div class="movie-year">Year: ${movie.Year}</div>
      </div>
    `;

    moviesContainer.appendChild(card);
  });
}

function showMovieDetails(imdbID) {
  const url = `https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`;
  fetch(url)
    .then(response => response.json())
    .then(movie => {
      alert(`Title: ${movie.Title}\nYear: ${movie.Year}\nGenre: ${movie.Genre}\nPlot: ${movie.Plot}`);
    })
    .catch(error => {
      console.error("Error fetching details:", error);
      alert("Failed to load movie details.");
    });
}
