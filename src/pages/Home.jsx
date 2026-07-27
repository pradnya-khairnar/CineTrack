import { useState, useContext, useMemo } from "react";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import useMovieSearch from "../hooks/useMovieSearch";
import Watchlist from "./Watchlist";
import { ListContext } from "../context/ListContext";
import GenreFilter from "../components/Genre";
import Header from "../components/Header";
import ErrorBoundary from "../components/ErrorBoundary";

export default function Home() {
  const { state } = useContext(ListContext);
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useMovieSearch(searchTerm, 500);

  const movies = useMemo(() => {
    return state.movies.filter((movie) =>
      movie.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()),
    );
  }, [state.movies, debouncedSearchTerm]);

  const filteredMovies = useMemo(() => {
    return state.genreFilter === "All"
      ? movies
      : movies.filter(
          (movie) =>
            movie.genre?.trim().toLowerCase() ===
            state.genreFilter?.trim().toLowerCase(),
        );
  }, [state.genreFilter, movies]);

  return (
    <div className="home">
      <Header />
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <GenreFilter />
      <h1 className="pl-4 text-xs text-gray-600 tracking-wide">
        TRENDING THIS WEEK
      </h1>
      <div className="movie-list p-2 pb-6 mx-2 border-b border-gray-200 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <ErrorBoundary>
        <Watchlist />
      </ErrorBoundary>
    </div>
  );
}
