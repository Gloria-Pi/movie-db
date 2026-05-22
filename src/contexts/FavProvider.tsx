import { useEffect, useState } from "react";
import { FavContext } from "./FavContext";
import type { MovieType } from "../constants/constants";

type FavContextProviderProps = {
  children: React.ReactNode;
};

const getStoredFavIds = () => {
  const stored = localStorage.getItem("favIdList");
  return stored ? JSON.parse(stored) : [];
};

export const FavContextProvider = ({ children }: FavContextProviderProps) => {
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  const [favIdList, setFavIdList] = useState<string[]>(getStoredFavIds);
  const [favoriteMovies, setFavoriteMovies] = useState<MovieType[]>([]);

  useEffect(() => {
    localStorage.setItem("favIdList", JSON.stringify(favIdList));
  }, [favIdList]);

  const toggleFavorite = (id: string) => {
    setFavIdList((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
    );
  };

  // fetch favorite movies
  useEffect(() => {
    const fetchFavoriteMovies = async () => {
      try {
        const movies = await Promise.all(
          favIdList.map(async (id) => {
            const res = await fetch(
              `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`,
            );

            return res.json();
          }),
        );

        setFavoriteMovies(movies);
      } catch (error) {
        console.error(error);
        setFavoriteMovies([]);
      }
    };

    fetchFavoriteMovies();
  }, [favIdList, API_KEY]);

  return (
    <FavContext.Provider value={{ favoriteMovies, favIdList, toggleFavorite }}>
      {children}
    </FavContext.Provider>
  );
};
