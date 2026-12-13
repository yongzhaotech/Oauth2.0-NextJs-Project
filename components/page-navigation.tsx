"use client";

import { useT } from "next-i18next/client";
import { useTransition } from "@/utils/federation";

type NavigationProps = {
    pageSize: number;
    setPageSize: (size: number) => void;
    pageNumber: number;
    setPageNumber: (page: number) => void;
    pages: string[];
    refresh?: () => void;
};

export const Navigation = ({
    pageSize,
    setPageSize,
    pageNumber,
    setPageNumber,
    pages,
    refresh,
}: NavigationProps) => {
    const { t } = useT("common");
    const [isPending, startTransition] = useTransition();

    return (
        <nav className="flex justify-center gap-1 mb-4 flex-wrap">
            {refresh && (
                <button
                    onClick={() => startTransition(() => refresh())}
                    className={`rounded border px-2 py-1 ${isPending ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    disabled={isPending}
                >
                    {isPending ? t("refreshing") : t("refresh")}
                </button>
            )}
            <select
                value={pageSize}
                onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setPageNumber(1);
                }}
                className="rounded border px-2 py-1 cursor-pointer"
            >
                {[5, 10, 15, 20, 25].map((size) => (
                    <option key={size} value={size}>
                        {t("pageSize", { size })}
                    </option>
                ))}
            </select>
            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => setPageNumber(Number(page))}
                    className={`rounded border px-2 py-1 ${pageNumber === Number(page) ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    disabled={pageNumber === Number(page)}
                >
                    {page}
                </button>
            ))}
        </nav>
    );
};

export default Navigation;
