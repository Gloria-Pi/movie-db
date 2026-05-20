import { Link, NavLink } from "react-router";
import { ROUTES } from "../../routes/router";
import "./Navbar.css";
import logo from "../../assets/vite.svg";

export default function MyAppNav() {
  return (
    <nav className="Navbar">
      <Link to={"/"}>
        <img className="logo" src={logo} alt="Movie Explorer Logo" />
      </Link>
      {ROUTES.map((route, i) => {
        return (
          <NavLink className="navlink" key={i} to={route.path}>
            {route.text}
          </NavLink>
        );
      })}
    </nav>
  );
}
