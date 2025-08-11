import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ErrorFallback from "./index";

const mockError = new Error("Something went wrong!");
const mockResetErrorBoundary = vi.fn();

describe("ErrorFallback", () => {
  it("renders error message and title", () => {
    render(
      <ErrorFallback
        error={mockError}
        resetErrorBoundary={mockResetErrorBoundary}
      />
    );

    expect(screen.getByText("Oops! Something went wrong")).toBeInTheDocument();
    expect(
      screen.getByText(
        "We're sorry, but something unexpected happened. Please try refreshing the page."
      )
    ).toBeInTheDocument();
  });

  it("renders try again button", () => {
    render(
      <ErrorFallback
        error={mockError}
        resetErrorBoundary={mockResetErrorBoundary}
      />
    );

    const tryAgainButton = screen.getByRole("button", { name: /try again/i });
    expect(tryAgainButton).toBeInTheDocument();
    expect(tryAgainButton).toHaveClass(
      "bg-gradient-to-r",
      "from-blue-500",
      "to-blue-600",
      "text-white"
    );
  });

  it("calls resetErrorBoundary when try again button is clicked", () => {
    render(
      <ErrorFallback
        error={mockError}
        resetErrorBoundary={mockResetErrorBoundary}
      />
    );

    const tryAgainButton = screen.getByRole("button", { name: /try again/i });
    fireEvent.click(tryAgainButton);

    expect(mockResetErrorBoundary).toHaveBeenCalledTimes(1);
  });
});
