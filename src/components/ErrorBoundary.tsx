import { Component, type ErrorInfo, type ReactNode } from 'react'

type ErrorBoundaryProps = {
  children: ReactNode
}

type ErrorBoundaryState = {
  hasError: boolean
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unexpected error:', error, info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-page px-4 text-center">
        <h1 className="text-h4 font-bold text-primary">حدث خطأ غير متوقع</h1>
        <p className="text-body-s font-medium text-gray">
          نعتذر عن ذلك. حاول إعادة تحميل الصفحة، وإن تكرر الخطأ تواصل مع الدعم.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-2 flex h-12 items-center rounded-fig-s bg-secondary px-6 text-button font-bold text-white transition-opacity hover:opacity-90"
        >
          إعادة تحميل الصفحة
        </button>
      </div>
    )
  }
}

export default ErrorBoundary