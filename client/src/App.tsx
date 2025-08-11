import { ApolloProvider } from "@apollo/client";
import { ErrorBoundary } from "react-error-boundary";
import { apolloClient } from "./apollo-client";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackStream from "./components/FeedbackStream";
import ErrorFallback from "./components/ErrorFallback";

function App() {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error, errorInfo) => {
        console.error("Error caught by boundary:", error, errorInfo);
      }}
    >
      <ApolloProvider client={apolloClient}>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
          <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 shadow-sm">
            <div className="max-w-6xl mx-auto px-4 py-8 text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Event Feedback Hub
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Share your feedback on events and view others' experiences in
                real-time
              </p>
            </div>
          </header>

          <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="space-y-6">
              <FeedbackForm />
              <FeedbackStream />
            </div>
          </main>
        </div>
      </ApolloProvider>
    </ErrorBoundary>
  );
}

export default App;
