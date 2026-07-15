import {useReducer} from 'react';
import { ListContext } from './ListContext';
import {movieData} from '../utilities/MovieData';

const initialState = {
  Movies: movieData,
};
const watchlistReducer = (state, action) => {
  switch(action.type) {
    case 'ADD_TO_WATCHLIST':
       console.log(state, action.payload)
      return {
        ...state,
        Movies: [...state.Movies, action.payload]
      };
    case 'REMOVE_FROM_WATCHLIST':
      return {
        ...state,
        Movies: state.Movies.filter(movie => movie.id !== action.payload.id)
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



