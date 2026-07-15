import {useEffect,  useRef } from 'react';
import useMovieSearch from '../hooks/useMovieSearch';

export default function SearchBar({ searchTerm, setSearchTerm }) {
  const debouncedSearchTerm = useMovieSearch(searchTerm,500);
  const searchTermRef = useRef(searchTerm);
  const inputRef = useRef(null);

  // on manaul refresh focus on the input field not working
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

   useEffect(() => {
    if (debouncedSearchTerm !== searchTermRef.current) {
    searchTermRef.current = debouncedSearchTerm;
  }
    searchTermRef.current = searchTerm;
  }, [searchTerm,debouncedSearchTerm]);

  return (
    <div className="search-bar border-b border-gray-200 mx-2 my-2">
     <input type="text" ref={inputRef} value={searchTerm} onChange={(e) => {setSearchTerm(e.target.value)}} placeholder="Search for a movie..." className="border border-gray-200 p-1 my-4 rounded-lg w-full" />
    </div>
  );

}