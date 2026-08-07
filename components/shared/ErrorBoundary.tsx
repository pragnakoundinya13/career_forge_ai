"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("[ErrorBoundary caught an error]:", error, errorInfo);
  }

  public handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center">
          <AlertTriangle className="size-8 text-destructive" />
          <h3 className="mt-2 text-label-lg font-bold text-on-surface">
            {this.props.fallbackTitle || "Component Error"}
          </h3>
          <p className="mt-1 max-w-md text-body-sm text-on-surface-variant">
            {this.state.error?.message || "An unexpected rendering error occurred in this section."}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={this.handleReset}
            className="mt-4"
          >
            <RefreshCw className="size-4" />
            Reload Section
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
