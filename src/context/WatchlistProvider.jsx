import { useReducer, useEffect } from "react";
import { ListContext } from "./ListContext";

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
    loading: true,
    genreFilter: "All",
  });

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch("http://localhost:3000/movies");
        const data = await response.json();
        dispatch({ type: "SET_MOVIES", payload: data });
      } catch (error) {
        console.error("Failed to load movies", error);
      }
    };

    fetchMovies();
  }, []);

  return (
    <ListContext.Provider value={{ state, dispatch }}>
      {children}
    </ListContext.Provider>
  );
}
