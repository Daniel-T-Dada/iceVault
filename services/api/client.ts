import { API_BASE_URL } from '@/services/api/config';

export class ApiError extends Error {
    status: number;
    data: unknown;

    constructor(message: string, status: number, data?: unknown) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.data = data;
    }
}

type TokenGetter = () => string | null | Promise<string | null>;

let tokenGetter: TokenGetter = () => null;

/**
 * Registers a callback that provides the current JWT access token for
 * authenticated requests.
 */
export const setAuthTokenGetter = (getter: TokenGetter): void => {
    tokenGetter = getter;
};

interface RequestOptions extends Omit<RequestInit, 'body' | 'method'> {
    body?: unknown;
    requiresAuth?: boolean;
    timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 30_000;

const parseJsonSafe = async (response: Response): Promise<unknown> => {
    const text = await response.text();
    if (!text) return null;

    try {
        return JSON.parse(text);
    } catch {
        return text;
    }
};

const extractErrorMessage = (data: unknown, status: number): string => {
    if (data && typeof data === 'object') {
        const record = data as Record<string, unknown>;
        if (typeof record.message === 'string' && record.message.trim()) {
            return record.message;
        }
        if (typeof record.error === 'string' && record.error.trim()) {
            return record.error;
        }
    }
    return `Request failed with status ${status}`;
};

async function request<T>(
    method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE',
    path: string,
    options: RequestOptions = {},
): Promise<T> {
    const {
        body,
        requiresAuth = true,
        timeoutMs = DEFAULT_TIMEOUT_MS,
        headers: customHeaders,
        ...rest
    } = options;

    const headers: Record<string, string> = {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(customHeaders as Record<string, string> | undefined),
    };

    if (requiresAuth) {
        const token = await tokenGetter();
        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;

    try {
        const response = await fetch(`${API_BASE_URL}${normalizedPath}`, {
            method,
            headers,
            body: body !== undefined ? JSON.stringify(body) : undefined,
            signal: controller.signal,
            ...rest,
        });

        const data = await parseJsonSafe(response);

        if (!response.ok) {
            throw new ApiError(extractErrorMessage(data, response.status), response.status, data);
        }

        return data as T;
    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }
        if (error instanceof Error && error.name === 'AbortError') {
            throw new ApiError('Request timed out. Please try again.', 408);
        }
        throw new ApiError(
            error instanceof Error ? error.message : 'Network request failed.',
            0,
        );
    } finally {
        clearTimeout(timer);
    }
}

export const apiClient = {
    get: <T>(path: string, options?: RequestOptions) =>
        request<T>('GET', path, options),
    post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
        request<T>('POST', path, { ...options, body }),
    patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
        request<T>('PATCH', path, { ...options, body }),
    put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
        request<T>('PUT', path, { ...options, body }),
    delete: <T>(path: string, options?: RequestOptions) =>
        request<T>('DELETE', path, options),
    healthCheck: () =>
        request<{ success: boolean; message: string }>('GET', '/api/health', {
            requiresAuth: false,
        }),
};
