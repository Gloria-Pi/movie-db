// import { Link } from "react-router";
import FavIcon from "../FavIcon/FavIcon";
import "./Card.css";
import type CardProps from "./Card.models";

export default function Card({ title, date, img }: CardProps) {
  return (
    <div className="Card">
      {/* <Link to={""}> */}
      <FavIcon className="icon" />
      <img className="poster" alt={`${title} - Poster`} src={img} />
      <div className="metadata">
        <h3 className="title">{title}</h3>
        <p className="date">{date}</p>
      </div>
      {/* </Link> */}
    </div>
  );
}
