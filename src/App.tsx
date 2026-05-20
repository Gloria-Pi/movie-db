// La home deve mostrare:

// Navbar responsive
// Lista “Trending Movies”
// Lista “Top Rated”
// Searchbar

import { Outlet } from "react-router";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div className="Layout">
      <Navbar />
      <main className="Content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;
