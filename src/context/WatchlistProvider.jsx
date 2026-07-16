import {useReducer} from 'react';
import { ListContext } from './ListContext';
import {movieData} from '../utilities/MovieData';

const initialState = {
  Movies: movieData,
  genreFilter:'All'
};
const watchlistReducer = (state, action) => {
  switch(action.type) {
    case 'MARK_WATCHED':
      return {
        ...state,
        Movies: state.Movies.map(movie => movie.id == action.payload.id ? {...movie, watched:true} : movie)
      };
    case 'CLEAR_WATCHLIST':
      return {
        ...state,
        Movies: state.Movies.map(movie => ({ ...movie, watchlisted: false }))
      };
    case 'TOGGLE_WATCHLIST':
      return {
        ...state,
        Movies: state.Movies.map(movie => 
          movie.id === action.payload.id ? { ...movie, watchlisted: !movie.watchlisted } : movie
        )
      };
    case 'SET-GENRE':
      return {
        ...state,
        genreFilter:action.payload
      };
    default:
      return state;
  }
}

export default function WatchlistProvider({children}) {
  const [state, dispatch] = useReducer(watchlistReducer, initialState);

  return (
    <ListContext value={{ state, dispatch }}>
      {children}
    </ListContext>
  );
}



