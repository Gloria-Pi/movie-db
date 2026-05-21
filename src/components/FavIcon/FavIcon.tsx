import { StarIcon } from "@phosphor-icons/react";
import { useState } from "react";

type FavIconType = {
  className: string;
};

export default function FavIcon({ className }: FavIconType) {
  const [starred, setStarred] = useState(false);

  return (
    <button onClick={() => setStarred(!starred)} className={className}>
      <StarIcon
        size={24}
        className="hover:text-amber-300 duration-150"
        weight={starred ? "fill" : "bold"}
      />
    </button>
  );
}
