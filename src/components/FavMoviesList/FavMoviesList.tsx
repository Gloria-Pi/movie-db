import { useContext } from "react";
import { FavContext } from "../../contexts/FavContext";
import Card from "../Card/Card";
import "./FavMoviesList.css";
import type { MovieType } from "../../constants/constants";

export default function FavMoviesList() {
  const favContext = useContext(FavContext);

  if (!favContext) {
    throw new Error("There's an error with the fav list!");
  }

  const { favoriteMovies, toggleFavorite } = favContext;

  return (
    <section className="FavMoviesList">
      <div className="FavMoviesList_wrapper">
        <h2 className="FavMoviesList_title">Favourite Movies List</h2>
        {favoriteMovies.length === 0 && (
          <p className="FavMoviesList_msg">
            You haven't added any movies to your favourite list, yet.
            <br />
            Hint: click the star near the movie poster to add it to your
            favourites!
          </p>
        )}
        <div className="FavMoviesList_list">
          {favoriteMovies.length > 0 &&
            favoriteMovies.map((movie: MovieType) => {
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
      </div>
    </section>
  );
}
