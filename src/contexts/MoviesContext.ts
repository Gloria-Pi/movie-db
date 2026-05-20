import { createContext, type ReactNode } from "react";

export type MoviesProviderProps = {
  searchParam: string;
  children: ReactNode;
};

export const MoviesContext = createContext<MovieType[]>([]);

export type MovieType = {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
};
