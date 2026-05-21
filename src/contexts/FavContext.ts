import { createContext } from "react";
import type { MovieType } from "./MoviesContext";

export type FavContextType = {
  favMoviesList: MovieType[];
  favIdList: string[];
  setFavIdList: React.Dispatch<React.SetStateAction<string[]>>;
};

export const FavContext = createContext<FavContextType | null>(null);
