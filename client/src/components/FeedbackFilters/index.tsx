import React from "react";
import type { Event, FeedbackFilters } from "../../types";

interface FeedbackFiltersProps {
  events: Event[];
  filters: FeedbackFilters;
  onFilterChange: (filters: Partial<FeedbackFilters>) => void;
}

const FeedbackFiltersComponent: React.FC<FeedbackFiltersProps> = ({
  events,
  filters,
  onFilterChange,
}) => {
  const handleEventChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const eventId = e.target.value || undefined;
    onFilterChange({ eventId });
  };

  const handleRatingChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const rating = e.target.value ? parseInt(e.target.value) : undefined;
    onFilterChange({ rating });
  };

  const clearFilters = () => {
    onFilterChange({ eventId: undefined, rating: undefined });
  };

  return (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        Filter Feedback
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
        <div>
          <label
            htmlFor="event-filter"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Filter by Event
          </label>
          <select
            id="event-filter"
            value={filters.eventId || ""}
            onChange={handleEventChange}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          >
            <option value="">All Events</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="rating-filter"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Filter by Rating
          </label>
          <select
            id="rating-filter"
            value={filters.rating || ""}
            onChange={handleRatingChange}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          >
            <option value="">All Ratings</option>
            {[5, 4, 3, 2, 1].map((rating) => (
              <option key={rating} value={rating}>
                {rating} Star{rating !== 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={clearFilters}
          className="w-full sm:w-auto px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default FeedbackFiltersComponent;
