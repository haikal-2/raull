"use client";

import { useEffect, useState } from "react";
import { tmdbApi, TMDB_API_KEY, type TmdbMovie, type TmdbMovieListResponse } from "@/lib/tmdb";

interface UseMoviesResult {
  movies: TmdbMovie[];
  isLoading: boolean;
  error: string | null;
}

/**
 * Fetches a list of movies/TV shows from TMDB for the given endpoint path
 * (e.g. `tmdbRequests.fetchTrending`). Returns an empty `movies` array and a
 * descriptive `error` when `NEXT_PUBLIC_TMDB_API_KEY` is missing or the
 * request fails, so callers can gracefully fall back to placeholder content.
 */
const MISSING_API_KEY_ERROR = "Missing NEXT_PUBLIC_TMDB_API_KEY environment variable.";

export function useMovies(requestUrl: string): UseMoviesResult {
  const [movies, setMovies] = useState<TmdbMovie[]>([]);
  const [isLoading, setIsLoading] = useState(() => Boolean(TMDB_API_KEY));
  const [error, setError] = useState<string | null>(() =>
    TMDB_API_KEY ? null : MISSING_API_KEY_ERROR,
  );

  useEffect(() => {
    // No key configured: nothing to fetch. The initial state above already
    // reflects this, so there's nothing further to synchronize here.
    if (!TMDB_API_KEY) {
      return;
    }

    const controller = new AbortController();

    async function loadMovies() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await tmdbApi.get<TmdbMovieListResponse>(requestUrl, {
          signal: controller.signal,
        });
        setMovies(response.data.results ?? []);
      } catch (err) {
        if (!controller.signal.aborted) {
          setMovies([]);
          setError(err instanceof Error ? err.message : "Failed to fetch movies from TMDB.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadMovies();

    return () => controller.abort();
  }, [requestUrl]);

  return { movies, isLoading, error };
}
