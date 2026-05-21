import { useContext, useMemo, useState } from "react";
import { FavContext } from "./FavContext";
import { MoviesContext } from "./MoviesContext";

type FavContextProviderProps = {
  children: React.ReactNode;
};

export const FavContextProvider = ({ children }: FavContextProviderProps) => {
  const [favIdList, setFavIdList] = useState<string[]>([]);
  const moviesContext = useContext(MoviesContext);

  const favMoviesList = useMemo(() => {
    if (!moviesContext) return [];

    return moviesContext.movies.filter((movie) =>
      favIdList.includes(movie.imdbID),
    );
  }, [favIdList, moviesContext]);

  return (
    <FavContext.Provider value={{ favMoviesList, favIdList, setFavIdList }}>
      {children}
    </FavContext.Provider>
  );
};
