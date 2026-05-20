import { useEffect, useState } from "react";
import Card from "../Card/Card";
import "./TMoviesList.css";

export default function TMoviesList() {
  type MovieType = {
    Title: string;
    Year: string;
    imdbID: string;
    Type: string;
    Poster: string;
  };

  const [fetchedMovies, setFetchedMovies] = useState<MovieType[]>([]);

  const KEY = "7adcc06c";

  useEffect(() => {
    console.log("Fetch running!");

    const fetchMovies = async () => {
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?s=Batman&apikey=${KEY}`,
        );

        if (!res.ok) {
          throw new Error(`Res not okay: ${res.status}`);
        }

        const json = await res.json();
        setFetchedMovies(json.Search);
      } catch (e: unknown) {
        if (typeof e === "string") {
          console.log(e.toUpperCase());
        } else if (e instanceof Error) {
          console.log(e.message);
        }
      }
    };

    fetchMovies();
  }, []);

  return (
    <section className="TMoviesList">
      <h2 className="TMoviesList_title">Trending Movies List</h2>
      <div className="TMoviesList_wrapper">
        <div className="TMoviesList_list">
          {fetchedMovies.map((movie: MovieType) => {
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
      <h2 className="RMoviesList_title">Top Rated Movies List</h2>
      <div className="RMoviesList_wrapper">
        <div className="RMoviesList_list">
          {fetchedMovies.map((movie: MovieType) => {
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
