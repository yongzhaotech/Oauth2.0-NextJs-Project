"use client";

import Link from "next/link";
import { useT } from "next-i18next/client";
import { useRouter } from "next/navigation";
import { LanguageSwitcher } from "./language";
import { useState, useTransition } from "react";
import { signOut } from "@/utils/server-action";

interface NavProps {
    isAuthenticated: boolean;
}

export const TopNavigation = ({ isAuthenticated }: NavProps) => {
    const { t } = useT();
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(isAuthenticated);
    const [isPending, startTransition] = useTransition();

    const handleSignOut = () => {
        startTransition(async () => {
            const success = await signOut();
            if (success) {
                startTransition(() => {
                    setIsLoggedIn(false);
                    router.refresh();
                });
            }
        });
    };

    return (
        <nav>
            <LanguageSwitcher />
            <Link className="text-blue-700 underline px-3 py-1" href="/">
                {t("navs.home")}
            </Link>
            <Link className="text-blue-700 underline px-3 py-1" href="/users">
                {t("navs.users")}
            </Link>
            {isLoggedIn ? (
                <button
                    className={`text-blue-700 underline px-3 py-1 ${isPending ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    onClick={handleSignOut}
                    disabled={isPending}
                >
                    {t("signOut")}
                </button>
            ) : (
                <Link
                    className="text-blue-700 underline px-3 py-1"
                    href="/api/auth/login"
                >
                    {t("signIn")}
                </Link>
            )}
            <Link
                className="text-blue-700 underline px-3 py-1"
                href={`${process.env.NEXT_PUBLIC_HOST_SHELL_BASE_URL}`}
            >
                {t("navs.hostShell")}
            </Link>
        </nav>
    );
};
