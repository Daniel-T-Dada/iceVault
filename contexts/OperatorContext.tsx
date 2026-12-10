


import type {
    FacilityVerificationStatus,
    OperatorFacility,
    RegisterFacilityInput,
} from "@/components/dashboards/operator/types";
import { useAuth } from "@/contexts/AuthContext";
import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";

interface OperatorContextValue {
    facility: OperatorFacility | null;
    verificationStatus: FacilityVerificationStatus;
    hasRegisteredFacility: boolean;
    registerFacility: (input: RegisterFacilityInput) => Promise<OperatorFacility>;
    markFacilityVerified: () => void;
}

const OperatorContext = createContext<OperatorContextValue | undefined>(
    undefined,
);

export const OperatorProvider = ({ children }: { children: ReactNode }) => {
    const { user } = useAuth();
    const [facilitiesByOperator, setFacilitiesByOperator] = useState<
        Record<string, OperatorFacility>
    >({});

    const operatorKey = user?.id ?? user?.email ?? "default-operator";
    const facility = facilitiesByOperator[operatorKey] ?? null;

    const verificationStatus: FacilityVerificationStatus = facility
        ? facility.verificationStatus
        : "none";

    const registerFacility = useCallback(
        async (input: RegisterFacilityInput): Promise<OperatorFacility> => {
            const created: OperatorFacility = {
                id: `fac-${Date.now()}`,
                operatorId: operatorKey,
                name: input.name.trim(),
                location: input.location.trim(),
                totalCapacityTons: input.totalCapacityTons,
                weeklyPriceNaira: input.weeklyPriceNaira,
                description: input.description?.trim() || undefined,
                photoUris: input.photoUris,
                verificationStatus: "under_review",
                submittedAt: new Date().toISOString(),
            };

            // If you are persisting to Expo SQLite, insert/upsert into your `facilities` table here:
            // await db.runAsync(
            //   `INSERT OR REPLACE INTO facilities (id, operator_id, name, location, capacity_tons, weekly_price, description, photo_uris, verification_status, submitted_at)
            //    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            //   [created.id, created.operatorId, created.name, created.location, created.totalCapacityTons, created.weeklyPriceNaira, created.description ?? "", JSON.stringify(created.photoUris), created.verificationStatus, created.submittedAt]
            // );

            setFacilitiesByOperator((prev) => ({
                ...prev,
                [operatorKey]: created,
            }));

            return created;
        },
        [operatorKey],
    );

    const markFacilityVerified = useCallback(() => {
        setFacilitiesByOperator((prev) => {
            const existing = prev[operatorKey];
            if (!existing) return prev;
            return {
                ...prev,
                [operatorKey]: {
                    ...existing,
                    verificationStatus: "verified",
                },
            };
        });
    }, [operatorKey]);

    const value = useMemo<OperatorContextValue>(
        () => ({
            facility,
            verificationStatus,
            hasRegisteredFacility: Boolean(facility),
            registerFacility,
            markFacilityVerified,
        }),
        [facility, verificationStatus, registerFacility, markFacilityVerified],
    );

    return (
        <OperatorContext.Provider value={value}>
            {children}
        </OperatorContext.Provider>
    );
};

export const useOperator = (): OperatorContextValue => {
    const ctx = useContext(OperatorContext);
    if (!ctx) {
        throw new Error("useOperator must be used within an OperatorProvider");
    }
    return ctx;
};