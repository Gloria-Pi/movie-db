import "./HeaderWithButton.css";
import { useContext, useRef } from "react";
import { SearchContext } from "../../contexts/SearchContext";
import type HeaderWithButtonProps from "./HeaderWithButton.models";
import SearchbarWithButton from "../SearchbarWithButton/SearchbarWithButton";

export default function HeaderWithButton({
  title,
  description,
}: HeaderWithButtonProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  const searchContext = useContext(SearchContext);

  if (!searchContext) return null;

  const handleSearch = (): void => {
    const value = searchRef.current?.value.trim();

    if (!value) {
      console.log("Non stai cercando niente!");
      return;
    }

    console.log(`Stai cercando ${value}!`);
    searchContext.setSearchParam(value);
  };

  return (
    <header>
      <div className="HeaderWithButton">
        <h1 className="title layout-padding">{title}</h1>
        <p className="description layout-padding">{description}</p>

        <SearchbarWithButton
          placeholder="Cerca un film o una serie TV..."
          buttonTxt="Cerca"
          handleClick={handleSearch}
          ref={searchRef}
        />
      </div>
    </header>
  );
}
