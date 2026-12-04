import { getT } from "next-i18next/server";
import { getAds } from "@/utils/http";
import AdsClient from "./adsClient";
import { SuspenseWithErrorBoundary } from "./clients/suspense-with-error-boundary";

export const instant = false;

const Home = async () => {
    const { t } = await getT("common");

    return (
        <main className="flex-1 p-4 sm:p-8">
            <div className="mx-auto w-full max-w-3xl text-center">
                <h2 className="mb-4 text-2xl font-semibold">
                    {t("advertisements")}
                </h2>
                <SuspenseWithErrorBoundary>
                    <AdsClient ads={getAds()} />
                </SuspenseWithErrorBoundary>
            </div>
        </main>
    );
};

export default Home;
