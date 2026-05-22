import { useEffect, useState, type ReactNode } from "react";
import { MoviesContext } from "./MoviesContext";
import type { MovieDetailsType, MovieType } from "../constants/constants";

type MoviesProviderProps = {
  searchParam: string;
  children: ReactNode;
};

export default function MoviesProvider({
  searchParam,
  children,
}: MoviesProviderProps) {
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  const [fetchedMovies, setFetchedMovies] = useState<MovieType[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [fetchedDetails, setFetchedDetails] = useState<MovieDetailsType | null>(
    null,
  );
  const [detailsError, setDetailsError] = useState<string | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://www.omdbapi.com/?s=${searchParam}&apikey=${API_KEY}`,
        );

        if (!res.ok) {
          throw new Error(`HTTP error: ${res.status}`);
        }

        const json = await res.json();

        if (json.Response === "False") {
          throw new Error(json.Error || "No movies found");
        }

        setFetchedMovies(json.Search ?? []);
      } catch (e: unknown) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError("Unknown error!");
        }
        setFetchedMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [searchParam, API_KEY]);

  async function fetchMovieById(id: string): Promise<MovieDetailsType> {
    setDetailsLoading(true);
    setDetailsError(null);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`,
      );

      if (!res.ok) {
        throw new Error(`HTTP error: ${res.status}`);
      }

      const json = await res.json();

      if (json.Response === "False") {
        throw new Error(json.Error || "No movie details found");
      }

      setFetchedDetails(json);
      return json;
    } catch (err: unknown) {
      if (err instanceof Error) {
        setDetailsError(err.message);
      } else {
        setDetailsError("Unknown error during details fetch!");
      }

      setFetchedDetails(null);
      throw err;
    } finally {
      setDetailsLoading(false);
    }
  }

  return (
    <MoviesContext.Provider
      value={{
        movies: fetchedMovies,
        error,
        loading,
        fetchMovieById,
        movieDetails: fetchedDetails,
        detailsError,
        detailsLoading,
      }}
    >
      {children}
    </MoviesContext.Provider>
  );
}
