import "server-only";

type ProviderMetadata = {
    issuer: string;
    authorization_endpoint: string;
    token_endpoint: string;
    jwks_uri: string;
};

export const getOidcSettings = async () => {
    const authority = process.env.OIDC_AUTHORITY || process.env.NEXT_PUBLIC_OIDC_AUTHORITY;
    const clientId = process.env.OIDC_CLIENT_ID || process.env.NEXT_PUBLIC_OIDC_CLIENT_ID;
    if (!authority || !clientId) {
        throw new Error("OIDC authority and client ID must be configured");
    }

    const response = await fetch(`${authority.replace(/\/$/, "")}/.well-known/openid-configuration`, {
        cache: "no-store",
    });
    if (!response.ok) throw new Error("Could not load OIDC provider metadata");

    const metadata = await response.json() as ProviderMetadata;
    if (!metadata.issuer || !metadata.authorization_endpoint || !metadata.token_endpoint || !metadata.jwks_uri) {
        throw new Error("OIDC provider metadata is incomplete");
    }

    return { authority, clientId, metadata };
};

export const getCallbackUri = (requestUrl: string): string => {
    return process.env.OIDC_REDIRECT_URI || new URL("/api/auth/callback", requestUrl).toString();
};
