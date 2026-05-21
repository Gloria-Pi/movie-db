// La home deve mostrare:

// Navbar responsive
// Searchbar

import { Outlet } from "react-router";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import MoviesProvider from "./contexts/MoviesProvider";
import { SearchContext } from "./contexts/SearchContext";
import { useState } from "react";
import { FavContextProvider } from "./contexts/FavProvider";

function App() {
  const [searchParam, setSearchParam] = useState("Batman");

  return (
    <div className="Layout">
      <Navbar />
      <main className="Content">
        <SearchContext value={{ searchParam, setSearchParam }}>
          <MoviesProvider searchParam={searchParam}>
            <FavContextProvider>
              <Outlet />
            </FavContextProvider>
          </MoviesProvider>
        </SearchContext>
      </main>
      <Footer />
    </div>
  );
}

export default App;
