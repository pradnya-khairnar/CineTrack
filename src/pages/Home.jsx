import { useState, useContext, useMemo } from "react";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import useMovieSearch from "../hooks/useMovieSearch";
import { ListContext } from "../context/ListContext";
import GenreFilter from "../components/Genre";
import Header from "../components/Header";
import ErrorBoundary from "../components/ErrorBoundary";
import Error from "../components/Error";
import Loading from "../components/Loading";
import { MdRefresh } from "react-icons/md";
import { useQueryClient } from "@tanstack/react-query";
import AddMovie from "../components/AddMovie";
import { ProjectForm } from "../components/ProjectForm";

export default function Home() {
  const { state } = useContext(ListContext);
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useMovieSearch(searchTerm, 500);
  const queryClient = useQueryClient();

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

  function refetch() {
    queryClient.invalidateQueries({ queryKey: ["movies"], exact: true });
  }

  if (state.isLoading) {
    return <Loading />;
  }

  if (state.error) {
    return <Error />;
  }

  return (
    <>
      <div className="home">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <GenreFilter />
        <ProjectForm></ProjectForm>
        <AddMovie />
        <h1 className="pl-4 text-xs text-gray-600 tracking-wide">
          TRENDING THIS WEEK
        </h1>
        <div className="movie-list p-2 pb-6 mx-2 border-b border-gray-200 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
      <div className="fixed bottom-5 right-5 z-40">
        <button
          onClick={refetch}
          className="flex items-center gap-2 bg-slate-700 text-white px-4 py-2.5 rounded-full shadow-lg hover:bg-gray-800 active:scale-95 transition-all duration-200 text-sm font-medium group border border-gray-700"
        >
          <MdRefresh className="text-lg group-hover:rotate-180 transition-transform duration-500" />
          <span>Refresh Movies</span>
        </button>
      </div>
    </>
  );
}
