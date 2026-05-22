import { createContext } from "react";
import type { MovieDetailsType, MovieType } from "../constants/constants";

type MoviesContextType = {
  movies: MovieType[];
  loading: boolean;
  error: string | null;
  fetchMovieById: (id: string) => Promise<MovieDetailsType>;
  movieDetails: MovieDetailsType | null;
  detailsLoading: boolean;
  detailsError: string | null;
};

export const MoviesContext = createContext<MoviesContextType | null>(null);
