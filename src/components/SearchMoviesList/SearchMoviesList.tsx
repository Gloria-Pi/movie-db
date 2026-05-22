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
  const moviesContext = useContext(MoviesContext);
  const favContext = useContext(FavContext);

  if (!searchContext) {
    throw new Error("There's an error with the param!");
  }

  if (!moviesContext) {
    throw new Error("There's an error with the fetched movie list!");
  }

  if (!favContext) {
    throw new Error("There's an error with the fav list!");
  }

  const titleWord = searchContext.searchParam !== "" ? "Resulting" : "Trending";

  const { movies, loading, error } = moviesContext;
  const { toggleFavorite } = favContext;

  return (
    <section className={`SearchMoviesList ${className}`}>
      <div className="container">
        <h2 className="SearchMoviesList_title">{titleWord} Movies List</h2>

        {movies.length === 0 && (
          <p className="SearchMoviesList_msg">
            No movies called "{searchContext.searchParam}", sorry!
            <br />
            Hint: keep writing...
          </p>
        )}

        <div className="SearchMoviesList_wrapper">
          {loading && <p>Loading.......</p>}

          {!loading && error && <p>Error: {error}</p>}

          {!loading && !error && movies && (
            <div className="SearchMoviesList_list">
              {movies.length > 0 &&
                movies.map((movie: MovieType) => {
                  return (
                    <Card
                      key={movie.imdbID}
                      img={movie.Poster}
                      title={movie.Title}
                      date={movie.Year}
                      id={movie.imdbID}
                      handleClick={() => toggleFavorite(movie.imdbID)}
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
