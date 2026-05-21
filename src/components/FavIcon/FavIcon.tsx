import { StarIcon } from "@phosphor-icons/react";

type FavIconType = {
  starred: boolean;
  className: string;
  handleClick: () => void;
};

export default function FavIcon({
  starred = false,
  handleClick,
  className,
}: FavIconType) {
  return (
    <button onClick={handleClick} className={className}>
      <StarIcon
        size={24}
        className="hover:text-amber-300 duration-150"
        weight={starred ? "fill" : "bold"}
      />
    </button>
  );
}
