"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { signOut as authSignOut } from "./auth";

export const reloadAds = async () => {
    revalidatePath("/");
};

export const reloadUsers = async () => {
    revalidatePath("/users");
};

export const signOut = async () => {
    const success = await authSignOut();
    if (success) {
        const cookieStore = await cookies();
        cookieStore.delete({
            name: process.env.OIDC_SESSION_COOKIE_NAME as string, // use "session_id" cookie name in the micro frontend family
            domain: process.env.OIDC_SESSION_COOKIE_DOMAIN as string, // match the exact root domain used when auth server sets the cookie
            path: process.env.OIDC_SESSION_COOKIE_PATH as string // match the exact path used when setting the cookie
        });
    }
    return success;
};
