import React from "react";
import { useNavigate } from "react-router-dom";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import "./LaunchCard.css";
import placeholderCard from "../../assets/placeholder-card.png";
import type { Launch } from "../../types";

interface Props {
  launch: Launch;
  toggleFavourite: (id: string) => void;
  isFavourite: boolean;
}

const LaunchCard: React.FC<Props> = ({ launch, toggleFavourite, isFavourite }) => {
  const navigate = useNavigate();

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    (e.target as HTMLImageElement).src = placeholderCard;
  };

  return (
    <div className="launch-card" onClick={() => navigate(`/launch/${launch.id}`)}>
      <img
        src={launch.links.patch.small}
        alt={launch.name}
        className="launch-image"
        onError={handleImageError}
      />
      <div className="card-header">
        <h3>{launch.name}</h3>
        <span
          className="fav-icon"
          onClick={(e) => {
            e.stopPropagation(); // prevent card click
            toggleFavourite(launch.id);
          }}
        >
          {isFavourite ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
        </span>
      </div>
      <p>{new Date(launch.date_utc).toLocaleDateString()}</p>
    </div>
  );
};

export default LaunchCard;
