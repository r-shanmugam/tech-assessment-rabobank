import React, { useEffect, useState } from "react";
import LaunchCard from "../components/LaunchCard/LaunchCard";
import FilterToggle from "../components/FilterToggle/FilterToggle";
import useFavourites from "../hooks/useFavourites";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import "./Home.css";
import { getAllLaunches } from "../services/spacexApi";
import type { Launch } from "../types";
import SearchBar from "../components/Search/SearchBar";
import { Container } from "@mui/material";

const ITEMS_PER_PAGE = 9;

const Home: React.FC = () => {
    const [launches, setLaunches] = useState<Launch[]>([]);
    const [query, setQuery] = useState(localStorage.getItem("searchQuery") || "");
    const [showFavourites, setShowFavourites] = useState(
        localStorage.getItem("showFavourites") === "true"
    );
    const [page, setPage] = useState(
        parseInt(localStorage.getItem("currentPage") || "1", 10)
    );
    const { favourites, toggleFavourite } = useFavourites();

    useEffect(() => {
        getAllLaunches().then(setLaunches);
    }, []);

    // Persist search, favourites toggle, and page
    useEffect(() => {
        localStorage.setItem("searchQuery", query);
    }, [query]);

    useEffect(() => {
        localStorage.setItem("showFavourites", String(showFavourites));
    }, [showFavourites]);

    useEffect(() => {
        localStorage.setItem("currentPage", String(page));
    }, [page]);

    // Reset to page 1 when search or favourites filter changes
    useEffect(() => {
        setPage(1);
    }, [query, showFavourites]);

    const filtered = launches.filter((l) =>
        l.name.toLowerCase().includes(query.toLowerCase())
    );

    const visible = showFavourites
        ? filtered.filter((l) => favourites.includes(l.id))
        : filtered;

    const start = (page - 1) * ITEMS_PER_PAGE;
    const paginated = visible.slice(start, start + ITEMS_PER_PAGE);

    const totalPages = Math.ceil(visible.length / ITEMS_PER_PAGE);

    return (
        <Container maxWidth="xl">
            <SearchBar onSearch={setQuery} initialValue={query} />
            <FilterToggle
                showFavourites={showFavourites}
                onToggle={() => setShowFavourites(!showFavourites)}
            />
            <div className="grid-container">
                {paginated.map((l) => (
                    <LaunchCard
                        key={l.id}
                        launch={l}
                        toggleFavourite={toggleFavourite}
                        isFavourite={favourites.includes(l.id)}
                    />
                ))}
            </div>
            <Stack spacing={2} alignItems="center" sx={{ margin: "20px 0" }}>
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
