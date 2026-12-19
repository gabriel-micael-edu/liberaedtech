import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  readonly children: ReactNode;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public override state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public override componentDidCatch(_error: Error, _errorInfo: ErrorInfo): void {
    // Erro tratado com interface amigável sem expor detalhes técnicos ao visitante.
  }

  private readonly handleReload = (): void => {
    window.location.reload();
  };

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="site-container section-spacing flex min-h-screen items-center justify-center">
          <div className="surface-card flex max-w-lg flex-col items-center gap-4 p-8 text-center">
            <h2>Algo saiu do esperado</h2>
            <p className="text-muted">
              Não foi possível exibir esta página agora. Recarregue para voltar ao início com segurança.
            </p>
            <button type="button" onClick={this.handleReload} className="btn-primary">
              <RefreshCw size={18} aria-hidden="true" />
              Recarregar página
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
