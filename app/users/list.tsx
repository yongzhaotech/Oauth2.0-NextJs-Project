"use client";

import { useT } from "next-i18next/client";
import type { User } from "@/utils/http";
import { usePage } from "@/hooks/page-hook";
import { Table } from "@/components/table";
import { useUsersTableColumns } from "@/hooks/column-hook";
import { Navigation } from "@/components/page-navigation";
import { reloadUsers } from "@/utils/server-action";

type ListProps = {
    users: User[];
};

const Header = ({ nums }: { nums: number }) => {
    const { t } = useT("common");
    if (nums === 0) return t("noUsers");
    return t("pageTitle", { count: nums });
};

export const UsersList = ({ users: list }: ListProps) => {
    const { t } = useT("common");
    const columns = useUsersTableColumns();
    const {
        data: users,
        pages,
        pageNumber,
        setPageNumber,
        pageSize,
        setPageSize,
        sortData,
        order,
        clientSearch,
    } = usePage(list, "users", "email");
    const refresh = async () => {
        await reloadUsers();
    };

    return (
        <>
            <h3 className="mb-4 text-xl font-semibold">
                <Header nums={pages.length} />
            </h3>
            <Navigation
                pageNumber={pageNumber}
                setPageNumber={setPageNumber}
                pageSize={pageSize}
                setPageSize={setPageSize}
                pages={pages}
                refresh={refresh}
            />
            <div className="overflow-x-auto">
                <Table
                    columns={columns}
                    data={users}
                    sortData={sortData}
                    order={order}
                    clientSearch={{
                        ...clientSearch,
                        filterText: t("usersTable.search"),
                    }}
                />
            </div>
        </>
    );
};
