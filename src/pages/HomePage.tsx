import Header from "../components/Header/Header";
import SearchMoviesList from "../components/SearchMoviesList/SearchMoviesList";

export default function HomePage() {
  return (
    <>
      <Header
        title={"Movie Explorer"}
        description={"Il miglior sito di consultazione per film e serie TV"}
      />
      <SearchMoviesList className="layout-padding" />
    </>
  );
}
