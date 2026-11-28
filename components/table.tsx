"use client";

import Link from "next/link";
import { Ad, User, Column } from "@/types";

type TableProps<T = Ad | User> = {
    columns: Column<T>[];
    data: T[];
    sortData: (field: keyof T) => void;
    clientSearch?: {
        search: (value: string) => void;
        value: string;
        filterText: string;
    };
    order: {
        key: keyof T | null;
        ascending: boolean;
    };
};

const Header = <T,>({
    column,
    sortData,
    order: { key, ascending },
}: {
    column: Column<T>;
    sortData: (field: keyof T) => void;
    order: {
        key: keyof T | null;
        ascending: boolean;
    };
}) => {
    if (column.sortable) {
        return (
            <th
                key={String(column.field)}
                className="cursor-pointer underline border border-gray-300 px-2 py-2 text-left"
                onClick={() => sortData(column.field)}
            >
                {column.title}
                {key === column.field && (ascending ? "▲" : "▼")}
            </th>
        );
    }
    return (
        <th
            key={String(column.field)}
            className="border border-gray-300 px-2 py-2 text-left"
        >
            {column.title}
        </th>
    );
};

export const Table = <T,>({
    columns,
    data,
    sortData,
    clientSearch,
    order,
}: TableProps<T>) => {
    return (
        <>
            {clientSearch && (
                <div className="mb-4">
                    <input
                        type="text"
                        name="filter"
                        placeholder={clientSearch.filterText}
                        value={clientSearch.value}
                        className="border border-gray-300 px-2 py-1"
                        onChange={(e) => clientSearch.search(e.target.value)}
                    />
                </div>
            )}
            <table className="w-full border-collapse border border-gray-300">
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <Header
                                key={String(column.field)}
                                column={column}
                                sortData={sortData}
                                order={order}
                            />
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            {columns.map((column) => (
                                <td
                                    key={String(column.field)}
                                    className="border border-gray-300 px-2 py-2"
                                >
                                    {column.href ? (
                                        <Link
                                            href={column.href(row)}
                                            className="text-blue-700 underline"
                                        >
                                            {String(row[column.field] ?? "")}
                                        </Link>
                                    ) : (
                                        String(row[column.field] ?? "")
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};
