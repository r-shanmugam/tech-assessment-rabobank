import { Button, Container } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './LaunchDetails.css';
import placeholderDetail from '../assets/placeholder-detail.png';
import { getAllLaunches } from '../services/spacexApi';
import type { Launch } from '../types';

const LaunchDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [launch, setLaunch] = useState<Launch | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    getAllLaunches().then((data) => {
      const found = data.find((item) => item.id === id);
      setLaunch(found || null);
    });
  }, [id]);

  if (!launch) return <p>Loading...</p>;

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    (e.target as HTMLImageElement).src = placeholderDetail;
  };

  return (
    <Container maxWidth="xl" className="main-container">
      <Button variant="contained" onClick={() => navigate(-1)}>
        Back
      </Button>
      <div className="details-container">
        <div className="details-left">
          <img src={launch.links.patch.large} alt={launch.name} onError={handleImageError} />
        </div>
        <div className="details-right">
          <h2>{launch.name}</h2>
          <p>{launch.details || 'No description available.'}</p>
        </div>
      </div>
    </Container>
  );
};

export default LaunchDetails;
