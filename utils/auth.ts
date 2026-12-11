import "server-only";
import { cookies } from "next/headers";

export type Tokens = {
    access_token?: string;
    refresh_token?: string;
    refresh_token_expires_in?: number;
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
