import { createContext } from "react";
import type { MovieType } from "../constants/constants";

export type FavContextType = {
  favoriteMovies: MovieType[];
  favIdList: string[];
  toggleFavorite: (id: string) => void;
};

export const FavContext = createContext<FavContextType | null>(null);
