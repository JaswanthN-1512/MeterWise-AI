import { Component, type ErrorInfo, type ReactNode } from 'react';
import { PageContainer } from '../layout/PageContainer';
import { Button } from './Button';
import { ErrorMessage } from './ErrorMessage';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Log sanitized client boundary message without exposing sensitive state
    console.error('UI boundary error:', error.message, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="py-16">
          <PageContainer>
            <ErrorMessage
              title="Something went wrong rendering this view"
              message="Reload the page or return to the Workload Builder to continue cleanly."
              action={
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => window.location.assign('/')}>
                    Return Home
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => this.setState({ hasError: false })}
                  >
                    Try Again
                  </Button>
                </div>
              }
            />
          </PageContainer>
        </div>
      );
    }

    return this.props.children;
  }
}
