import movieOne from '../assets/1.jpeg';
import movieTwo from '../assets/2.jpeg';
import movieThree from '../assets/3.jpeg';
import movieFour from '../assets/4.jpeg';

export const movieData = [
  {
    id: 1,
    title: 'Inception',
    year: 2010,
    genre: 'Sci-Fi',
    poster: movieOne,
    watched: false,
    watchlisted: false
  },
  {
    id: 2,
    title: 'The Matrix',
    year: 1999,
    genre: 'Action',
    poster: movieTwo,
    watched: true,
    watchlisted: true
  },
  {
    id: 3,
    title: 'Interstellar',
    year: 2014,
    genre: 'Drama',
    poster: movieThree,
    watched: false,
    watchlisted: true
  },
  {
    id: 4,
    title: 'The Dark Knight',
    year: 2008,
    genre: 'Thriller',
    poster: movieFour,
    watched: false,
    watchlisted: false
  },
  {
    id: 5,
    title: 'Dummy',
    year: 2018,
    genre: 'Comedy',
    poster: movieFour,
    watched: false,
    watchlisted: false
  }
];  

export default function MovieDataComponent() {}