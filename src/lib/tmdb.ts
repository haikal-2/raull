import axios from "axios";

/**
 * TMDB (The Movie Database) API client.
 *
 * Requires a free API key from https://www.themoviedb.org/settings/api,
 * exposed to the browser as `NEXT_PUBLIC_TMDB_API_KEY` (see `.env.local.example`).
 * Without a key, callers should fall back to placeholder content — see the
 * `useMovies` hook and the components that consume it.
 */

export const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY ?? "";
export const TMDB_BASE_URL = "https://api.themoviedb.org/3";
export const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
    language: "en-US",
  },
});

export interface TmdbMovie {
  id: number;
  title?: string;
  name?: string;
  original_name?: string;
  overview: string;
  backdrop_path: string | null;
  poster_path: string | null;
  vote_average?: number;
  media_type?: string;
}

export interface TmdbMovieListResponse {
  page: number;
  results: TmdbMovie[];
  total_pages: number;
  total_results: number;
}

/** Netflix's TMDB "watch provider"/network id, used to approximate "Netflix Originals". */
const NETFLIX_NETWORK_ID = 213;

/**
 * Endpoint paths for each movie category. Pass one of these to `useMovies`
 * (or `fetchMovies` directly) to load that category's results.
 */
export const tmdbRequests = {
  fetchNetflixOriginals: `/discover/tv?with_networks=${NETFLIX_NETWORK_ID}`,
  fetchTrending: "/trending/all/week",
  fetchTopRated: "/movie/top_rated",
} as const;

export type TmdbRequestKey = keyof typeof tmdbRequests;

async function fetchMovieList(requestUrl: string): Promise<TmdbMovie[]> {
  const { data } = await tmdbApi.get<TmdbMovieListResponse>(requestUrl);
  return data.results ?? [];
}

/** Fetch TV shows/movies produced or distributed by Netflix. */
export function fetchNetflixOriginals(): Promise<TmdbMovie[]> {
  return fetchMovieList(tmdbRequests.fetchNetflixOriginals);
}

/** Fetch what's trending across movies & TV this week. */
export function fetchTrending(): Promise<TmdbMovie[]> {
  return fetchMovieList(tmdbRequests.fetchTrending);
}

/** Fetch the all-time top rated movies. */
export function fetchTopRated(): Promise<TmdbMovie[]> {
  return fetchMovieList(tmdbRequests.fetchTopRated);
}

export type TmdbImageSize = "w342" | "w500" | "w780" | "w1280" | "original";

export function getTmdbImageUrl(
  path: string | null | undefined,
  size: TmdbImageSize = "w500",
): string | null {
  return path ? `${TMDB_IMAGE_BASE_URL}/${size}${path}` : null;
}

export function getMovieDisplayTitle(movie: TmdbMovie): string {
  return movie.title ?? movie.name ?? movie.original_name ?? "Untitled";
}
