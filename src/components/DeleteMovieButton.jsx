import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MdDeleteOutline } from "react-icons/md";

export default function DeleteMovieButton({ movieId }) {
  const queryClient = useQueryClient();

  const deleteMovieMutation = useMutation({
    mutationFn: async (id) => {
      await fetch(`http://localhost:3000/movies/${id}`, { method: "DELETE" });
      return id;
    },
    onSuccess: (deletedId) => {
      // Manually filter out the deleted movie from the local cache without triggering a refetch fetch call
      queryClient.setQueryData(["movies"], (oldMovies) => {
        return oldMovies
          ? oldMovies.filter((movie) => movie.id !== deletedId)
          : [];
      });
    },
  });

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this movie?")) {
      deleteMovieMutation.mutate(movieId);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={deleteMovieMutation.isPending}
      className="bg-black/50 backdrop-blur-md text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-blue-500 hover:scale-105 transition-all duration-200 shadow-sm"
      title="Delete movie"
    >
      <MdDeleteOutline className="w-3 h-3 text-white" />
    </button>
  );
}
