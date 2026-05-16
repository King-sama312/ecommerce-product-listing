const EmptyState = ({ onClearFilters }) => (
  <div className="text-center py-20">
    <p className="text-gray-400 text-lg">No products match your filters.</p>
    <button
      onClick={onClearFilters}
      className="mt-4 text-sm text-gray-900 underline underline-offset-4"
    >
      Clear all filters
    </button>
  </div>
);

export default EmptyState;
