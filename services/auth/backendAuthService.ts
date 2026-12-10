import { apiRequest } from "@/services/api/apiClient";
import type {
    AuthSession,
    IAuthService,
    SignInPayload,
    SignUpPayload,
    User,
    UserRole,
} from "@/types/auth";
import * as SecureStore from "expo-secure-store";

const SESSION_STORAGE_KEY = "icevault_auth_session_v1";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

// Temporary in-memory cache so verifyOtp can immediately exchange for a JWT via /auth/login
const pendingSignupPasswords = new Map<string, string>();

interface BackendUser {
    _id: string;
    name: string;
    email: string;
    phone?: string;
    role: UserRole | "trader";
    region?: string;
    status?: string;
    isVerified?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

const mapBackendUser = (raw: BackendUser): User => {
    const now = new Date().toISOString();
    const normalizedRole: UserRole =
        raw.role === "trader" ? "farmer" : (raw.role as UserRole);

    return {
        id: raw._id,
        fullName: raw.name,
        email: raw.email,
        phoneNumber: raw.phone ?? "",
        role: normalizedRole,
        isVerified: Boolean(raw.isVerified ?? raw.status === "verified"),
        syncStatus: "synced",
        createdAt: raw.createdAt ?? now,
        updatedAt: raw.updatedAt ?? now,
    };
};

const buildSession = (user: User, token: string): AuthSession => ({
    user,
    token,
    expiresAt: new Date(Date.now() + SESSION_TTL_MS).toISOString(),
});

const saveSession = async (session: AuthSession): Promise<void> => {
    await SecureStore.setItemAsync(
        SESSION_STORAGE_KEY,
        JSON.stringify(session),
    );
};

export const backendAuthService: IAuthService = {
    async getCurrentSession(): Promise<AuthSession | null> {
        try {
            const raw = await SecureStore.getItemAsync(SESSION_STORAGE_KEY);
            if (!raw) return null;

            const parsed = JSON.parse(raw) as Partial<AuthSession>;
            if (!parsed.user || typeof parsed.token !== "string") {
                await SecureStore.deleteItemAsync(SESSION_STORAGE_KEY);
                return null;
            }

            if (
                parsed.expiresAt &&
                Date.parse(parsed.expiresAt) <= Date.now()
            ) {
                await SecureStore.deleteItemAsync(SESSION_STORAGE_KEY);
                return null;
            }

            return {
                user: parsed.user,
                token: parsed.token,
                expiresAt:
                    parsed.expiresAt ??
                    new Date(Date.now() + SESSION_TTL_MS).toISOString(),
            };
        } catch {
            return null;
        }
    },

    async signUp(
        payload: SignUpPayload,
    ): Promise<{ user: User; devOtp?: string }> {
        const email = payload.email.trim().toLowerCase();
        const rawPhone = (
            (payload as SignUpPayload & { phone?: string }).phoneNumber ??
            (payload as SignUpPayload & { phone?: string }).phone ??
            ""
        ).replace(/\s+/g, "");

        const formattedPhone = rawPhone.startsWith("0")
            ? `+234${rawPhone.slice(1)}`
            : rawPhone;

        const fullName =
            (payload as SignUpPayload & { name?: string }).fullName ??
            (payload as SignUpPayload & { name?: string }).name ??
            "";

        const region =
            (payload as SignUpPayload & { region?: string }).region ?? "Lagos";

        const response = await apiRequest<{
            success: boolean;
            message: string;
            data: { user: BackendUser };
        }>("/auth/register", {
            method: "POST",
            body: {
                name: fullName.trim(),
                email,
                phone: formattedPhone,
                password: payload.password,
                role: payload.role,
                region,
            },
        });

        pendingSignupPasswords.set(email, payload.password);

        return {
            user: mapBackendUser(response.data.user),
        };
    },

    async verifyOtp(email: string, code: string): Promise<AuthSession> {
        const normalizedEmail = email.trim().toLowerCase();

        const verifyRes = await apiRequest<{
            success: boolean;
            message: string;
            data: { user: BackendUser };
        }>("/auth/verify-otp", {
            method: "POST",
            body: {
                email: normalizedEmail,
                code: code.trim(),
            },
        });

        const cachedPassword = pendingSignupPasswords.get(normalizedEmail);
        pendingSignupPasswords.delete(normalizedEmail);

        if (cachedPassword) {
            const loginRes = await apiRequest<{
                success: boolean;
                message: string;
                data: { user: BackendUser; token: string };
            }>("/auth/login", {
                method: "POST",
                body: {
                    identifier: normalizedEmail,
                    password: cachedPassword,
                },
            });

            const session = buildSession(
                mapBackendUser(loginRes.data.user),
                loginRes.data.token,
            );
            await saveSession(session);
            return session;
        }

        const fallbackSession = buildSession(
            mapBackendUser(verifyRes.data.user),
            "",
        );
        await saveSession(fallbackSession);
        return fallbackSession;
    },

    async resendOtp(email: string): Promise<{ devOtp?: string }> {
        await apiRequest("/auth/resend-otp", {
            method: "POST",
            body: { email: email.trim().toLowerCase() },
        });
        return {};
    },

    async signIn(payload: SignInPayload): Promise<AuthSession> {
        const identifier = (
            (payload as SignInPayload & { identifier?: string }).identifier ??
            payload.email ??
            ""
        ).trim();

        const response = await apiRequest<{
            success: boolean;
            message: string;
            data: { user: BackendUser; token: string };
        }>("/auth/login", {
            method: "POST",
            body: {
                identifier,
                password: payload.password,
            },
        });

        const session = buildSession(
            mapBackendUser(response.data.user),
            response.data.token,
        );
        await saveSession(session);
        return session;
    },

    async signOut(): Promise<void> {
        await SecureStore.deleteItemAsync(SESSION_STORAGE_KEY);
    },
};