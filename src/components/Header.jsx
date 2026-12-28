import { MdLocalMovies } from "react-icons/md";
import { Link } from "@tanstack/react-router";

export default function Header() {
  return (
    <div className="header flex justify-between items-center px-6 py-4 bg-blue-50 border-b border-gray-200/60 shadow-sm">
      <Link to="/" className="flex items-center gap-2 group">
        <MdLocalMovies className="text-2xl text-blue-900 group-hover:scale-105 transition-transform" />
        <h1 className="text-xl font-bold text-gray-900 tracking-tight">
          CineTrack
        </h1>
      </Link>

      <div className="flex items-center gap-3">
        <Link
          to="/formik"
          className="text-sm font-medium border border-gray-200/80 bg-white/80 backdrop-blur rounded-lg px-4 py-2 text-gray-700 hover:bg-white hover:border-gray-300 transition duration-200 shadow-sm"
        >
          Formik Form
        </Link>
        <Link
          to="/watchlist"
          className="text-sm font-medium border border-gray-200/80 bg-white/80 backdrop-blur rounded-lg px-4 py-2 text-gray-700 hover:bg-white hover:border-gray-300 transition duration-200 shadow-sm"
        >
          Watchlist
        </Link>
        <Link
          to="/contact"
          className="text-sm font-medium border border-gray-200/80 bg-white/80 backdrop-blur rounded-lg px-4 py-2 text-gray-700 hover:bg-white hover:border-gray-300 transition duration-200 shadow-sm"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
