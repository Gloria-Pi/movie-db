import { MoviesContext, type MovieType } from "../../contexts/moviesContext";
import Card from "../Card/Card";
import "./TMoviesList.css";
import { useContext } from "react";

export default function TMoviesList() {
  const movieList = useContext(MoviesContext);

  return (
    <section className="TMoviesList">
      <h2 className="TMoviesList_title">Trending Movies List</h2>
      <div className="TMoviesList_wrapper">
        <div className="TMoviesList_list">
          {movieList.map((movie: MovieType) => {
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
