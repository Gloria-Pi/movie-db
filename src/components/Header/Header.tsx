import type HeaderProps from "./Header.models";
import "./Header.css";
import Searchbar from "../Searchbar/Searchbar";
import { useContext } from "react";
import { SearchContext } from "../../contexts/SearchContext";

export default function Header({ title, description }: HeaderProps) {
  const handleSearch = () => {
    console.log("Stai cercando!");
  };

  const searchContext = useContext(SearchContext);

  if (!searchContext) return null;

  const { setSearchParam } = searchContext;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchParam(e.currentTarget.value);
  };

  return (
    <header>
      <div className="Header">
        <h1 className="title layout-padding">{title}</h1>
        <p className="description layout-padding">{description}</p>
        <Searchbar
          placeholder={"Cerca un film o una serie TV..."}
          buttonTxt={"Cerca"}
          handleChange={handleChange}
          handleClick={handleSearch}
        />
      </div>
    </header>
  );
}
