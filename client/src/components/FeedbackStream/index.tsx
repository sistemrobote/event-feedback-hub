import React, { useState } from "react";
import { useQuery, useSubscription } from "@apollo/client";
import {
  GET_FEEDBACK,
  FEEDBACK_ADDED,
  GET_EVENTS,
} from "../../graphql/queries";
import type { Feedback, Event, FeedbackFilters } from "../../types";
import FeedbackItem from "../FeedbackItem";
import FilterComponent from "../FeedbackFilters";

const FeedbackStream: React.FC = () => {
  const [filters, setFilters] = useState<FeedbackFilters>({
    limit: 10,
    offset: 0,
  });
  console.log("🚀 ~ filters>>", filters);

  const { data: eventsData } = useQuery(GET_EVENTS);
  const { data, loading, error, fetchMore, refetch } = useQuery(GET_FEEDBACK, {
    variables: filters,
    notifyOnNetworkStatusChange: true,
  });

  useSubscription(FEEDBACK_ADDED, {
    variables: { eventId: filters.eventId },
    onSubscriptionData: () => {
      // Only refetch if we're on the first page and no filters applied
      if (filters.offset === 0 && !filters.eventId && !filters.rating) {
        refetch();
      }
    },
  });

  const handleFilterChange = (newFilters: Partial<FeedbackFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters, offset: 0 }));
  };

  const loadMore = () => {
    if (data?.feedback.hasMore) {
      fetchMore({
        variables: {
          ...filters,
          offset: filters.offset + filters.limit,
        },
        updateQuery: (prev, { fetchMoreResult }) => {
          if (!fetchMoreResult) return prev;

          // Ensure no duplicates by filtering out items that already exist
          const existingIds = new Set(
            prev.feedback.feedback.map((item: Feedback) => item.id)
          );
          const newItems = fetchMoreResult.feedback.feedback.filter(
            (item: Feedback) => !existingIds.has(item.id)
          );

          return {
            feedback: {
              ...fetchMoreResult.feedback,
              feedback: [...prev.feedback.feedback, ...newItems],
            },
          };
        },
      });
      setFilters((prev) => ({ ...prev, offset: prev.offset + prev.limit }));
    }
  };

  const events: Event[] = eventsData?.events || [];
  const feedbackList: Feedback[] = data?.feedback.feedback || [];
  const totalCount = data?.feedback.totalCount || 0;
  const hasMore = data?.feedback.hasMore || false;

  if (error) {
    return (
      <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
        <p className="text-center text-red-600 font-medium">
          Error loading feedback
        </p>
        <p className="text-center text-gray-500 text-sm mt-1">
          {error.message}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-1">
          Event Feedback Stream
        </h2>
        <p className="text-sm text-gray-600">{totalCount} feedback entries</p>
      </div>

      <FilterComponent
        events={events}
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      {loading && filters.offset === 0 ? (
        <div className="space-y-4 mt-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-300 rounded w-1/4 mb-1"></div>
                    <div className="h-3 bg-gray-300 rounded w-1/3"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-300 rounded"></div>
                  <div className="h-3 bg-gray-300 rounded w-3/4"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="space-y-4 mt-6">
            {feedbackList.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 font-medium">No feedback found</p>
                <p className="text-gray-400 text-sm mt-1">
                  Try adjusting your filters or check back later
                </p>
              </div>
            ) : (
              feedbackList.map((feedback) => (
                <FeedbackItem key={feedback.id} feedback={feedback} />
              ))
            )}
          </div>

          {hasMore && (
            <div className="mt-6 text-center">
              <button
                onClick={loadMore}
                disabled={loading}
                className="px-6 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin mr-2"></div>
                    Loading...
                  </div>
                ) : (
                  "Load More"
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default FeedbackStream;
