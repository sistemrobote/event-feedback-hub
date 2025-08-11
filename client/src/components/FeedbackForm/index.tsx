import React, { useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { GET_EVENTS, ADD_FEEDBACK, GET_FEEDBACK } from "../../graphql/queries";
import type { Event } from "../../types";
import Snackbar from "../Snackbar";

interface FeedbackFormProps {
  onFeedbackAdded?: () => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onFeedbackAdded }) => {
  const [formData, setFormData] = useState({
    eventId: "",
    userName: "",
    feedbackText: "",
    rating: 5,
  });

  const [snackbar, setSnackbar] = useState({
    isVisible: false,
    message: "",
  });
  const { data: eventsData, loading: eventsLoading } = useQuery(GET_EVENTS);
  const events: Event[] = eventsData?.events || [];
  const [addFeedback, { loading: addingFeedback }] = useMutation(ADD_FEEDBACK, {
    refetchQueries: [GET_FEEDBACK],
    onCompleted: () => {
      setFormData({
        eventId: "",
        userName: "",
        feedbackText: "",
        rating: 5,
      });
      onFeedbackAdded?.();
    },
    onError: (error) => {
      // TODO: Integrate with logging service and send errors to it.
      console.log(" ~ error>>", error);
      setSnackbar({
        isVisible: true,
        message:
          "Oops.., something happened. Please try again. If error continues, please reach out to us by phone number 000-000-0000",
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.eventId ||
      !formData.userName.trim() ||
      !formData.feedbackText.trim()
    ) {
      setSnackbar({
        isVisible: true,
        message: "Please fill in all fields",
      });
      return;
    }

    await addFeedback({
      variables: {
        eventId: formData.eventId,
        userName: formData.userName.trim(),
        feedbackText: formData.feedbackText.trim(),
        rating: formData.rating,
      },
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "rating" ? parseInt(value) : value,
    }));
  };

  if (eventsLoading) {
    return (
      <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded-lg mb-4"></div>
          <div className="space-y-4">
            <div className="h-12 bg-gray-200 rounded-lg"></div>
            <div className="h-12 bg-gray-200 rounded-lg"></div>
            <div className="h-24 bg-gray-200 rounded-lg"></div>
            <div className="h-12 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Submit Your Feedback
        </h2>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="eventId"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Select Event
            </label>
            <select
              id="eventId"
              name="eventId"
              value={formData.eventId}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              <option value="">Choose an event...</option>
              {events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="userName"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Your Name
            </label>
            <input
              type="text"
              id="userName"
              name="userName"
              value={formData.userName}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="feedbackText"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Your Feedback
          </label>
          <textarea
            id="feedbackText"
            name="feedbackText"
            value={formData.feedbackText}
            onChange={handleChange}
            placeholder="Share your thoughts about the event..."
            rows={4}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rating
          </label>
          <div className="flex items-center space-x-2">
            <Rating
              value={formData.rating}
              onChange={(value: number) =>
                setFormData((prev) => ({ ...prev, rating: value }))
              }
              className="max-w-32"
            />
            <span className="text-sm text-gray-600">
              {formData.rating} Star{formData.rating !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={addingFeedback}
          className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          {addingFeedback ? (
            <div className="flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2"></div>
              Submitting...
            </div>
          ) : (
            "Submit Feedback"
          )}
        </button>

        <Snackbar
          message={snackbar.message}
          isVisible={snackbar.isVisible}
          onClose={() => setSnackbar({ isVisible: false, message: "" })}
        />
      </form>
    </div>
  );
};

export default FeedbackForm;
