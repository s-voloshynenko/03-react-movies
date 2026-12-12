import axios from 'axios';
import type { Movie } from '../types/movie';

interface FetchMoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const BASE_URL = 'https://api.themoviedb.org/3';

export async function fetchMovies(query: string): Promise<Movie[]> {
  const { data } = await axios.get<FetchMoviesResponse>(
    `${BASE_URL}/search/movie`,
    {
      params: { query },
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
    }
  );
  return data.results;
}

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export function getImageUrl(
  path: string | null,
  size: 'w500' | 'original'
): string {
  if (path) return `${IMAGE_BASE_URL}/${size}${path}`;
  return size === 'w500' ? '/no-poster.svg' : '/no-backdrop.svg';
}
