import { getT } from "next-i18next/server";
import { getUsers } from "@/utils/http";
import UsersClient from "./usersClient";
import { SuspenseWithErrorBoundary } from "../clients";

export const instant = false;

const Home = async () => {
    const { t } = await getT("common");

    return (
        <main className="flex-1 p-4 sm:p-8">
            <div className="mx-auto w-full max-w-3xl text-center">
                <h2 className="mb-4 text-2xl font-semibold">
                    {t("usersTable.title")}
                </h2>
                <SuspenseWithErrorBoundary
                    suspenseFallbackMessage={t("userDetails.loadingUser")}
                >
                    <UsersClient users={getUsers()} />
                </SuspenseWithErrorBoundary>
            </div>
        </main>
    );
};

export default Home;
