import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LaunchCard.css';
import placeholderCard from '../../assets/placeholder-card.png';
import type { Launch } from '../../types';

interface Props {
  launch: Launch;
  toggleFavourite: (id: string) => void;
  isFavourite: boolean;
}

const LaunchCard: React.FC<Props> = ({ launch, toggleFavourite, isFavourite }) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    (e.target as HTMLImageElement).src = placeholderCard;
    setIsLoading(false);
  };

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className="launch-card" onClick={() => navigate(`/launch/${launch.id}`)}>
      <div className="image-wrapper">
        {isLoading && <div className="loader"></div>}
        <img
          src={launch.links.patch.small || placeholderCard}
          alt={launch.name}
          className="launch-image"
          onError={handleImageError}
          onLoad={handleImageLoad}
        />
      </div>
      <div className="card-header">
        <h3>{launch.name}</h3>
        <span
          className="fav-icon"
          onClick={(e) => {
            e.stopPropagation();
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
