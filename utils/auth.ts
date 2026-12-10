import "server-only";
import { cookies } from "next/headers";
import { mysql } from "@/utils/mysql";

export type Tokens = {
    access_token?: string;
    refresh_token?: string;
    refresh_token_expires_in?: number;
};

type StoredTokens = {
    access_token?: unknown;
    refresh_token?: unknown;
    refresh_token_expires_at?: unknown;
};

export type AuthStatus = {
    isAuthenticated: boolean;
    user?: {
        name?: string;
        email?: string;
        access_level?: string | number;
    };
};

export const getSessionId = async () => {
    return (await cookies()).get("session_id")?.value;
};

const getStoredTokens = async (sessionId: string): Promise<StoredTokens | undefined> => {
    const result = await mysql.executeQuery("select", "auth_tokens", { session_id: sessionId });
    if (result.error) {
        throw new Error("Could not read authentication tokens");
    }
    return result.data?.[0] as StoredTokens | undefined;
};

export const getRefreshToken = async (): Promise<string | null> => {
    const sessionId = await getSessionId();
    if (!sessionId) return null;
    const stored = await getStoredTokens(sessionId);
    return typeof stored?.refresh_token === "string" ? stored.refresh_token : null;
};

export const getAuthStatus = async (): Promise<AuthStatus | undefined> => {
    // add client_id to the request body for server-side validation
    try {
        const sessionId = await getSessionId();
        // Stop early if there is no cookie, otherwise `sessionId as string` sends "undefined"
        if (!sessionId) return undefined;
        const response = await fetch(`${process.env.OIDC_AUTHORITY}/auth/status`, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                client_id: process.env.OIDC_CLIENT_ID as string,
                session_id: sessionId as string
            })
        });
        if (!response.ok) return undefined;
        const data = await response.json() as AuthStatus;
        return data;
    } catch {
        return undefined;
    }
};

export const getAuthAccessLevel = async (): Promise<number | null> => {
    const authStatus = (await getAuthStatus()) ?? ({} as AuthStatus);
    const { user: { access_level: accessLevel = 0 } = {} } = authStatus;
    if (accessLevel === null || accessLevel === undefined) return null;
    const level = Number(accessLevel);
    return Number.isSafeInteger(level) ? level : null;
};

export const signOut = async () => {
    try {
        const sessionId = await getSessionId();
        if (!sessionId) return false;
        const response = await fetch(`${process.env.OIDC_AUTHORITY}/auth/logout`, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                session_id: sessionId as string
            })
        });
        if (!response.ok) return false;
        const { success: logoutSuccess } = await response.json() as { success: boolean };
        return logoutSuccess;
    } catch {
        return false;
    }
};
