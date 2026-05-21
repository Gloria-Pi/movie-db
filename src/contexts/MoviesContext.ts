import { createContext, type ReactNode } from "react";

export type MoviesProviderProps = {
  searchParam: string;
  children: ReactNode;
};

type MoviesContextType = {
  movies: MovieType[];
  loading: boolean;
  error: string | null;
};

export const MoviesContext = createContext<MoviesContextType | null>(null);

export type MovieType = {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
};
