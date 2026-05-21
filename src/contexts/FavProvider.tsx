import { useContext, useMemo, useState } from "react";
import { FavContext } from "./FavContext";
import { MoviesContext } from "./MoviesContext";

type FavContextProviderProps = {
  children: React.ReactNode;
};

export const FavContextProvider = ({ children }: FavContextProviderProps) => {
  const fetchedMovies = useContext(MoviesContext);
  const [favIdList, setFavIdList] = useState<string[]>([]);

  const favMoviesList = useMemo(() => {
    return fetchedMovies.filter((movie) => favIdList.includes(movie.imdbID));
  }, [favIdList, fetchedMovies]);

  return (
    <FavContext.Provider value={{ favMoviesList, favIdList, setFavIdList }}>
      {children}
    </FavContext.Provider>
  );
};
