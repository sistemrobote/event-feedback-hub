import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import FeedbackFilters from "./index";
import type { Event, FeedbackFilters as FiltersType } from "../../types";

const mockEvents: Event[] = [
  { id: "1", name: "React Workshop 2024" },
  { id: "2", name: "GraphQL Conference" },
  { id: "3", name: "Vue.js Meetup" },
];

const mockFilters: FiltersType = {
  limit: 10,
  offset: 0,
};

describe("FeedbackFilters", () => {
  it("renders filter section with title", () => {
    const mockOnFilterChange = vi.fn();

    render(
      <FeedbackFilters
        events={mockEvents}
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
      />
    );

    expect(screen.getByText("Filter Feedback")).toBeInTheDocument();
    expect(screen.getByText("Filter by Event")).toBeInTheDocument();
    expect(screen.getByText("Filter by Rating")).toBeInTheDocument();
  });

  it("renders event filter dropdown with all events", () => {
    const mockOnFilterChange = vi.fn();

    render(
      <FeedbackFilters
        events={mockEvents}
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
      />
    );

    const eventSelect = screen.getByLabelText("Filter by Event");
    expect(eventSelect).toBeInTheDocument();

    expect(
      screen.getByRole("option", { name: "All Events" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "React Workshop 2024" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "GraphQL Conference" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Vue.js Meetup" })
    ).toBeInTheDocument();
  });
  it("calls onFilterChange when event filter changes", () => {
    const mockOnFilterChange = vi.fn();

    render(
      <FeedbackFilters
        events={mockEvents}
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
      />
    );

    const eventSelect = screen.getByLabelText("Filter by Event");
    fireEvent.change(eventSelect, { target: { value: "1" } });

    expect(mockOnFilterChange).toHaveBeenCalledWith({ eventId: "1" });
  });

  it("calls onFilterChange when rating filter changes", () => {
    const mockOnFilterChange = vi.fn();

    render(
      <FeedbackFilters
        events={mockEvents}
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
      />
    );

    const ratingSelect = screen.getByLabelText("Filter by Rating");
    fireEvent.change(ratingSelect, { target: { value: "4" } });

    expect(mockOnFilterChange).toHaveBeenCalledWith({ rating: 4 });
  });

  it('calls onFilterChange with undefined when selecting "All Events"', () => {
    const mockOnFilterChange = vi.fn();
    const filtersWithEvent = { ...mockFilters, eventId: "1" };

    render(
      <FeedbackFilters
        events={mockEvents}
        filters={filtersWithEvent}
        onFilterChange={mockOnFilterChange}
      />
    );

    const eventSelect = screen.getByLabelText("Filter by Event");
    fireEvent.change(eventSelect, { target: { value: "" } });

    expect(mockOnFilterChange).toHaveBeenCalledWith({ eventId: undefined });
  });

  it('calls onFilterChange with undefined when selecting "All Ratings"', () => {
    const mockOnFilterChange = vi.fn();
    const filtersWithRating = { ...mockFilters, rating: 5 };

    render(
      <FeedbackFilters
        events={mockEvents}
        filters={filtersWithRating}
        onFilterChange={mockOnFilterChange}
      />
    );

    const ratingSelect = screen.getByLabelText("Filter by Rating");
    fireEvent.change(ratingSelect, { target: { value: "" } });

    expect(mockOnFilterChange).toHaveBeenCalledWith({ rating: undefined });
  });

  it("clears all filters when clear button is clicked", () => {
    const mockOnFilterChange = vi.fn();
    const filtersWithValues = { ...mockFilters, eventId: "1", rating: 5 };

    render(
      <FeedbackFilters
        events={mockEvents}
        filters={filtersWithValues}
        onFilterChange={mockOnFilterChange}
      />
    );

    const clearButton = screen.getByText("Clear Filters");
    fireEvent.click(clearButton);

    expect(mockOnFilterChange).toHaveBeenCalledWith({
      eventId: undefined,
      rating: undefined,
    });
  });
});
