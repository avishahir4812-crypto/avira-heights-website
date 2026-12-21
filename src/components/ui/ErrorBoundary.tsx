import { Component, type ErrorInfo, type ReactNode } from "react";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Avira Heights experience error", error, info);
  }

  private refresh = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="grid min-h-[100dvh] place-items-center bg-[#0D1512] px-6 text-[#F5F1E9]">
        <div className="max-w-md text-center">
          <span className="mx-auto block h-px w-12 bg-[#C1A274]" />
          <h1 className="mt-6 font-display text-3xl font-light">
            A moment interrupted
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#F5F1E9]/60">
            We could not complete this part of the experience.
          </p>
          <button
            type="button"
            onClick={this.refresh}
            className="mt-7 bg-[#C1A274] px-6 py-3 text-[10px] font-semibold tracking-[0.18em] text-[#0D1512] uppercase"
          >
            Refresh Experience
          </button>
        </div>
      </main>
    );
  }
}
