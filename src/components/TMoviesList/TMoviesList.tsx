import { MoviesContext, type MovieType } from "../../contexts/MoviesContext";
import { SearchContext } from "../../contexts/SearchContext";
import Card from "../Card/Card";
import "./TMoviesList.css";
import { useContext } from "react";

export default function TMoviesList() {
  const movieList = useContext(MoviesContext);
  const searchContext = useContext(SearchContext);
  if (!searchContext) {
    throw new Error("There's an error with the param!");
  }

  const titleWord = searchContext.searchParam !== "" ? "Resulting" : "Trending";

  return (
    <section className="TMoviesList">
      <h2 className="TMoviesList_title">{titleWord} Movies List</h2>
      {movieList.length === 0 && (
        <p className="TMoviesList_msg">
          No movies called "{searchContext.searchParam}", sorry!
          <br />
          Hint: keep writing...
        </p>
      )}
      <div className="TMoviesList_wrapper">
        <div className="TMoviesList_list">
          {movieList.length > 0 &&
            movieList.map((movie: MovieType) => {
              return (
                <Card
                  key={movie.imdbID}
                  img={movie.Poster}
                  title={movie.Title}
                  date={movie.Year}
                />
              );
            })}
        </div>
      </div>
    </section>
  );
}
