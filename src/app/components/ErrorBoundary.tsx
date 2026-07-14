import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Logged for local/dev visibility. Wire this into a monitoring service
    // (e.g. Sentry) before launch if that becomes available.
    console.error("Otofe Grill: unexpected UI error", error, errorInfo);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.assign("/");
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#9C6D35]">Something Went Wrong</p>
        <h1 className="mt-4 text-3xl sm:text-4xl">This page hit an unexpected snag</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground">
          Please try again, or return to the homepage. If the problem continues, reach out on WhatsApp or email so
          we can help directly.
        </p>
        <button
          onClick={this.handleReload}
          className="mt-8 min-h-12 cursor-pointer bg-[#12100E] px-7 py-3 text-xs uppercase tracking-[0.14em] text-[#F7EFE4] hover:bg-[#C58B42] hover:text-[#12100E]"
        >
          Return Home
        </button>
      </div>
    );
  }
}
