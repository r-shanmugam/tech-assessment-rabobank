import { Container } from '@mui/material';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import React, { useEffect, useState } from 'react';
import FilterToggle from '../components/FilterToggle/FilterToggle';
import LaunchCard from '../components/LaunchCard/LaunchCard';
import SearchBar from '../components/Search/SearchBar';
import useFavourites from '../hooks/useFavourites';
import './Home.css';
import { getAllLaunches } from '../services/spacexApi';
import type { Launch } from '../types';

const ITEMS_PER_PAGE = 9;

const Home: React.FC = () => {
  const [launches, setLaunches] = useState<Launch[]>([]);
  const [query, setQuery] = useState(localStorage.getItem('searchQuery') || '');
  const [showFavourites, setShowFavourites] = useState(
    localStorage.getItem('showFavourites') === 'true'
  );
  const [page, setPage] = useState(parseInt(localStorage.getItem('currentPage') || '1', 10));
  const { favourites, toggleFavourite } = useFavourites();

  useEffect(() => {
    getAllLaunches().then(setLaunches);
  }, []);

  useEffect(() => {
    localStorage.setItem('searchQuery', query);
  }, [query]);

  useEffect(() => {
    localStorage.setItem('showFavourites', String(showFavourites));
  }, [showFavourites]);

  useEffect(() => {
    localStorage.setItem('currentPage', String(page));
  }, [page]);

  const filtered = launches.filter((l) => l.name.toLowerCase().includes(query.toLowerCase()));

  const visible = showFavourites
    ? filtered.filter((item) => favourites.includes(item.id))
    : filtered;

  const start = (page - 1) * ITEMS_PER_PAGE;
  const paginated = visible.slice(start, start + ITEMS_PER_PAGE);

  const totalPages = Math.ceil(visible.length / ITEMS_PER_PAGE);

  return (
    <Container maxWidth="xl" className="main-container">
      <SearchBar
        onSearch={(newQuery) => {
          setQuery(newQuery);
          setPage(1);
        }}
        initialValue={query}
      />

      <FilterToggle
        showFavourites={showFavourites}
        onToggle={() => {
          setShowFavourites(!showFavourites);
          setPage(1);
        }}
      />

      <div className="grid-container">
        {paginated.map((data) => (
          <LaunchCard
            key={data.id}
            launch={data}
            toggleFavourite={toggleFavourite}
            isFavourite={favourites.includes(data.id)}
          />
        ))}
      </div>

      <Stack spacing={2} alignItems="center" sx={{ margin: '20px 0' }}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(_, value) => setPage(value)}
          color="primary"
          shape="rounded"
        />
      </Stack>
    </Container>
  );
};

export default Home;
