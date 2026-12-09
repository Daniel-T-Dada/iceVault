import { apiClient } from '@/services/api/client';
import { getDatabase } from '@/services/database';
import {
    AuthSession,
    IAuthService,
    SignInPayload,
    SignUpPayload,
    User,
    UserRole,
} from '@/types/auth';

interface BackendUserPayload {
    id?: string;
    _id?: string;
    fullName?: string;
    full_name?: string;
    name?: string;
    phoneNumber?: string;
    phone_number?: string;
    phone?: string;
    email?: string;
    role?: UserRole;
    isVerified?: boolean;
    is_verified?: boolean;
    createdAt?: string;
    created_at?: string;
    updatedAt?: string;
    updated_at?: string;
}

interface AuthResponseEnvelope {
    success?: boolean;
    message?: string;
    token?: string;
    accessToken?: string;
    expiresAt?: string;
    user?: BackendUserPayload;
    otp?: string;
    devOtp?: string;
    data?: {
        token?: string;
        accessToken?: string;
        expiresAt?: string;
        user?: BackendUserPayload;
        otp?: string;
        devOtp?: string;
    };
}

interface SessionJoinedRow {
    id: string;
    full_name: string;
    phone_number: string;
    email: string;
    role: UserRole;
    is_verified: number;
    created_at: string;
    updated_at: string;
    token: string;
    expires_at: string;
}

const DEFAULT_SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

const unwrapPayload = (res: AuthResponseEnvelope) => {
    const source = res.data ?? res;
    const rawUser = source.user ?? res.user;
    const token = source.token ?? source.accessToken ?? res.token ?? res.accessToken;
    const expiresAt = source.expiresAt ?? res.expiresAt;
    const devOtp = source.devOtp ?? source.otp ?? res.devOtp ?? res.otp;

    return { rawUser, token, expiresAt, devOtp };
};

const normalizeUser = (
    raw: BackendUserPayload | undefined,
    fallback: Partial<{
        email: string;
        fullName: string;
        phoneNumber: string;
        role: UserRole;
        isVerified: boolean;
    }> = {},
): User => {
    const now = new Date().toISOString();
    return {
        id: raw?.id ?? raw?._id ?? fallback.email ?? 'remote-user',
        fullName:
            raw?.fullName ?? raw?.full_name ?? raw?.name ?? fallback.fullName ?? '',
        phoneNumber:
            raw?.phoneNumber ??
            raw?.phone_number ??
            raw?.phone ??
            fallback.phoneNumber ??
            '',
        email: (raw?.email ?? fallback.email ?? '').trim().toLowerCase(),
        role: raw?.role ?? fallback.role ?? 'farmer',
        isVerified:
            raw?.isVerified ?? raw?.is_verified ?? fallback.isVerified ?? false,
        syncStatus: 'synced',
        createdAt: raw?.createdAt ?? raw?.created_at ?? now,
        updatedAt: raw?.updatedAt ?? raw?.updated_at ?? now,
    };
};

const persistSession = async (
    user: User,
    token: string,
    expiresAt?: string,
): Promise<AuthSession> => {
    const db = await getDatabase();
    const resolvedExpiresAt =
        expiresAt ?? new Date(Date.now() + DEFAULT_SESSION_DURATION_MS).toISOString();

    await db.runAsync(
        `INSERT OR REPLACE INTO users (
            id, full_name, phone_number, email, password_hash, role,
            is_verified, otp_code, sync_status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, '', ?, ?, NULL, 'synced', ?, ?)`,
        [
            user.id,
            user.fullName,
            user.phoneNumber,
            user.email,
            user.role,
            user.isVerified ? 1 : 0,
            user.createdAt,
            user.updatedAt,
        ],
    );

    await db.runAsync(
        `INSERT OR REPLACE INTO session (id, user_id, token, expires_at)
         VALUES (1, ?, ?, ?)`,
        [user.id, token, resolvedExpiresAt],
    );

    return {
        user,
        token,
        expiresAt: resolvedExpiresAt,
    };
};

export const backendAuthService: IAuthService = {
    signUp: async (payload: SignUpPayload) => {
        const res = await apiClient.post<AuthResponseEnvelope>(
            '/api/auth/register',
            {
                fullName: payload.fullName.trim(),
                phoneNumber: payload.phoneNumber.trim(),
                email: payload.email.trim().toLowerCase(),
                password: payload.password,
                role: payload.role,
            },
            { requiresAuth: false },
        );

        const { rawUser, devOtp } = unwrapPayload(res);
        const user = normalizeUser(rawUser, {
            email: payload.email,
            fullName: payload.fullName,
            phoneNumber: payload.phoneNumber,
            role: payload.role,
            isVerified: false,
        });

        return { user, devOtp };
    },

    verifyOtp: async (email: string, code: string) => {
        const normalizedEmail = email.trim().toLowerCase();
        const res = await apiClient.post<AuthResponseEnvelope>(
            '/api/auth/verify-otp',
            {
                email: normalizedEmail,
                otp: code.trim(),
            },
            { requiresAuth: false },
        );

        const { rawUser, token, expiresAt } = unwrapPayload(res);
        if (!token) {
            throw new Error(
                'Verification succeeded, but no access token was returned by the server.',
            );
        }

        const user = normalizeUser(rawUser, {
            email: normalizedEmail,
            isVerified: true,
        });

        return persistSession(user, token, expiresAt);
    },

    resendOtp: async (email: string) => {
        const res = await apiClient.post<AuthResponseEnvelope>(
            '/api/auth/resend-otp',
            { email: email.trim().toLowerCase() },
            { requiresAuth: false },
        );

        const { devOtp } = unwrapPayload(res);
        return { devOtp };
    },

    signIn: async ({ email, password }: SignInPayload) => {
        const normalizedEmail = email.trim().toLowerCase();
        const res = await apiClient.post<AuthResponseEnvelope>(
            '/api/auth/login',
            {
                email: normalizedEmail,
                password,
            },
            { requiresAuth: false },
        );

        const { rawUser, token, expiresAt } = unwrapPayload(res);
        if (!token) {
            throw new Error('Login succeeded, but no access token was returned.');
        }

        const user = normalizeUser(rawUser, {
            email: normalizedEmail,
            isVerified: true,
        });

        return persistSession(user, token, expiresAt);
    },

    signOut: async () => {
        const db = await getDatabase();
        await db.runAsync('DELETE FROM session WHERE id = 1');
    },

    getCurrentSession: async () => {
        const db = await getDatabase();
        const row = await db.getFirstAsync<SessionJoinedRow>(
            `SELECT u.id, u.full_name, u.phone_number, u.email, u.role,
                    u.is_verified, u.created_at, u.updated_at, s.token, s.expires_at
             FROM session s
             INNER JOIN users u ON u.id = s.user_id
             WHERE s.id = 1`,
        );

        if (!row) {
            return null;
        }

        if (new Date(row.expires_at) <= new Date()) {
            await db.runAsync('DELETE FROM session WHERE id = 1');
            return null;
        }

        return {
            user: {
                id: row.id,
                fullName: row.full_name,
                phoneNumber: row.phone_number,
                email: row.email,
                role: row.role,
                isVerified: row.is_verified === 1,
                syncStatus: 'synced',
                createdAt: row.created_at,
                updatedAt: row.updated_at,
            },
            token: row.token,
            expiresAt: row.expires_at,
        };
    },
};
