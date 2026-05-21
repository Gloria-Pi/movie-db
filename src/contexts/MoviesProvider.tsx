import { useEffect, useState } from "react";
import {
  MoviesContext,
  type MoviesProviderProps,
  type MovieType,
} from "./MoviesContext";

export default function MoviesProvider({
  searchParam,
  children,
}: MoviesProviderProps) {
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  const [fetchedMovies, setFetchedMovies] = useState<MovieType[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log("Fetch running!");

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

  return (
    <MoviesContext.Provider value={{ movies: fetchedMovies, error, loading }}>
      {children}
    </MoviesContext.Provider>
  );
}
