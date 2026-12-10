import type {
    FacilityVerificationStatus,
    OperatorFacility,
    RegisterFacilityInput,
} from "@/components/dashboards/operator/types";
import { useAuth } from "@/contexts/AuthContext";
import { getDatabase } from "@/services/database";
import {
    facilityRepository,
    type FacilityRecord,
} from "@/services/vault/facilityRepository";
import { useIceVaultStore } from "@/stores/useIceVaultStore";
import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";

interface UpdateOperatorFacilityPatch {
    totalCapacity?: number;
    acceptedProduce?: string[];
    minTempC?: number;
    maxTempC?: number;
    storageRate?: number;
    billingPeriod?: "day" | "week" | "month";
}

interface OperatorContextValue {
    facility: OperatorFacility | null;
    facilityRecord: FacilityRecord | null;
    verificationStatus: FacilityVerificationStatus;
    hasRegisteredFacility: boolean;
    registerFacility: (input: RegisterFacilityInput) => Promise<OperatorFacility>;
    updateFacilitySettings: (patch: UpdateOperatorFacilityPatch) => Promise<void>;
    setDateAvailability: (input: {
        calendarDate: string;
        isAvailable: boolean;
        availableCapacity: number;
    }) => Promise<void>;
    markFacilityVerified: () => Promise<void>;
}

const OperatorContext = createContext<OperatorContextValue | undefined>(
    undefined,
);

const toOperatorFacility = (
    record: FacilityRecord,
    fallbackOperatorId: string,
): OperatorFacility => {
    const totalCapacityTons =
        record.capacityUnit === "tons"
            ? record.totalCapacity
            : Math.max(1, Math.round((record.totalCapacity / 1000) * 10) / 10);

    const weeklyPriceNaira =
        record.billingPeriod === "week"
            ? record.storageRate
            : record.billingPeriod === "day"
                ? record.storageRate * 7
                : Math.round(record.storageRate / 4);

    const normalizedStatus: OperatorFacility["verificationStatus"] =
        record.verificationStatus === "verified" ? "verified" : "under_review";

    return {
        id: record.id,
        operatorId: record.operatorId ?? fallbackOperatorId,
        name: record.name,
        location: record.location,
        totalCapacityTons,
        weeklyPriceNaira,
        description: record.description ?? undefined,
        photoUris: record.photos,
        verificationStatus: normalizedStatus,
        submittedAt: new Date().toISOString(),
    };
};

export const OperatorProvider = ({ children }: { children: ReactNode }) => {
    const { user, session } = useAuth();
    const facilities = useIceVaultStore((state) => state.facilities);
    const refreshVault = useIceVaultStore((state) => state.refresh);
    const syncNow = useIceVaultStore((state) => state.syncNow);

    const [createdFacilityId, setCreatedFacilityId] = useState<string | null>(
        null,
    );

    const operatorKey = user?.id ?? user?.email ?? "default-operator";

    const facilityRecord = useMemo<FacilityRecord | null>(() => {
        if (createdFacilityId) {
            const byCreatedId = facilities.find((f) => f.id === createdFacilityId);
            if (byCreatedId) return byCreatedId;
        }

        if (user?.id) {
            const owned = facilities.find((f) => f.operatorId === user.id);
            if (owned) return owned;
        }

        return null;
    }, [facilities, createdFacilityId, user]);

    const facility = useMemo<OperatorFacility | null>(() => {
        if (!facilityRecord) return null;
        return toOperatorFacility(facilityRecord, operatorKey);
    }, [facilityRecord, operatorKey]);

    const verificationStatus: FacilityVerificationStatus = facility
        ? facility.verificationStatus
        : "none";

    const registerFacility = useCallback(
        async (input: RegisterFacilityInput): Promise<OperatorFacility> => {
            const db = await getDatabase();
            const facilityId = await facilityRepository.registerFacility(db, {
                operatorId: operatorKey,
                name: input.name.trim(),
                location: input.location.trim(),
                totalCapacity: input.totalCapacityTons,
                capacityUnit: "tons",
                storageRate: input.weeklyPriceNaira,
                billingPeriod: "week",
                description: input.description?.trim() || undefined,
                photos: input.photoUris,
            });

            setCreatedFacilityId(facilityId);
            await refreshVault();

            if (session?.token) {
                await syncNow(session.token);
            }

            return {
                id: facilityId,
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
        },
        [operatorKey, refreshVault, session, syncNow],
    );

    const updateFacilitySettings = useCallback(
        async (patch: UpdateOperatorFacilityPatch): Promise<void> => {
            if (!facilityRecord) return;

            const db = await getDatabase();
            await facilityRepository.updateFacilitySettings(
                db,
                facilityRecord.id,
                patch,
            );
            await refreshVault();

            if (session?.token) {
                void syncNow(session.token);
            }
        },
        [facilityRecord, refreshVault, session, syncNow],
    );

    const setDateAvailability = useCallback(
        async (input: {
            calendarDate: string;
            isAvailable: boolean;
            availableCapacity: number;
        }): Promise<void> => {
            if (!facilityRecord) return;

            const db = await getDatabase();
            await facilityRepository.setDateAvailability(db, {
                facilityId: facilityRecord.id,
                ...input,
            });
            await refreshVault();

            if (session?.token) {
                void syncNow(session.token);
            }
        },
        [facilityRecord, refreshVault, session, syncNow],
    );

    const markFacilityVerified = useCallback(async (): Promise<void> => {
        if (!facilityRecord) return;

        const db = await getDatabase();
        await db.runAsync(
            `UPDATE facilities SET verification_status = 'verified', updated_at = ? WHERE id = ?`,
            [new Date().toISOString(), facilityRecord.id],
        );
        await refreshVault();
    }, [facilityRecord, refreshVault]);

    const value = useMemo<OperatorContextValue>(
        () => ({
            facility,
            facilityRecord,
            verificationStatus,
            hasRegisteredFacility: Boolean(facility),
            registerFacility,
            updateFacilitySettings,
            setDateAvailability,
            markFacilityVerified,
        }),
        [
            facility,
            facilityRecord,
            verificationStatus,
            registerFacility,
            updateFacilitySettings,
            setDateAvailability,
            markFacilityVerified,
        ],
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