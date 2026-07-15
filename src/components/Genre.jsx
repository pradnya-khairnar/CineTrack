import { useState } from 'react';

export default function GenreFilter() {
  const genres = ['All', 'Action', 'Drama', 'Sci-Fi', 'Comedy', 'Thriller'];
  const [active, setActive] = useState('All');

  return (
    <div className="flex gap-2 px-2 pb-2 m-2 mb-4 border-b border-gray-200 overflow-x-auto">
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => setActive(genre)}
          className={`px-4 py-1 text-xs rounded-full border transition-colors duration-200 
            ${active === genre 
              ? 'bg-blue-100 border-blue-200 text-blue-900' 
              : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}