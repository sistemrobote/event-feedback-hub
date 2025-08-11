import { gql } from "graphql-tag";

export const typeDefs = gql`
  type Event {
    id: ID!
    name: String!
    description: String
  }

  type Feedback {
    id: ID!
    eventId: ID!
    userName: String!
    feedbackText: String!
    rating: Int!
    createdAt: String!
    event: Event
  }

  type FeedbackConnection {
    feedback: [Feedback!]!
    totalCount: Int!
    hasMore: Boolean!
  }

  type Query {
    events: [Event!]!
    feedback(
      eventId: ID
      rating: Int
      limit: Int = 10
      offset: Int = 0
    ): FeedbackConnection!
  }

  type Mutation {
    addFeedback(
      eventId: ID!
      userName: String!
      feedbackText: String!
      rating: Int!
    ): Feedback!
  }

  type Subscription {
    feedbackAdded(eventId: ID): Feedback!
  }
`;
