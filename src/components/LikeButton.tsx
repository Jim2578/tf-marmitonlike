import { useEffect, useState } from "react";

type LikeButtonProps = {
  initialLiked?: boolean;
  onToggle?: (liked: boolean) => void;
};

export const LikeButton: React.FC<LikeButtonProps> = ({
  initialLiked = false,
  onToggle,
}) => {
  const [liked, setLiked] = useState<boolean>(initialLiked);
  useEffect(() => {
    setLiked(initialLiked);
  }, [initialLiked]);

  const handleClick = () => {
    setLiked(prev => {
      const newLiked = !prev;
      onToggle?.(newLiked);
      return newLiked;
    });
    // setLiked(prev => !prev);
    // onToggle?.(!liked);
  };

  return (
    <button
      className={`like-button ${liked ? "liked" : ""}`}
      onClick={handleClick}
      aria-pressed={liked}
      aria-label={liked ? "Retirer le like" : "Aimer la recette"}
    >
      ❤️
    </button>
  );
};
