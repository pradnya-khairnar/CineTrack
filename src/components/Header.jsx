import { MdLocalMovies } from "react-icons/md";

export default function Header() {
  return (
    <div className="header flex justify-between m-2">
      <div className="flex items-center-safe">
        <MdLocalMovies color="#142979" />{" "}
        <h1 className="font-semibold">CineTrack</h1>
      </div>
      <div>
        <button className="text-sm border border-gray-300 rounded-md px-2 py-1">
          Discover
        </button>
        <button className="text-sm border border-gray-300 rounded-md px-2 py-1 ml-2">
          Watchlist
        </button>
        <button className="text-sm border border-gray-300 rounded-md px-2 py-1 ml-2">
          Contact Us
        </button>
      </div>
    </div>
  );
}
