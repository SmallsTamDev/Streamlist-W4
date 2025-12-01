import axios from 'axios';
import { getPopularMovies, searchMovies, getSimilarMovies } from './tmdb';

jest.mock('axios');

describe('tmdb service', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test('getPopularMovies returns results array on success', async () => {
    axios.get.mockResolvedValue({ data: { results: [{ id: 1, title: 'Movie 1' }] } });
    const results = await getPopularMovies();
    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBe(1);
    expect(results[0].title).toBe('Movie 1');
  });

  test('searchMovies returns empty array on failure', async () => {
    axios.get.mockRejectedValue(new Error('Network error'));
    const results = await searchMovies('test query');
    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBe(0);
  });

  test('getSimilarMovies returns [] when called with null/undefined id', async () => {
    const results = await getSimilarMovies(null);
    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBe(0);
  });
});
