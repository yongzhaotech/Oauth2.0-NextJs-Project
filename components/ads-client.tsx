"use client";

import type { AdSummary } from "@/utils/http";
import { useEffect, useState } from "@/utils/federation";
import { usePage } from "@/hooks/page-hook";
import { Navigation } from "./remote-navigation";
import { Ad, Column } from "@/types";
import "../app/globals.css";

type ListProps = {
    ads: AdSummary[];
};

type TableProps<T = Ad> = {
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

const columns: Column<Ad>[] = [
    {
        field: "id",
        title: "ID",
    },
    {
        field: "name",
        title: "Name",
        sortable: true,
        href: (row: Ad) => `${process.env.NEXT_PUBLIC_BASE_URL}/ads/adDetail/${row.id}`,
    },
    {
        field: "address",
        title: "Address",
    },
    {
        field: "create_time",
        title: "Create Time",
        sortable: true,
    },
    {
        field: "price",
        title: "Price",
        sortable: true,
    },
    {
        field: "contact_email",
        title: "Contact Email",
        sortable: true,
    },
    {
        field: "contact_phone",
        title: "Contact Phone",
        sortable: true,
    }
];

const Header = ({ nums }: { nums: number }) => {
    if (nums === 0) return "No ads available";
    return `Showing ${nums} pages`;
};

const TableHeader = <T,>({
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

const Table = <T,>({
    columns,
    data,
    sortData,
    clientSearch,
    order,
}: TableProps<T>) => {
    return (
        <>
            {clientSearch && (
                <input
                    type="text"
                    name="filter"
                    placeholder={clientSearch.filterText}
                    value={clientSearch.value}
                    className="border border-gray-300 px-2 py-1 mb-2"
                    onChange={(e) => clientSearch.search(e.target.value)}
                />
            )}
            <table className="w-full border-collapse border border-gray-300 mt-2">
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <TableHeader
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
                                        <a
                                            href={column.href(row)}
                                            className="text-blue-700 underline"
                                        >
                                            {String(row[column.field] ?? "")}
                                        </a>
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

export const AdList = ({ ads: list }: ListProps) => {
    const {
        data: ads,
        pages,
        pageNumber,
        setPageNumber,
        pageSize,
        setPageSize,
        sortData,
        order,
        clientSearch,
    } = usePage(list, "ads", "name");

    return (
        <div id="nextjs-ads-list">
            <h3 className="mb-4 text-xl font-semibold">
                <Header nums={pages.length} />
            </h3>
            <Navigation
                pageNumber={pageNumber}
                setPageNumber={setPageNumber}
                pageSize={pageSize}
                setPageSize={setPageSize}
                pages={pages}
            />
            <div className="overflow-x-auto">
                <Table
                    columns={columns}
                    data={ads}
                    sortData={sortData}
                    order={order}
                    clientSearch={{
                        ...clientSearch,
                        filterText: "Filter by name...",
                    }}
                />
            </div>
        </div>
    );
};

const AdsClient = () => {
    const [ads, setAds] = useState<Ad[]>([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            await new Promise(resolve => setTimeout(resolve, 2500)); // Ensure async context before try block
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/ads`);
                if (!response.ok) {
                    setAds([]);
                    setErr(`Failed to fetch ads: ${response.statusText}`);
                    setLoading(false);
                    return;
                }
                const data = await response.json();
                setAds(data.ads);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch ads:", error);
                setErr(`Failed to fetch ads: ${error}`);
                setAds([]);
                setLoading(false);
            }
        })();
    }, []);

    if (loading) {
        return <div>Loading ads, this might take a while...</div>;
    }
    if (err) {
        return <div>{err}</div>;
    }

    return <AdList ads={ads} />;
};

export default AdsClient;
