import { useParams } from "react-router";
import { useEffect } from "react";
import { useMoviesContext } from "../../hooks/useMoviesContext";
import "./DetailsPage.css";

export default function DetailsPage() {
  const { id } = useParams();

  // used Custom Hook to deal with null check
  const { fetchMovieById, movieDetails, detailsError, detailsLoading } =
    useMoviesContext();

  useEffect(() => {
    if (!id) return;
    fetchMovieById(id);
  }, [id]);

  return (
    <div className="DetailsPage">
      {detailsLoading && <p>Loading.......</p>}

      {!detailsLoading && detailsError && <p>Error: {detailsError}</p>}

      {!detailsLoading && !detailsError && movieDetails && (
        <div className="container">
          {/* Poster */}
          <div className="posterWrapper">
            <img
              className="poster"
              src={movieDetails.Poster}
              alt={movieDetails.Title}
            />
          </div>

          {/* Main Info */}
          <div className="content">
            {/* Title */}
            <div className="header">
              <h1 className="title">{movieDetails.Title}</h1>
              <p className="subtitle">
                {movieDetails.Year} • {movieDetails.Rated} •{" "}
                {movieDetails.Runtime}
              </p>
            </div>

            {/* Genre */}
            <div className="genres">
              {movieDetails.Genre.split(", ").map((g) => (
                <span key={g} className="genre">
                  {g}
                </span>
              ))}
            </div>

            {/* Plot */}
            <p className="plot">{movieDetails.Plot}</p>

            {/* Meta */}
            <div className="metaGrid">
              <p>
                <span>Director:</span> {movieDetails.Director}
              </p>
              <p>
                <span>Writer:</span> {movieDetails.Writer}
              </p>
              <p>
                <span>Actors:</span> {movieDetails.Actors}
              </p>
              <p>
                <span>Language:</span> {movieDetails.Language}
              </p>
              <p>
                <span>Country:</span> {movieDetails.Country}
              </p>
              <p>
                <span>Awards:</span> {movieDetails.Awards}
              </p>
            </div>

            {/* Stats */}
            <div className="stats">
              <div className="statCard">
                <p className="label">IMDb Rating</p>
                <p className="value">{movieDetails.imdbRating}</p>
              </div>

              <div className="statCard">
                <p className="label">Votes</p>
                <p className="value">{movieDetails.imdbVotes}</p>
              </div>

              <div className="statCard">
                <p className="label">Box Office</p>
                <p className="value">{movieDetails.BoxOffice}</p>
              </div>
            </div>

            {/* Ratings */}
            <div className="ratings">
              <h2 className="ratingsTitle">Ratings</h2>

              <div className="ratingsList">
                {movieDetails.Ratings.map((r) => (
                  <div key={r.Source} className="ratingItem">
                    <span>{r.Source}</span>
                    <span>{r.Value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
