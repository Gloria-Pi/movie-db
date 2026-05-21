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
  const [fetchedMovies, setFetchedMovies] = useState<MovieType[]>([]);

  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  useEffect(() => {
    console.log("Fetch running!");

    const fetchMovies = async () => {
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?s=${searchParam}&apikey=${API_KEY}`,
        );

        if (!res.ok) {
          throw new Error(`Res not okay: ${res.status}`);
        }

        const json = await res.json();
        setFetchedMovies(json.Search ?? []);
      } catch (e: unknown) {
        if (typeof e === "string") {
          console.log(e.toUpperCase());
        } else if (e instanceof Error) {
          console.log(e.message);
        }
      }
    };

    fetchMovies();
  }, [searchParam]);

  return (
    <MoviesContext.Provider value={fetchedMovies}>
      {children}
    </MoviesContext.Provider>
  );
}
