import { useContext } from "react";
import { MoviesContext } from "../contexts/MoviesContext";

export function useMoviesContext() {
  const context = useContext(MoviesContext);

  if (!context) {
    throw new Error("MoviesContext must be used within MoviesProvider");
  }

  return context;
}
