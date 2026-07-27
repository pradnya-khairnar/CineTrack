import { useContext } from "react";
import WatchlistStrip from "../components/WatchlistStrip";
import { ListContext } from "../context/ListContext";
import "./Watchlist.css";

export default function Watchlist() {
  // throw new Error("error occured in Watchlist section...");
  const { state, dispatch } = useContext(ListContext);
  const watchlist = state.movies.filter((movie) => movie.watchlisted);

  return (
    <div className="mt-4">
      <div className="flex items-center justify-between">
        <h1 className="pl-4 text-xs text-gray-600 tracking-wide">
          MY WATCHLIST
        </h1>
        <button
          className="btn-clear-watchlist font-medium text-xs text-gray-600 mr-4 py-1 px-2 rounded-md"
          onClick={() => dispatch({ type: "CLEAR_WATCHLIST" })}
          disabled={watchlist?.length === 0}
        >
          Clear Watchlist
        </button>
      </div>
      <div className="movie-list p-2 grid grid-rows-1">
        {watchlist.map((movie) => (
          <WatchlistStrip key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
