import { useContext } from "react";
import { ListContext } from "../context/ListContext";

export default function WatchlistStrip({ movie }) {
  const {dispatch} = useContext(ListContext);

  function markWatched(){
    if(!movie.watched) dispatch({type:'MARK_WATCHED',payload: movie})
  }

  return (
    <div className="WatchlistStrip flex justify-between border-b border-gray-200 p-2">
      <div className="flex">
        <img src={movie.poster} alt='movie image' className='WatchlistMoviePoster rounded-lg' />
        <div className="movie-info p-2 flex flex-col justify-center">
          <h5 className="text-sm">{movie.title}</h5>
          <p className="text-xs text-gray-600">{movie.year} • {movie.genre}</p> 
        </div>
      </div>
      <div className="flex items-center"><button className={`${movie.watched ? 'btn-watch watchlist-status' : 'btn-to-watch watchlist-status'}`} onClick={markWatched}>{movie.watched ? 'Watched' :'To Watch'}</button></div>
    </div>
  );
}