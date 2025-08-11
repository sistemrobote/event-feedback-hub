A Web application for sharing event feedback in real-time. Users can submit feedback on events they attended and view others' feedback with real-time updates.

Frontend (React + TypeScript)

- Feedback submission form with event selection, user name, feedback text, and 1-5 star rating
- Real-time feedback stream displaying
- Filtering options by event and rating
- Pagination support
- Responsive design

Backend (GraphQL + Apollo Server)

- GraphQL API with queries, mutations, and subscriptions
- Real-time subscriptions for live feedback updates
- SQLite database for data persistence (in-memory)

Tech Stack

- React 19, TypeScript, Apollo Client, Vite
- Node.js, Apollo Server v4, GraphQL, TypeScript
- SQLite (in-memory)
- GraphQL Subscriptions with WebSockets

Installation

Clone the repository:

git clone <repository-url>
cd event-feedback-hub

Install dependencies:

npm install

Run both server and client concurrently:

npm run dev

Start the GraphQL server:

npm run server:dev (The server will start at `http://localhost:4000/graphql`)

Start the React client:

npm run client:dev. (The client will start at `http://localhost:5173`)

Build both server and client:

npm run build

Potential improvements for a production version:

- Persistent database (PostgreSQL, MongoDB, etc.)
- User authentication and authorization
- Event management (create/edit/delete events)
- Advanced filtering (date ranges, search text)
- Improve SEO optimization
- Imtegration with Logging service like DataDogLog
