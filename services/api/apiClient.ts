export const API_BASE_URL = (
    process.env.EXPO_PUBLIC_API_URL ??
    "https://coldroom-backend-arwo.onrender.com/api"
).replace(/\/+$/, "");

export class ApiError extends Error {
    status: number;
    code?: string;

    constructor(message: string, status: number, code?: string) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.code = code;
    }
}

interface RequestOptions extends Omit<RequestInit, "body"> {
    token?: string | null;
    body?: unknown;
    timeoutMs?: number;
}

export async function apiRequest<T>(
    path: string,
    options: RequestOptions = {},
): Promise<T> {
    const { token, body, timeoutMs = 45000, headers, ...rest } = options;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    const normalizedPath = path.startsWith("/") ? path : `/${path}`;

    try {
        const response = await fetch(`${API_BASE_URL}${normalizedPath}`, {
            ...rest,
            signal: controller.signal,
            headers: {
                "Content-Type": "application/json",
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                ...(headers ?? {}),
            },
            ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
        });

        const rawText = await response.text();
        let parsed: Record<string, unknown> = {};

        if (rawText) {
            try {
                parsed = JSON.parse(rawText) as Record<string, unknown>;
            } catch {
                parsed = { message: rawText };
            }
        }

        if (!response.ok || parsed.success === false) {
            const message =
                typeof parsed.message === "string"
                    ? parsed.message
                    : `Request failed with status ${response.status}`;
            const code = typeof parsed.code === "string" ? parsed.code : undefined;
            throw new ApiError(message, response.status, code);
        }

        return parsed as T;
    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }
        if (error instanceof Error && error.name === "AbortError") {
            throw new ApiError(
                "Server took too long to respond. Please try again.",
                408,
                "TIMEOUT",
            );
        }
        throw new ApiError(
            error instanceof Error ? error.message : "Network request failed.",
            0,
            "NETWORK_ERROR",
        );
    } finally {
        clearTimeout(timeoutId);
    }
}