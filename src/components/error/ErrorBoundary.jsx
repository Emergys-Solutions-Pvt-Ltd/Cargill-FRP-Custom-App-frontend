import React from "react";
import { LanguageContext } from "../../context/LanguageContext";

/** Shows a fallback screen instead of a blank page when a component throws while rendering. */
class ErrorBoundary extends React.Component {
  static contextType = LanguageContext;

  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("[ErrorBoundary caught an error]:", error, errorInfo);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    const { t } = this.context;
    return (
      <div className="flex flex-col items-center justify-center h-screen w-screen bg-background p-6 text-center">
        <div className="bg-card border border-destructive/30 rounded-lg p-8 max-w-md shadow-md">
          <h2 className="text-xl font-bold text-destructive mb-2">{t("somethingWentWrong")}</h2>
          <p className="text-sm text-muted-foreground mb-4">{t("unexpectedErrorMessage")}</p>
          <p className="text-xs text-destructive font-mono bg-destructive/10 p-2 rounded mb-6 text-left overflow-x-auto max-h-32">
            {this.state.error?.toString()}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            {t("reloadPage")}
          </button>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
