import type { FarmerStorageRecord } from "@/components/dashboards/farmer/storage/types";
import { useAuth } from "@/contexts/AuthContext";
import type { FacilityRecord } from "@/services/vault/facilityRepository";
import { useIceVaultStore } from "@/stores/useIceVaultStore";
import { useCallback, useMemo } from "react";

export interface FarmerColdRoom {
    id: string;
    name: string;
    location: string;
    distanceKm: number;
    distanceLabel: string;
    rating: number;
    reviewCount: number;
    pricePerCratePerDay: number;
    totalCapacity: number;
    occupiedCrates: number;
    availableCrates: number;
    temperatureRange: string;
    acceptedProduce: string[];
    isVerified: boolean;
}

export interface CreateFarmerBookingInput {
    facilityId: string;
    produceType: string;
    crates: number;
    checkInDate: string;
    checkOutDate: string;
    daysReserved: number;
}

const mapFacilityToColdRoom = (facility: FacilityRecord): FarmerColdRoom => ({
    id: facility.id,
    name: facility.name,
    location: facility.location,
    distanceKm: facility.distanceKm,
    distanceLabel: `${facility.distanceKm.toFixed(1)} km`,
    rating: facility.rating,
    reviewCount: facility.reviewCount,
    pricePerCratePerDay: facility.storageRate,
    totalCapacity: facility.totalCapacity,
    occupiedCrates: facility.occupiedCapacity,
    availableCrates: facility.availableCapacity,
    temperatureRange: facility.temperatureRange,
    acceptedProduce: facility.acceptedProduce,
    isVerified: facility.verificationStatus === "verified",
});

export const useFarmerVault = () => {
    const { user } = useAuth();

    const isReady = useIceVaultStore((state) => state.isReady);
    const facilities = useIceVaultStore((state) => state.facilities);
    const farmerRecords = useIceVaultStore((state) => state.farmerRecords);
    const notifications = useIceVaultStore((state) => state.notifications);

    const createFarmerBooking = useIceVaultStore(
        (state) => state.createFarmerBooking,
    );
    const extendFarmerStorage = useIceVaultStore(
        (state) => state.extendFarmerStorage,
    );
    const requestFarmerEarlyCheckout = useIceVaultStore(
        (state) => state.requestFarmerEarlyCheckout,
    );
    const markNotificationRead = useIceVaultStore(
        (state) => state.markNotificationRead,
    );
    const refresh = useIceVaultStore((state) => state.refresh);

    const coldRooms = useMemo<FarmerColdRoom[]>(() => {
        return facilities
            .filter(
                (facility) =>
                    facility.isActive &&
                    facility.verificationStatus === "verified" &&
                    facility.capacityUnit === "crates",
            )
            .map(mapFacilityToColdRoom);
    }, [facilities]);

    const storageRecords = useMemo<FarmerStorageRecord[]>(() => {
        return farmerRecords;
    }, [farmerRecords]);

    const activeStorageRecords = useMemo(
        () => storageRecords.filter((record) => record.category === "active"),
        [storageRecords],
    );

    const completedStorageRecords = useMemo(
        () => storageRecords.filter((record) => record.category === "completed"),
        [storageRecords],
    );

    const farmerNotifications = useMemo(
        () => notifications.filter((item) => item.targetRole === "farmer"),
        [notifications],
    );

    const unreadNotificationsCount = useMemo(
        () => farmerNotifications.filter((item) => !item.isRead).length,
        [farmerNotifications],
    );

    const bookColdRoom = useCallback(
        async (input: CreateFarmerBookingInput): Promise<string> => {
            const targetFacility =
                facilities.find((item) => item.id === input.facilityId) ??
                facilities[0];

            if (!targetFacility) {
                throw new Error("Selected cold storage facility was not found.");
            }

            const days = Math.max(1, input.daysReserved);
            const totalFee =
                input.crates * targetFacility.storageRate * days;

            return createFarmerBooking({
                farmerId: user?.id ?? "farmer-amina",
                farmerName: user?.fullName || "Amina Okafor",
                farmerPhone: user?.phoneNumber || "0803 214 8871",
                facilityId: targetFacility.id,
                facilityName: targetFacility.name,
                facilityLocation: targetFacility.location,
                produceType: input.produceType.trim(),
                crates: input.crates,
                dailyRate: targetFacility.storageRate,
                totalFee,
                checkInDate: input.checkInDate,
                checkOutDate: input.checkOutDate,
                daysReserved: days,
            });
        },
        [createFarmerBooking, facilities, user],
    );

    const extendStorage = useCallback(
        async (bookingId: string, extraDays: number) => {
            const record = storageRecords.find((item) => item.id === bookingId);
            if (!record) return null;

            const facilityRate = facilities.find(
                (f) => f.id === record.coldRoomId,
            )?.storageRate;
            const dailyRate = record.dailyRate ?? facilityRate ?? 0;

            const additionalFee = record.crates * dailyRate * extraDays;
            return extendFarmerStorage(bookingId, extraDays, additionalFee);
        },
        [extendFarmerStorage, facilities, storageRecords],
    );

    const requestEarlyCheckout = useCallback(
        async (bookingId: string) => {
            await requestFarmerEarlyCheckout(bookingId);
        },
        [requestFarmerEarlyCheckout],
    );

    return {
        isReady,
        coldRooms,
        storageRecords,
        activeStorageRecords,
        completedStorageRecords,
        farmerNotifications,
        unreadNotificationsCount,
        bookColdRoom,
        extendStorage,
        requestEarlyCheckout,
        markNotificationRead,
        refresh,
    };
};