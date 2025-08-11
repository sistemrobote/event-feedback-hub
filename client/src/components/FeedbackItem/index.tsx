import React from "react";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import type { Feedback } from "../../types";

interface FeedbackItemProps {
  feedback: Feedback;
}

const FeedbackItem: React.FC<FeedbackItemProps> = ({ feedback }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="bg-gray-50 rounded-lg p-3 sm:p-4 border border-gray-200 hover:shadow-md transition-shadow duration-200">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 space-y-2 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-blue-600 font-medium text-sm">
              {feedback.userName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-gray-900 truncate">
              {feedback.userName}
            </p>
            <p className="text-sm text-gray-500 truncate">
              {feedback.event?.name}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between sm:flex-col sm:items-end sm:text-right">
          <div className="flex items-center space-x-1 mb-0 sm:mb-1">
            <Rating value={feedback.rating} readOnly className="max-w-20" />
          </div>
          <p className="text-xs text-gray-500 whitespace-nowrap">
            {formatDate(feedback.createdAt)}
          </p>
        </div>
      </div>
      <p className="text-gray-700 leading-relaxed">{feedback.feedbackText}</p>
    </div>
  );
};

export default FeedbackItem;
