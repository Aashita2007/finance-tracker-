import React from 'react';

/**
 * Catches unexpected runtime errors in the React tree so users never see a silent white screen.
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  handleResetData = () => {
    try {
      Object.keys(localStorage)
        .filter((key) => key.startsWith('fintrack_'))
        .forEach((key) => localStorage.removeItem(key));
    } catch {
      // Ignore storage access errors
    }
    window.location.hash = '#/';
    window.location.reload();
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#161E26] text-[#FFFFFF] p-6">
          <div className="max-w-md w-full bg-[#202B36] border border-[#6C7A89]/40 rounded-2xl p-8 shadow-2xl text-center space-y-4">
            <h1 className="text-xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
              Something went wrong
            </h1>
            <p className="text-sm text-[#94A3B8]">
              {this.state.error?.message || 'An unexpected rendering error occurred.'}
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="px-4 py-2 rounded-xl bg-[#2A3744] border border-[#FFFFFF]/35 text-[#FFFFFF] text-sm font-semibold hover:opacity-90 cursor-pointer"
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleResetData}
                className="px-4 py-2 rounded-xl border border-[#6C7A89]/50 text-[#FFFFFF] text-sm font-semibold hover:bg-[#18212A] cursor-pointer"
              >
                Reset Local Data
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
