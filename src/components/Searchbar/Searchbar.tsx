import "./Searchbar.css";
import type SearchbarProps from "./Searchbar.models";

export default function Searchbar({
  placeholder,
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
    </div>
  );
}
