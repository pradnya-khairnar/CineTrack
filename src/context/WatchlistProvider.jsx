import { useReducer, useEffect } from "react";
import { ListContext } from "./ListContext";
import { useQuery } from "@tanstack/react-query";

const watchlistReducer = (state, action) => {
  switch (action.type) {
    case "SET_MOVIES":
      return {
        ...state,
        movies: action.payload,
        loading: false,
      };
    case "MARK_WATCHED":
      return {
        ...state,
        movies: state.movies.map((movie) =>
          movie.id === action.payload.id ? { ...movie, watched: true } : movie,
        ),
      };
    case "CLEAR_WATCHLIST":
      return {
        ...state,
        movies: state.movies.map((movie) => ({ ...movie, watchlisted: false })),
      };
    case "TOGGLE_WATCHLIST":
      return {
        ...state,
        movies: state.movies.map((movie) =>
          movie.id === action.payload.id
            ? { ...movie, watchlisted: !movie.watchlisted }
            : movie,
        ),
      };
    case "SET-GENRE":
      return {
        ...state,
        genreFilter: action.payload,
      };
    default:
      return state;
  }
};

export default function WatchlistProvider({ children }) {
  const [state, dispatch] = useReducer(watchlistReducer, {
    movies: [],
    genreFilter: "All",
  });

  const { isLoading, error } = useQuery({
    queryKey: ["movies"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3000/movies");
      if (!response.ok) throw new Error("Failed to fetch movies");
      const data = await response.json();
      dispatch({ type: "SET_MOVIES", payload: data });
      return data;
    },
    staleTime: 30000,
  });

  if (error) {
    console.error("Failed to load movies", error);
  }

  const enhancedState = {
    ...state,
    isLoading,
    error,
  };

  return (
    <ListContext.Provider value={{ state: enhancedState, dispatch }}>
      {children}
    </ListContext.Provider>
  );
}
