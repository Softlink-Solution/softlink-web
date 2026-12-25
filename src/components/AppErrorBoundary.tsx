import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  error: Error | null
  stack: string
}

/** App-level safety net: catches any render/lifecycle crash, logs it, and shows the error instead of a blank page. */
export class AppErrorBoundary extends Component<Props, State> {
  state: State = { error: null, stack: '' }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App crashed:', error, info.componentStack)
    this.setState({ stack: info.componentStack ?? '' })
  }

  render() {
    const { error, stack } = this.state
    if (!error) return this.props.children

    return (
      <div className="flex min-h-screen items-center justify-center bg-paper px-6 dark:bg-[#06182B]">
        <div className="w-full max-w-lg rounded-3xl border border-ink/15 bg-white p-8 shadow-card dark:border-mint-500/25 dark:bg-white/[0.04]">
          <p className="text-xs font-semibold uppercase tracking-widest text-mint-600 dark:text-mint-400">
            Something went wrong
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold text-ink dark:text-white">
            The page hit an unexpected error
          </h1>
          <p className="mt-3 break-words rounded-xl bg-black/5 p-3 font-mono text-xs text-red-600 dark:bg-white/5 dark:text-red-400">
            {error.name}: {error.message}
          </p>
          {stack && (
            <details className="mt-3">
              <summary className="cursor-pointer text-xs font-medium text-slate-500 dark:text-slate-400">
                Component stack
              </summary>
              <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl bg-black/5 p-3 font-mono text-[11px] text-slate-600 dark:bg-white/5 dark:text-slate-400">
                {stack}
              </pre>
            </details>
          )}
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-primary mt-6 !px-5 !py-2.5 !text-sm"
          >
            Reload page
          </button>
        </div>
      </div>
    )
  }
}
