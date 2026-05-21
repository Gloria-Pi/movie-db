import HeaderWithButton from "../components/HeaderWithButton/HeaderWithButton";
import SearchMoviesList from "../components/SearchMoviesList/SearchMoviesList";

export default function MoviesPage() {
  return (
    <>
      <HeaderWithButton
        title={"Movie Explorer"}
        description={"Il miglior sito di consultazione per film e serie TV"}
      />
      <SearchMoviesList className="layout-padding" />
    </>
  );
}
