import axios from "axios";

// Prefer environment variable while keeping fallback to existing key
const API_KEY = process.env.REACT_APP_TMDB_API_KEY || "2e074fd4a31b5677fe55bd1c57e46481";
const BASE_URL = "https://api.themoviedb.org/3";

// Safe wrapper that returns [] on failure
const safeGetResults = async (url) => {
  try {
    const response = await axios.get(url);
    if (response && response.data && Array.isArray(response.data.results)) {
      return response.data.results;
    }
    return [];
  } catch (err) {
    // Log detailed error for debugging but do not throw to avoid uncaught exceptions
    console.error("TMDB request failed for", url, err && err.message ? err.message : err);
    return [];
  }
};

// Get popular movies
export const getPopularMovies = async () => {
  const url = `${BASE_URL}/movie/popular?api_key=${API_KEY}`;
  return safeGetResults(url);
};

export const searchMovies = async (query) => {
  const encoded = encodeURIComponent(query || "");
  const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encoded}`;
  return safeGetResults(url);
};

export const getSimilarMovies = async (movieId) => {
  // Ensure we have an id to avoid building an invalid URL
  if (!movieId) return [];
  const url = `${BASE_URL}/movie/${movieId}/similar?api_key=${API_KEY}`;
  return safeGetResults(url);
};
