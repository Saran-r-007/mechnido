import { Component } from "react";

// Keeps one failed section from blanking the whole site. React re-throws
// render/effect errors to the nearest boundary, so without this a single
// component failure unmounts every page.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: (error && error.message) || "Unexpected error" };
  }

  componentDidCatch(error, info) {
    console.error("MECHNIDO render error:", error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleReset = () => {
    this.setState({ hasError: false, message: "" });
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="app-error" role="alert">
        <p className="app-error__eyebrow">MECHNIDO</p>
        <p className="app-error__title">This section could not be displayed.</p>
        <p className="app-error__message">{this.state.message}</p>
        <div className="app-error__actions">
          <button type="button" className="app-error__button" onClick={this.handleReset}>
            Try again
          </button>
          <button type="button" className="app-error__button app-error__button--ghost" onClick={this.handleReload}>
            Reload page
          </button>
        </div>
      </div>
    );
  }
}
