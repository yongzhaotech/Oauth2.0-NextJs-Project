"use client";
import { useT } from "next-i18next/client";
import {
    ErrorBoundary as ReactErrorBoundary,
    FallbackProps,
} from "react-error-boundary";
import { Suspense } from "react";

const ErrorFallback = ({ error, resetErrorBoundary }: FallbackProps) => {
    const { t } = useT("common");
    const errorMessage = error instanceof Error ? error.message : String(error);

    return (
        <div
            role="alert"
            className="p-4 border border-red-300 rounded bg-red-50"
        >
            <h3 className="font-bold text-red-800">
                {t("somethingWentWrong")}
            </h3>
            <p className="text-sm text-red-700">{errorMessage}</p>
            <button
                onClick={resetErrorBoundary}
                className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm"
            >
                {t("retry")}
            </button>
        </div>
    );
};

export const SuspenseWithErrorBoundary = ({
    children,
    suspenseFallbackMessage,
}: {
    children: React.ReactNode;
    suspenseFallbackMessage?: string;
}) => {
    const { t } = useT("common");
    const suspenseFallback = suspenseFallbackMessage ?? t("loadingResource");
    return (
        <ReactErrorBoundary FallbackComponent={ErrorFallback}>
            <Suspense fallback={<p>{suspenseFallback}</p>}>{children}</Suspense>
        </ReactErrorBoundary>
    );
};
