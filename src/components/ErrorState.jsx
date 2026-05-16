const ErrorState = ({ error }) => (
  <div className="text-center py-20">
    <p className="text-red-500 font-medium">{error}</p>
    <button
      onClick={() => window.location.reload()}
      className="mt-4 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800"
    >
      Retry
    </button>
  </div>
);

export default ErrorState;
