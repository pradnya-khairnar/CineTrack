import { useContext } from 'react';
import './MovieCard.css';
import { GrCheckmark,GrAdd } from "react-icons/gr";
import { ListContext } from '../context/ListContext';

export default function MovieCard({ movie }) {
  const { dispatch } = useContext(ListContext);
  
  const onWatchList = () => {
    dispatch({ type: 'TOGGLE_WATCHLIST', payload: movie }); 
  };

  return (
    <div className="movie-card border border-gray-300 rounded-lg">
      <div className="movie-poster relative">
       { movie.watchlisted ?
        <GrCheckmark onClick={onWatchList} className="absolute top-1 right-1 text-white rounded-full w-6 h-6 p-2 flex items-center justify-center hover:bg-blue-500 hover:text-black transition duration-300" />
        :<GrAdd onClick={onWatchList} className="absolute top-1 right-1 text-white rounded-full w-6 h-6 p-2 flex items-center justify-center hover:bg-blue-500 hover:text-black transition duration-300" />
        }
        <img src={movie.poster} alt='movie image' className='MoviePoster rounded-t-lg' />
      </div>
      <div className="movie-info p-2">
        <h5 className="text-sm">{movie.title}</h5>
        <p className="text-xs text-gray-600">{movie.year} - {movie.genre}</p> 
      </div>
    </div>
    )
  }