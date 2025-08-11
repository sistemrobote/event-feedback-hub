import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MockedProvider } from "@apollo/client/testing";
import FeedbackForm from "./index";
import { GET_EVENTS } from "../../graphql/queries";

// Mock the Rating component to avoid SVG issues in JSDOM
vi.mock("@smastrom/react-rating", () => ({
  Rating: ({
    value,
    onChange,
    className,
  }: {
    value: number;
    onChange: (val: number) => void;
    className?: string;
  }) => (
    <div data-testid="rating-component" className={className}>
      <input
        type="range"
        min="1"
        max="5"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        data-testid="rating-input"
      />
      <span data-testid="rating-value">{value}</span>
    </div>
  ),
}));

const mockEvents = [
  { id: "1", name: "React Workshop 2024" },
  { id: "2", name: "GraphQL Conference" },
];

const mocks = [
  {
    request: {
      query: GET_EVENTS,
    },
    result: {
      data: {
        events: mockEvents,
      },
    },
  },
];

describe("FeedbackForm", () => {
  it("renders the form with all required fields", async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <FeedbackForm />
      </MockedProvider>
    );

    await waitFor(() => {
      expect(screen.getByText("Submit Your Feedback")).toBeInTheDocument();
    });

    expect(screen.getByLabelText("Select Event")).toBeInTheDocument();
    expect(screen.getByLabelText("Your Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Your Feedback")).toBeInTheDocument();
    expect(screen.getByText("Rating")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /submit feedback/i })
    ).toBeInTheDocument();
  });

  it("shows loading skeleton when events are loading", () => {
    const loadingMocks = [
      {
        request: {
          query: GET_EVENTS,
        },
        delay: 1000, // Simulate loading
      },
    ];

    render(
      <MockedProvider mocks={loadingMocks} addTypename={false}>
        <FeedbackForm />
      </MockedProvider>
    );

    expect(document.querySelector(".animate-pulse")).toBeInTheDocument();
  });

  it("populates event dropdown when data loads", async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <FeedbackForm />
      </MockedProvider>
    );

    await waitFor(() => {
      expect(
        screen.getByRole("option", { name: "React Workshop 2024" })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("option", { name: "GraphQL Conference" })
      ).toBeInTheDocument();
    });
  });

  it("updates form fields when user types", async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <FeedbackForm />
      </MockedProvider>
    );

    await waitFor(() => {
      expect(screen.getByLabelText("Your Name")).toBeInTheDocument();
    });

    const nameInput = screen.getByLabelText("Your Name");
    const feedbackTextarea = screen.getByLabelText("Your Feedback");

    fireEvent.change(nameInput, { target: { value: "John Doe" } });
    fireEvent.change(feedbackTextarea, {
      target: { value: "Great workshop!" },
    });

    expect(nameInput).toHaveValue("John Doe");
    expect(feedbackTextarea).toHaveValue("Great workshop!");
  });

  it("displays rating label correctly", async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <FeedbackForm />
      </MockedProvider>
    );

    await waitFor(() => {
      expect(screen.getByText("Submit Your Feedback")).toBeInTheDocument();
    });

    expect(screen.getByText("5 Stars")).toBeInTheDocument();
    expect(screen.getByTestId("rating-component")).toBeInTheDocument();
    expect(screen.getByTestId("rating-value")).toHaveTextContent("5");
  });
});
