// La home deve mostrare:

// Navbar responsive
// Lista “Trending Movies”
// Lista “Top Rated”
// Searchbar

import "./App.css";
import Header from "./components/Header/Header";

function App() {
  return (
    <>
      <Header
        title={"Movie Explorer"}
        description={"Il miglior sito di consultazione per film e serie TV"}
      />
    </>
  );
}

export default App;
