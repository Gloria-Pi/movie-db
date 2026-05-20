import type HeaderProps from "./Header.models";
import "./Header.css";
import Searchbar from "../Searchbar/Searchbar";

export default function Header({ title, description }: HeaderProps) {
  const handleSearch = () => {
    console.log("Stai cercando!");
  };

  return (
    <header>
      <div className="Header">
        <h1 className="title">{title}</h1>
        <p className="description">{description}</p>
        <Searchbar
          placeholder={"Cerca un film o una serie TV..."}
          buttonTxt={"Cerca"}
          handleClick={handleSearch}
        />
      </div>
    </header>
  );
}
