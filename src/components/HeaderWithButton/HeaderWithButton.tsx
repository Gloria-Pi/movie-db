import "./HeaderWithButton.css";
import SearchbarWithButton from "../SearchbarWithButton/SearchbarWithButton";
import { useRef } from "react";
import type HeaderWithButtonProps from "./HeaderWithButton.models";

export default function HeaderWithButton({
  title,
  description,
}: HeaderWithButtonProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  const handleSearch = () => {
    if (!searchRef.current?.value.trim()) {
      console.log("Non stai cercando niente!");
      return;
    }

    console.log(`Stai cercando ${searchRef.current.value}!`);
  };

  return (
    <header>
      <div className="HeaderWithButton">
        <h1 className="title layout-padding">{title}</h1>
        <p className="description layout-padding">{description}</p>
        <SearchbarWithButton
          placeholder={"Cerca un film o una serie TV..."}
          buttonTxt={"Cerca"}
          handleClick={handleSearch}
          ref={searchRef}
        />
      </div>
    </header>
  );
}
