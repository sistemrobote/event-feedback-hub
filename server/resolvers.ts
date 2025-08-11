import { PubSub } from "graphql-subscriptions";
import { database, Event, Feedback } from "./database";

const pubsub = new PubSub();

const FEEDBACK_ADDED = "FEEDBACK_ADDED";

export const resolvers = {
  Query: {
    events: async (): Promise<Event[]> => {
      return await database.getEvents();
    },

    feedback: async (
      _: any,
      {
        eventId,
        rating,
        limit = 10,
        offset = 0,
      }: {
        eventId?: number;
        rating?: number;
        limit?: number;
        offset?: number;
      }
    ) => {
      const feedback = await database.getFeedback(
        eventId,
        rating,
        limit,
        offset
      );
      const totalCount = await database.getFeedbackCount(eventId, rating);
      const hasMore = offset + limit < totalCount;

      return {
        feedback,
        totalCount,
        hasMore,
      };
    },
  },

  Mutation: {
    addFeedback: async (
      _: any,
      {
        eventId,
        userName,
        feedbackText,
        rating,
      }: {
        eventId: string;
        userName: string;
        feedbackText: string;
        rating: number;
      }
    ): Promise<Feedback> => {
      console.log("🚀 ~ addFeedback resolver called with:", {
        eventId,
        userName,
        feedbackText,
        rating,
      });

      if (rating < 1 || rating > 5) {
        throw new Error("Rating must be between 1 and 5");
      }

      const eventIdNum = parseInt(eventId, 10);
      if (isNaN(eventIdNum)) {
        throw new Error("Invalid eventId");
      }

      const feedback = await database.addFeedback(
        eventIdNum,
        userName,
        feedbackText,
        rating
      );
      console.log("Feedback saved to database:", feedback);

      pubsub.publish(FEEDBACK_ADDED, {
        feedbackAdded: feedback,
      });
      console.log("Published feedback to subscription");

      return feedback;
    },
  },

  Subscription: {
    feedbackAdded: {
      subscribe: (_: any, { eventId }: { eventId?: number }) => {
        if (eventId) {
          return pubsub.asyncIterator([`${FEEDBACK_ADDED}_${eventId}`]);
        }
        return pubsub.asyncIterator([FEEDBACK_ADDED]);
      },
    },
  },

  Feedback: {
    event: async (parent: Feedback): Promise<Event | null> => {
      const events = await database.getEvents();
      return events.find((event) => event.id === parent.eventId) || null;
    },
  },
};
