"use client";

import type { AdSummary } from "@/utils/http";
import { use } from "@/utils/federation";
import { AdList } from "./ads/list";
import "./globals.css";

const AdsClient = ({ ads }: { ads: Promise<AdSummary[]> }) => {
    const resolvedAds = use(ads);

    return <AdList ads={resolvedAds} />;
};

export default AdsClient;
