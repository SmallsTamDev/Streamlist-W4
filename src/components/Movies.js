// src/components/Movies.js
import React, { useEffect, useState } from "react";
import { getPopularMovies, searchMovies, getSimilarMovies } from "../services/tmdb";
import "./Movies.css";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [similar, setSimilar] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [cartItems, setCartItems] = useState([]); // track cart

  // Load popular movies + restore saved state
  useEffect(() => {
    getPopularMovies()
      .then(data => setMovies(data))
      .catch(err => console.error("Error fetching movies:", err));

    try {
      const savedSearch = localStorage.getItem("lastSearch");
      if (savedSearch) {
        setQuery(savedSearch);
        searchMovies(savedSearch).then(setResults).catch(err => console.error(err));
      }
    } catch (err) {
      console.error('Failed to load lastSearch from localStorage', err);
    }

    try {
      const savedMovie = localStorage.getItem("selectedMovie");
      if (savedMovie) {
        const movieObj = JSON.parse(savedMovie);
        setSelectedMovie(movieObj);
        getSimilarMovies(movieObj.id).then(setSimilar).catch(err => console.error(err));
      }
    } catch (err) {
      console.error('Failed to load selectedMovie from localStorage', err);
    }

    // Load cart from localStorage
    try {
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (err) {
      console.error('Failed to load cart from localStorage', err);
    }
  }, []);

  // --- Cart handling ---
  const addToCart = (movie) => {
    setCartItems(prevCart => {
      const existing = prevCart.find(item => item.id === movie.id);
      let newCart;
      if (existing) {
        newCart = prevCart.map(item =>
          item.id === movie.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        newCart = [
          ...prevCart,
          {
            id: movie.id,
            title: movie.title,
            poster_path: movie.poster_path,
            price: 9.99,
            quantity: 1
          }
        ];
      }
      try {
        localStorage.setItem("cart", JSON.stringify(newCart));
      } catch (err) {
        console.error('Failed to save cart to localStorage', err);
      }
      return newCart;
    });
  };

  const isInCart = (id) => cartItems.some(item => item.id === id);

  // --- Search handling ---
  const handleSearch = async () => {
    try {
      localStorage.setItem("lastSearch", query);
      const foundMovies = await searchMovies(query);
      setResults(foundMovies);
      setSimilar([]);
      setSelectedMovie(null);
    } catch (err) {
      console.error('Search failed', err);
      setResults([]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // --- Similar movies handling ---
  const handleMovieClick = async (movie) => {
    try {
      localStorage.setItem("selectedMovie", JSON.stringify(movie));
      setSelectedMovie(movie);
      const similarMovies = await getSimilarMovies(movie.id);
      setSimilar(similarMovies);
    } catch (err) {
      console.error('Failed to load similar movies', err);
      setSimilar([]);
    }
  };

  // --- Clear state ---
  const handleClear = () => {
    setQuery("");
    setResults([]);
    setSimilar([]);
    setSelectedMovie(null);

    localStorage.removeItem("lastSearch");
    localStorage.removeItem("selectedMovie");
  };

  return (
    <div className="movies-page">
      <h2>Movies</h2>

      {/* Search bar */}
      <div className="search-bar">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Enter movie name"
        />
        <button onClick={handleSearch}className="search-btn">❔</button>
        <button onClick={handleClear} className="clear-btn">✖</button>
      </div>

      {/* Popular Movies */}
      {results.length === 0 ? (
        <>
          <h3>Popular Movies</h3>
          <div className="movie-grid">
            {movies.slice(0, 10).map(movie => (
              <div className="movie-card" key={movie.id}>
                <img
                  src={movie.poster_path ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` : "/no-image.jpg"}
                  onError={(e) => { e.target.onerror = null; e.target.src = "/no-image.jpg"; }}
                  alt={movie.title}
                  className="movie-poster"
                />
                <p className="movie-title">{movie.title}</p>
                <button
                  onClick={() => addToCart(movie)}
                  className="add-cart-btn"
                  disabled={isInCart(movie.id)}
                  aria-label={`Add ${movie.title} to cart`}
                >
                  {isInCart(movie.id) ? "✔ In Cart" : "🛒 Add to Cart"}
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Search Results */}
          <h3>Search Results</h3>
          <div className="movie-grid">
            {results.slice(0, 10).map(movie => (
              <div
                className="movie-card"
                key={movie.id}
                onClick={() => handleMovieClick(movie)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={movie.poster_path ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` : "/no-image.jpg"}
                  onError={(e) => { e.target.onerror = null; e.target.src = "/no-image.jpg"; }}
                  alt={movie.title}
                  className="movie-poster"
                />
                <p className="movie-title">{movie.title}</p>
                <button
                  onClick={(e) => { e.stopPropagation(); addToCart(movie); }}
                  className="add-cart-btn"
                  disabled={isInCart(movie.id)}
                  aria-label={`Add ${movie.title} to cart`}
                >
                  {isInCart(movie.id) ? "✔ In Cart" : "🛒 Add to Cart"}
                </button>
              </div>
            ))}
          </div>

          {/* Similar Movies */}
          {selectedMovie && similar.length > 0 && (
            <>
              <h3>Similar to {selectedMovie.title}</h3>
              <div className="movie-grid">
                {similar.slice(0, 10).map(movie => (
                  <div className="movie-card" key={movie.id}>
                    <img
                      src={movie.poster_path ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` : "/no-image.jpg"}
                        onError={(e) => { e.target.onerror = null; e.target.src = "/no-image.jpg"; }}
                      alt={movie.title}
                      className="movie-poster"
                    />
                    <p className="movie-title">{movie.title}</p>
                    <button
                      onClick={() => addToCart(movie)}
                      className="add-cart-btn"
                      disabled={isInCart(movie.id)}
                        aria-label={`Add ${movie.title} to cart`}
                    >
                      {isInCart(movie.id) ? "✔ In Cart" : "🛒 Add to Cart"}
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default Movies;