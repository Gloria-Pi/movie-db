// La home deve mostrare:

// Navbar responsive
// Searchbar

import { Outlet } from "react-router";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import MoviesProvider from "./contexts/MoviesProvider";

function App() {
  return (
    <div className="Layout">
      <Navbar />
      <main className="Content">
        <MoviesProvider>
          <Outlet />
        </MoviesProvider>
      </main>
      <Footer />
    </div>
  );
}

export default App;
