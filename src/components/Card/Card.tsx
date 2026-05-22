// import { Link } from "react-router";
import { useContext } from "react";
import FavIcon from "../FavIcon/FavIcon";
import "./Card.css";
import type CardProps from "./Card.models";
import { FavContext } from "../../contexts/FavContext";
import { useNavigate } from "react-router";

export default function Card({ title, date, img, id, handleClick }: CardProps) {
  const navigate = useNavigate();
  const favContext = useContext(FavContext);

  if (!favContext) return null;

  const isFav = favContext.favIdList.includes(id);

  return (
    <div className="Card" onClick={() => navigate(`/details/${id}`)}>
      <FavIcon className="icon" handleClick={handleClick} starred={isFav} />
      <img className="poster" alt={`${title} - Poster`} src={img} />
      <div className="metadata">
        <h3 className="title">{title}</h3>
        <p className="date">{date}</p>
      </div>
    </div>
  );
}
