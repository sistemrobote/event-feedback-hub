import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import FeedbackItem from "./index";
import type { Feedback } from "../../types";

// Mock the Rating component to avoid SVG issues in JSDOM
vi.mock("@smastrom/react-rating", () => ({
  Rating: ({ value, readOnly, className }: { value: number; readOnly?: boolean; className?: string }) => (
    <div data-testid="rating-component" className={className}>
      <span data-testid="rating-value">{value}</span>
      {readOnly && <span data-testid="rating-readonly">read-only</span>}
    </div>
  ),
}));

const mockFeedback: Feedback = {
  id: "1",
  eventId: "1",
  userName: "John Doe",
  feedbackText: "This was an amazing event! Really enjoyed the speakers.",
  rating: 4,
  createdAt: "2024-08-08T10:30:00Z",
  event: {
    id: "1",
    name: "React Workshop 2024",
  },
};

describe("FeedbackItem", () => {
  it("renders feedback information correctly", () => {
    render(<FeedbackItem feedback={mockFeedback} />);

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("React Workshop 2024")).toBeInTheDocument();
    expect(
      screen.getByText(
        "This was an amazing event! Really enjoyed the speakers."
      )
    ).toBeInTheDocument();
  });

  it("displays user avatar with first letter of name", () => {
    render(<FeedbackItem feedback={mockFeedback} />);

    expect(screen.getByText("J")).toBeInTheDocument();
  });

  it("renders rating section", () => {
    render(<FeedbackItem feedback={mockFeedback} />);

    // Check if the rating component is rendered
    expect(screen.getByTestId("rating-component")).toBeInTheDocument();
    expect(screen.getByTestId("rating-value")).toHaveTextContent("4");
    expect(screen.getByTestId("rating-readonly")).toBeInTheDocument();
  });
});
