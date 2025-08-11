export interface Event {
  id: string;
  name: string;
  description?: string;
}

export interface Feedback {
  id: string;
  eventId: string;
  userName: string;
  feedbackText: string;
  rating: number;
  createdAt: string;
  event?: Event;
}

export interface FeedbackConnection {
  feedback: Feedback[];
  totalCount: number;
  hasMore: boolean;
}

export interface FeedbackFilters {
  eventId?: string;
  rating?: number;
  limit: number;
  offset: number;
}