import { gql } from "@apollo/client";

export const GET_EVENTS = gql`
  query GetEvents {
    events {
      id
      name
      description
    }
  }
`;

export const GET_FEEDBACK = gql`
  query GetFeedback($eventId: ID, $rating: Int, $limit: Int, $offset: Int) {
    feedback(
      eventId: $eventId
      rating: $rating
      limit: $limit
      offset: $offset
    ) {
      feedback {
        id
        eventId
        userName
        feedbackText
        rating
        createdAt
        event {
          id
          name
        }
      }
      totalCount
      hasMore
    }
  }
`;

export const ADD_FEEDBACK = gql`
  mutation AddFeedback(
    $eventId: ID!
    $userName: String!
    $feedbackText: String!
    $rating: Int!
  ) {
    addFeedback(
      eventId: $eventId
      userName: $userName
      feedbackText: $feedbackText
      rating: $rating
    ) {
      id
      eventId
      userName
      feedbackText
      rating
      createdAt
      event {
        id
        name
      }
    }
  }
`;

export const FEEDBACK_ADDED = gql`
  subscription FeedbackAdded($eventId: ID) {
    feedbackAdded(eventId: $eventId) {
      id
      eventId
      userName
      feedbackText
      rating
      createdAt
      event {
        id
        name
      }
    }
  }
`;
