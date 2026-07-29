import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MdAdd, MdClose } from "react-icons/md";

export default function AddMovie() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    year: "",
    genre: "",
    director: "",
    rating: "",
    description: "",
    poster: "",
    watched: false,
    watchlisted: false,
  });

  const queryClient = useQueryClient();

  // Mutation for adding a movie via POST request
  const addMovieMutation = useMutation({
    mutationFn: async (newMovie) => {
      const response = await fetch("http://localhost:3000/movies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newMovie }),
      });
      if (!response.ok) throw new Error("Failed to add movie");
      return response.json();
    },
    onSuccess: () => {
      // Invalidate and refetch the movies query so the list updates instantly
      // queryClient.invalidateQueries({ queryKey: ["movies"] });
      setIsOpen(false);
      setFormData({ title: "", year: "", genre: "", poster: "" });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.year || !formData.genre) return;
    // Fallback default poster if none is provided
    const defaultPoster =
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=600";

    const newMoviePayload = {
      ...formData,
      poster: formData.poster.trim() !== "" ? formData.poster : defaultPoster,
    };
    addMovieMutation.mutate(newMoviePayload);
  };

  return (
    <div className="my-6 flex justify-center">
      {/* Trigger Button */}
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-blue-900 text-white px-5 py-2.5 rounded-full shadow-md hover:bg-blue-800 transition duration-200 text-sm font-medium"
        >
          <MdAdd className="text-lg" />
          <span>Add New Movie</span>
        </button>
      ) : (
        /* Form Card Layout */
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md max-w-lg w-full relative animate-fadeIn">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
          >
            <MdClose className="text-xl" />
          </button>

          <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">
            Add a New Movie
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Movie Title
              </label>
              <input
                type="text"
                placeholder="e.g. Inception"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-900"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Release Year
                </label>
                <input
                  type="number"
                  placeholder="2026"
                  value={formData.year}
                  onChange={(e) =>
                    setFormData({ ...formData, year: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-900"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Genre
                </label>
                <input
                  type="text"
                  placeholder="Sci-Fi"
                  value={formData.genre}
                  onChange={(e) =>
                    setFormData({ ...formData, genre: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-900"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                poster URL
              </label>
              <input
                type="url"
                placeholder="https://poster-url.com/poster.jpg"
                value={formData.poster}
                onChange={(e) =>
                  setFormData({ ...formData, poster: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-900"
              />
            </div>

            <div className="flex justify-end gap-2 mt-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={addMovieMutation.isPending}
                className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
              >
                {addMovieMutation.isPending ? "Saving..." : "Save Movie"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
