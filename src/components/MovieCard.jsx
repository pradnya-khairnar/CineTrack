import { useContext, useState } from "react";
import "./MovieCard.css";
import { GrCheckmark, GrAdd } from "react-icons/gr";
import { ListContext } from "../context/ListContext";
import Modal from "./Modal";
import DeleteMovieButton from "./DeleteMovieButton";

export default function MovieCard({ movie }) {
  const { dispatch } = useContext(ListContext);
  const [modalStatus, setModalStatus] = useState(false);

  const onWatchList = () => {
    dispatch({ type: "TOGGLE_WATCHLIST", payload: movie });
  };

  return (
    <div className="movie-card-container">
      <div className="movie-card border border-gray-300 rounded-lg">
        <div className="movie-poster relative">
          {movie.watchlisted ? (
            <button
              onClick={onWatchList}
              type="button"
              className="absolute top-2 left-2 bg-black/50 backdrop-blur-md text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-blue-500 hover:scale-105 transition-all duration-200 z-10 shadow-sm"
            >
              <GrCheckmark className="w-3 h-3 text-white stroke-[2]" />
            </button>
          ) : (
            <button
              onClick={onWatchList}
              type="button"
              className="absolute top-2 left-2 bg-black/50 backdrop-blur-md text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-blue-500 hover:scale-105 transition-all duration-200 z-10 shadow-sm"
            >
              <GrAdd className="w-3 h-3 text-white stroke-[2]" />
            </button>
          )}
          <div className="absolute top-2 right-2 z-10">
            <DeleteMovieButton movieId={movie.id} movieTitle={movie.title} />
          </div>
          <img
            src={movie.poster}
            alt="movie image"
            className="MoviePoster rounded-t-lg"
          />
        </div>
        <div
          className="movie-info p-2"
          onClick={() => setModalStatus(!modalStatus)}
        >
          <h5 className="text-sm">{movie.title}</h5>
          <p className="text-xs text-gray-600">
            {movie.year} - {movie.genre}
          </p>
        </div>
      </div>
      {modalStatus ? (
        <Modal>
          <div className="modal-container bg-white w-full max-w-2xl rounded-xl shadow-2xl border border-gray-100 flex flex-col gap-4">
            {/* Header Section */}
            <div className="text-center space-y-1">
              <h1 className="text-2xl font-bold text-gray-900">
                {movie.title}
              </h1>
              <h3 className="text-sm text-gray-600 max-w-lg mx-auto leading-relaxed">
                {movie.description}
              </h3>
            </div>

            {/* Table / Details Section */}
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-700 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-3 text-center">Poster</th>
                    <th className="p-3">Year</th>
                    <th className="p-3">Genre</th>
                    <th className="p-3">Director</th>
                    <th className="p-3">Rating</th>
                    <th className="p-3">Watchlisted</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-gray-800 divide-y divide-gray-200">
                  <tr>
                    <td className="p-3 flex justify-center">
                      <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-16 h-20 object-cover rounded shadow-sm"
                      />
                    </td>
                    <td className="p-3">{movie.year}</td>
                    <td className="p-3">{movie.genre}</td>
                    <td className="p-3">{movie.director}</td>
                    <td className="p-3 font-semibold text-blue-600">
                      ⭐ {movie.rating}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-medium ${movie.watchlisted ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}
                      >
                        {movie.watchlisted ? "Yes" : "No"}
                      </span>
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-medium ${movie.watched ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
                      >
                        {movie.watched ? "Watched" : "To Watch"}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Footer / Close Button */}
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setModalStatus(false)}
                className="bg-gray-900 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition duration-200 shadow"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}
