// Implementare una search che permetta di:

// cercare film
// mostrare risultati dinamici
// gestire loading e stato vuoto

import "./Searchbar.css";
import type SearchbarProps from "./Searchbar.models";

export default function Searchbar({
  placeholder,
  buttonTxt,
  handleClick,
}: SearchbarProps) {
  return (
    <div className="Searchbar">
      <input name="searchbar" placeholder={placeholder} />
      <button type="button" onClick={handleClick}>
        {buttonTxt}
      </button>
    </div>
  );
}
