import type { MovieType } from "../../constants/constants";
import { FavContext } from "../../contexts/FavContext";
import { MoviesContext } from "../../contexts/MoviesContext";
import { SearchContext } from "../../contexts/SearchContext";
import Card from "../Card/Card";
import "./SearchMoviesList.css";
import { useContext } from "react";

interface SearchMoviesListProps {
  className: string;
}

export default function SearchMoviesList({ className }: SearchMoviesListProps) {
  const searchContext = useContext(SearchContext);
  const movieListContext = useContext(MoviesContext);
  const favContext = useContext(FavContext);

  if (!searchContext) {
    throw new Error("There's an error with the param!");
  }

  if (!movieListContext) {
    throw new Error("There's an error with the fetched movie list!");
  }

  if (!favContext) {
    throw new Error("There's an error with the fav list!");
  }

  const titleWord = searchContext.searchParam !== "" ? "Resulting" : "Trending";

  const movieList = movieListContext.movies;

  const handleStarClick = (id: string) => {
    if (favContext.favIdList.includes(id)) {
      favContext.setFavIdList((prev) => prev.filter((prevId) => prevId !== id));
    } else {
      favContext.setFavIdList((prev) => [...prev, id]);
    }
  };

  return (
    <section className={`SearchMoviesList ${className}`}>
      <div className="container">
        <h2 className="SearchMoviesList_title">{titleWord} Movies List</h2>

        {movieList.length === 0 && (
          <p className="SearchMoviesList_msg">
            No movies called "{searchContext.searchParam}", sorry!
            <br />
            Hint: keep writing...
          </p>
        )}

        <div className="SearchMoviesList_wrapper">
          {movieListContext.loading && <p>Loading.......</p>}

          {!movieListContext.loading && movieListContext.error && (
            <p>Error: {movieListContext.error}</p>
          )}

          {!movieListContext.loading &&
            !movieListContext.error &&
            movieList && (
              <div className="SearchMoviesList_list">
                {movieList.length > 0 &&
                  movieList.map((movie: MovieType) => {
                    return (
                      <Card
                        key={movie.imdbID}
                        img={movie.Poster}
                        title={movie.Title}
                        date={movie.Year}
                        id={movie.imdbID}
                        handleClick={() => handleStarClick(movie.imdbID)}
                      />
                    );
                  })}
              </div>
            )}
        </div>
      </div>
    </section>
  );
}
