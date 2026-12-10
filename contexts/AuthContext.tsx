


import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react';
// import { localAuthService } from '@/services/auth/localAuthService';
import { initDatabase } from '@/services/database';
import {
    AuthSession,
    IAuthService,
    SignInPayload,
    SignUpPayload,
    User,
} from '@/types/auth';
import { useIceVaultStore } from '@/stores/useIceVaultStore';
import { backendAuthService } from '@/services/auth/backendAuthService';
import { AppState } from 'react-native';



interface AuthContextValue {
    user: User | null;
    session: AuthSession | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    isJustVerified: boolean;
    pendingEmail: string | null;
    setPendingEmail: (email: string | null) => void;
    clearJustVerified: () => void;
    signUp: (payload: SignUpPayload) => Promise<{ user: User; devOtp?: string }>;
    verifyOtp: (code: string, emailOverride?: string) => Promise<AuthSession>;
    resendOtp: (emailOverride?: string) => Promise<{ devOtp?: string }>;
    signIn: (payload: SignInPayload) => Promise<AuthSession>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// const authService: IAuthService = localAuthService;
const authService: IAuthService = backendAuthService;


export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [session, setSession] = useState<AuthSession | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isJustVerified, setIsJustVerified] = useState<boolean>(false);
    const [pendingEmail, setPendingEmail] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const initializeSession = async () => {
            try {
                await initDatabase();
                await useIceVaultStore.getState().refresh();
                const existingSession = await authService.getCurrentSession();

                if (isMounted) {
                    setSession(existingSession);
                }

                if (existingSession?.token) {
                    void useIceVaultStore.getState().syncNow(existingSession.token);
                }
            } catch (error) {
                console.error('Failed to initialize auth database:', error);
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        initializeSession();

        return () => {
            isMounted = false;
        };
    }, []);

    const clearJustVerified = useCallback(() => {
        setIsJustVerified(false);
    }, []);

    const signUp = useCallback(async (payload: SignUpPayload) => {
        const result = await authService.signUp(payload);
        setPendingEmail(result.user.email);
        setIsJustVerified(false);
        return result;
    }, []);

    const verifyOtp = useCallback(
        async (code: string, emailOverride?: string) => {
            const targetEmail = emailOverride ?? pendingEmail;

            if (!targetEmail) {
                throw new Error('No email address found for verification.');
            }

            const activeSession = await authService.verifyOtp(targetEmail, code);
            setIsJustVerified(true);
            setSession(activeSession);
            setPendingEmail(null);
            void useIceVaultStore.getState().syncNow(activeSession.token);
            return activeSession;
        },
        [pendingEmail],
    );

    const resendOtp = useCallback(
        async (emailOverride?: string) => {
            const targetEmail = emailOverride ?? pendingEmail;

            if (!targetEmail) {
                throw new Error('No email address found to resend OTP.');
            }

            return authService.resendOtp(targetEmail);
        },
        [pendingEmail],
    );

    useEffect(() => {
        const subscription = AppState.addEventListener("change", (nextState) => {
            if (nextState === "active" && session?.token) {
                void useIceVaultStore.getState().syncNow(session.token);
            }
        });

        return () => subscription.remove();
    }, [session?.token]);

    const signIn = useCallback(async (payload: SignInPayload) => {
        const activeSession = await authService.signIn(payload);
        setIsJustVerified(false);
        setSession(activeSession);
        setPendingEmail(null);
        void useIceVaultStore.getState().syncNow(activeSession.token);
        return activeSession;
    }, []);

    const signOut = useCallback(async () => {
        await authService.signOut();
        useIceVaultStore.getState().setAuthToken(null);
        setIsJustVerified(false);
        setSession(null);
        setPendingEmail(null);
    }, []);

    const value = useMemo<AuthContextValue>(
        () => ({
            user: session?.user ?? null,
            session,
            isLoading,
            isAuthenticated: Boolean(session?.user),
            isJustVerified,
            pendingEmail,
            setPendingEmail,
            clearJustVerified,
            signUp,
            verifyOtp,
            resendOtp,
            signIn,
            signOut,
        }),
        [
            session,
            isLoading,
            isJustVerified,
            pendingEmail,
            clearJustVerified,
            signUp,
            verifyOtp,
            resendOtp,
            signIn,
            signOut,
        ],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider.');
    }

    return context;
};