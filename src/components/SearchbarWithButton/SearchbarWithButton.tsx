import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import "./SearchbarWithButton.css";
import type SearchbarProps from "./SearchbarWithButton.models";

export default function Searchbar({
  placeholder,
  buttonTxt,
  ref,
  handleClick,
}: SearchbarProps) {
  return (
    <div className="Searchbar layout-padding">
      <input
        ref={ref}
        className="Searchbar__input"
        name="searchbar"
        placeholder={placeholder}
      />
      <button className="Searchbar__button" type="button" onClick={handleClick}>
        <p className="hidden md:block">{buttonTxt}</p>
        <MagnifyingGlassIcon className="md:hidden" />
      </button>
    </div>
  );
}
