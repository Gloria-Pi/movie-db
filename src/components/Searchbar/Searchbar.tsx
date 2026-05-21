import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import "./Searchbar.css";
import type SearchbarProps from "./Searchbar.models";

export default function Searchbar({
  placeholder,
  buttonTxt,
  handleClick,
  handleChange,
}: SearchbarProps) {
  return (
    <div className="Searchbar layout-padding">
      <input
        className="Searchbar__input"
        name="searchbar"
        placeholder={placeholder}
        onChange={handleChange}
      />
      <button className="Searchbar__button" type="button" onClick={handleClick}>
        <p className="hidden md:block">{buttonTxt}</p>
        <MagnifyingGlassIcon className="md:hidden" />
      </button>
    </div>
  );
}
