export default function Error() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 text-center">
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-md w-full shadow-sm space-y-3">
        <h2 className="text-lg font-bold text-red-700">
          FAILED TO LOAD MOVIES
        </h2>
        <p className="text-sm text-gray-600">
          Something went wrong while fetching data from the server. Please check
          your connection and try again.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition duration-200 mt-2"
        >
          Retry
        </button>
      </div>
    </div>
  );
}
