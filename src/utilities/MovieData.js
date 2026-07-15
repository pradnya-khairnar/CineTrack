import movieOne from '../assets/1.jpeg';
import movieTwo from '../assets/2.jpeg';
import movieThree from '../assets/3.jpeg';
import movieFour from '../assets/4.jpeg';

export const movieData = [
  {
    id: 1,
    title: 'Inception',
    year: 2010,
    genre: 'Science Fiction',
    poster: movieOne,
    status: 'To Watch',
    watchlisted: false
  },
  {
    id: 2,
    title: 'The Matrix',
    year: 1999,
    genre: 'Action',
    poster: movieTwo,
    status: 'Watched',
    watchlisted: true
  },
  {
    id: 3,
    title: 'Interstellar',
    year: 2014,
    genre: 'Science Fiction',
    poster: movieThree,
    status: 'To Watch',
    watchlisted: true
  },
  {
    id: 4,
    title: 'The Dark Knight',
    year: 2008,
    genre: 'Action',
    poster: movieFour,
    status: 'To Watch',
    watchlisted: false
  }
];  

export default function MovieDataComponent() {}