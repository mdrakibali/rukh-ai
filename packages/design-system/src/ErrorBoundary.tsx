import React from "react";

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
  message?: string;
};

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message,
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error("Frontend render error", error, info.componentStack);
    } else {
      console.error("Frontend render error", error.name);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="p-6 bg-background font-sans text-foreground">
          <h1>Rukh Editor encountered an unexpected error</h1>
          <p className="text-muted-foreground">
            Reload the page to recover. If this repeats, contact support with
            the time of the error.
          </p>
          <button
            type="button"
            className="mt-3 px-4 py-2 rounded-lg border border-border bg-card text-foreground"
            onClick={() => window.location.reload()}
          >
            Reload
          </button>
          {import.meta.env.DEV && this.state.message ? (
            <pre className="mt-4 whitespace-pre-wrap text-destructive">
              {this.state.message}
            </pre>
          ) : null}
        </main>
      );
    }

    return this.props.children;
  }
}
