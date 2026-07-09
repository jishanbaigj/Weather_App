import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-center text-white">
          <div className="max-w-md rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl">
            <h1 className="text-2xl font-semibold">Something went wrong.</h1>
            <p className="mt-3 text-sm text-white/70">
              The app hit an unexpected error. Please refresh and try again.
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
