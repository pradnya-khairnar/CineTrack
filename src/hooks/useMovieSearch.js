import {useState, useEffect} from 'react';

export default function useMovieSearch (value, delay) {

  const [searchTerm, setSearchTerm] = useState(value);

  useEffect(()=>{
    const handler = setTimeout(()=>{
      setSearchTerm(value);
    },delay);
    return () => {
      clearTimeout(handler);
    }
  },[value, delay]);
  return searchTerm;
}