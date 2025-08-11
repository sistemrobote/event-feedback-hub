import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MockedProvider } from "@apollo/client/testing";
import FeedbackStream from "./index";
import {
  GET_FEEDBACK,
  GET_EVENTS,
  FEEDBACK_ADDED,
} from "../../graphql/queries";

const mockEvents = [
  { id: "1", name: "React Workshop 2024" },
  { id: "2", name: "GraphQL Conference" },
];

const mockFeedback = [
  {
    id: "1",
    userName: "John Doe",
    feedbackText: "Great workshop!",
    rating: 5,
    createdAt: "2024-08-08T10:30:00Z",
    event: { id: "1", name: "React Workshop 2024" },
  },
  {
    id: "2",
    userName: "Jane Smith",
    feedbackText: "Very informative session.",
    rating: 4,
    createdAt: "2024-08-08T11:15:00Z",
    event: { id: "1", name: "React Workshop 2024" },
  },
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
  {
    request: {
      query: GET_FEEDBACK,
      variables: { limit: 10, offset: 0 },
    },
    result: {
      data: {
        feedback: {
          feedback: mockFeedback,
          totalCount: 2,
          hasMore: false,
        },
      },
    },
  },
  {
    request: {
      query: FEEDBACK_ADDED,
      variables: { eventId: undefined },
    },
    result: {
      data: {
        feedbackAdded: mockFeedback[0],
      },
    },
  },
];

describe("FeedbackStream", () => {
  it("renders filter component", () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <FeedbackStream />
      </MockedProvider>
    );

    expect(screen.getByText("Filter Feedback")).toBeInTheDocument();
  });

  it("displays loading skeleton when data is loading", () => {
    const loadingMocks = [
      {
        request: {
          query: GET_EVENTS,
        },
        delay: 1000,
      },
      {
        request: {
          query: GET_FEEDBACK,
          variables: { limit: 10, offset: 0 },
        },
        delay: 1000,
      },
    ];

    render(
      <MockedProvider mocks={loadingMocks} addTypename={false}>
        <FeedbackStream />
      </MockedProvider>
    );

    expect(document.querySelector(".animate-pulse")).toBeInTheDocument();
  });

  it('shows "no feedback found" when no feedback exists', async () => {
    const emptyMocks = [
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
      {
        request: {
          query: GET_FEEDBACK,
          variables: { limit: 10, offset: 0 },
        },
        result: {
          data: {
            feedback: {
              feedback: [],
              totalCount: 0,
              hasMore: false,
            },
          },
        },
      },
    ];

    render(
      <MockedProvider mocks={emptyMocks} addTypename={false}>
        <FeedbackStream />
      </MockedProvider>
    );

    await expect(
      screen.findByText("No feedback found")
    ).resolves.toBeInTheDocument();
    expect(
      screen.getByText("Try adjusting your filters or check back later")
    ).toBeInTheDocument();
  });

  it("displays error message when query fails", async () => {
    const errorMocks = [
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
      {
        request: {
          query: GET_FEEDBACK,
          variables: { limit: 10, offset: 0 },
        },
        error: new Error("Network error"),
      },
    ];

    render(
      <MockedProvider mocks={errorMocks} addTypename={false}>
        <FeedbackStream />
      </MockedProvider>
    );

    await expect(
      screen.findByText("Error loading feedback")
    ).resolves.toBeInTheDocument();
    expect(screen.getByText("Network error")).toBeInTheDocument();
  });
});
