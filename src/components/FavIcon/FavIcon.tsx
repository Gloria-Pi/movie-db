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
  const handleStarClick = () => {
    handleClick();
  };

  return (
    <button onClick={handleStarClick} className={className}>
      <StarIcon
        size={24}
        className="hover:text-amber-300 duration-150"
        weight={starred ? "fill" : "bold"}
      />
    </button>
  );
}
