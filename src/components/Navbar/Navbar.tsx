import { Link, NavLink } from "react-router";
import { ROUTES } from "../../routes/router";
import "./Navbar.css";
import logo from "../../assets/vite.svg";
import { useState } from "react";
import { ListIcon, StarIcon } from "@phosphor-icons/react";

export default function MyAppNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="Navbar">
      <Link to={"/"}>
        <img className="logo" src={logo} alt="Movie Explorer Logo" />
      </Link>

      {/* Desktop */}
      <div className="desktop-menu">
        {ROUTES.map((route, i) => {
          return (
            <NavLink className="navlink" key={i} to={route.path}>
              {route.text}
            </NavLink>
          );
        })}

        <NavLink to={"/favs"}>
          {({ isActive }) => (
            <StarIcon
              size={22}
              className="navlink star-icon"
              weight={isActive ? "fill" : "regular"}
            />
          )}
        </NavLink>
      </div>

      {/* Mobile */}
      <button
        onClick={() => (open ? setOpen(false) : setOpen(true))}
        aria-label="Menu"
        className="nav-button"
      >
        {/* Menu Icon SVG */}
        <ListIcon size={32} />
      </button>

      <div className={`mobile-menu ${open ? "flex" : "hidden"}`}>
        {ROUTES.map((route, i) => {
          return (
            <NavLink
              className="navlink"
              key={i}
              to={route.path}
              onClick={() => setOpen(false)}
            >
              {route.text}
            </NavLink>
          );
        })}
        <NavLink
          className="navlink"
          to={"/favs"}
          onClick={() => setOpen(false)}
        >
          Favourites
        </NavLink>
      </div>
    </nav>
  );
}
