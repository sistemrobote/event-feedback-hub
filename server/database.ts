import sqlite3 from "sqlite3";
import { promisify } from "util";

interface DbRunResult {
  lastID?: number;
  changes?: number;
}

interface DbGetResult {
  [key: string]: any;
}

interface DbAllResult {
  [key: string]: any;
}

export interface Event {
  id: number;
  name: string;
  description: string;
}

export interface Feedback {
  id: number;
  eventId: number;
  userName: string;
  feedbackText: string;
  rating: number;
  createdAt: string;
}

class Database {
  private db: sqlite3.Database;

  constructor() {
    this.db = new sqlite3.Database(":memory:");
    this.init();
  }

  private async init() {
    const run = promisify(this.db.run.bind(this.db)) as (
      sql: string,
      params?: any[]
    ) => Promise<DbRunResult>;

    await run(`
      CREATE TABLE events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT
      )
    `);

    await run(`
      CREATE TABLE feedback (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        eventId INTEGER NOT NULL,
        userName TEXT NOT NULL,
        feedbackText TEXT NOT NULL,
        rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (eventId) REFERENCES events (id)
      )
    `);

    await this.seedData();
  }

  private async seedData() {
    const run = promisify(this.db.run.bind(this.db)) as (
      sql: string,
      params?: any[]
    ) => Promise<DbRunResult>;

    const events = [
      {
        name: "React Workshop 2024",
        description: "Advanced React patterns and hooks",
      },
      {
        name: "GraphQL Conference",
        description: "Latest trends in GraphQL development",
      },
      {
        name: "TypeScript Masterclass",
        description: "Deep dive into TypeScript features",
      },
      {
        name: "Web Performance Webinar",
        description: "Optimizing web applications for speed",
      },
    ];

    for (const event of events) {
      await run("INSERT INTO events (name, description) VALUES (?, ?)", [
        event.name,
        event.description,
      ]);
    }

    const sampleFeedback = [
      {
        eventId: 0,
        userName: "Alice",
        feedbackText: "Great workshop! Learned a lot about React hooks.",
        rating: 5,
      },
      {
        eventId: 1,
        userName: "Bob",
        feedbackText: "Very informative, could use more practical examples.",
        rating: 4,
      },
      {
        eventId: 2,
        userName: "Charlie",
        feedbackText: "Excellent speakers and content.",
        rating: 5,
      },
      {
        eventId: 3,
        userName: "Diana",
        feedbackText: "Good introduction to TypeScript, well structured.",
        rating: 4,
      },
    ];

    for (const feedback of sampleFeedback) {
      await run(
        "INSERT INTO feedback (eventId, userName, feedbackText, rating) VALUES (?, ?, ?, ?)",
        [
          feedback.eventId,
          feedback.userName,
          feedback.feedbackText,
          feedback.rating,
        ]
      );
    }
  }

  async getEvents(): Promise<Event[]> {
    const all = promisify(this.db.all.bind(this.db)) as (
      sql: string,
      params?: any[]
    ) => Promise<DbAllResult[]>;
    const results = await all("SELECT * FROM events ORDER BY name");
    return results as Event[];
  }

  async getFeedback(
    eventId?: number,
    rating?: number,
    limit?: number,
    offset?: number
  ): Promise<Feedback[]> {
    const all = promisify(this.db.all.bind(this.db)) as (
      sql: string,
      params?: any[]
    ) => Promise<DbAllResult[]>;
    let query = "SELECT * FROM feedback";
    const params: any[] = [];

    const conditions = [];
    if (eventId) {
      conditions.push("eventId = ?");
      params.push(eventId);
    }
    if (rating) {
      conditions.push("rating = ?");
      params.push(rating);
    }

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    query += " ORDER BY createdAt DESC";

    if (limit) {
      query += " LIMIT ?";
      params.push(limit);
      if (offset) {
        query += " OFFSET ?";
        params.push(offset);
      }
    }

    const results = await all(query, params);
    return results as Feedback[];
  }

  async addFeedback(
    eventId: number,
    userName: string,
    feedbackText: string,
    rating: number
  ): Promise<Feedback> {
    return new Promise((resolve, reject) => {
      const db = this.db;
      db.run(
        "INSERT INTO feedback (eventId, userName, feedbackText, rating) VALUES (?, ?, ?, ?)",
        [eventId, userName, feedbackText, rating],
        function (err: Error | null) {
          if (err) {
            console.error("Database insert error:", err);
            reject(err);
            return;
          }

          const lastID = (this as any).lastID;
          console.log("Insert successful, lastID:", lastID);

          db.get(
            "SELECT * FROM feedback WHERE id = ?",
            [lastID],
            (err: Error | null, row: any) => {
              if (err) {
                console.error("Database select error:", err);
                reject(err);
                return;
              }
              console.log("Retrieved feedback:", row);
              resolve(row as Feedback);
            }
          );
        }
      );
    });
  }

  async getFeedbackCount(eventId?: number, rating?: number): Promise<number> {
    const get = promisify(this.db.get.bind(this.db)) as (
      sql: string,
      params?: any[]
    ) => Promise<DbGetResult>;
    let query = "SELECT COUNT(*) as count FROM feedback";
    const params: any[] = [];

    const conditions = [];
    if (eventId) {
      conditions.push("eventId = ?");
      params.push(eventId);
    }
    if (rating) {
      conditions.push("rating = ?");
      params.push(rating);
    }

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    const result = await get(query, params);
    return result.count as number;
  }
}

export const database = new Database();
