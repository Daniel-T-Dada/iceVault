import type {
    ColdRoomFacility,
    ColdRoomSortKey,
    ColdRoomViewMode,
    ConfirmedFarmerBooking,
    FarmerBookingDraft,
    FarmerPaymentMethod,
    FarmerSearchFilters,
} from "@/components/dashboards/farmer/bookings/types";
import type { FarmerStorageRecord } from "@/components/dashboards/farmer/storage/types";
import {
    DEFAULT_FARMER_FILTERS,
    FARMER_COLD_ROOMS,
} from "@/constants/farmer";
import { useAuth } from "@/contexts/AuthContext";
import { useIceVaultStore } from "@/stores/useIceVaultStore";
import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
} from "react";

interface FarmerContextValue {
    isReady: boolean;
    coldRooms: ColdRoomFacility[];
    filteredRooms: ColdRoomFacility[];
    selectedColdRoom: ColdRoomFacility | null;
    draftFilters: FarmerSearchFilters;
    appliedFilters: FarmerSearchFilters;
    dateRangeLabel: string;
    sortBy: ColdRoomSortKey;
    viewMode: ColdRoomViewMode;
    bookingDraft: FarmerBookingDraft | null;
    storageRecords: FarmerStorageRecord[];
    activeStorageRecords: FarmerStorageRecord[];
    upcomingStorageRecords: FarmerStorageRecord[];
    completedStorageRecords: FarmerStorageRecord[];
    confirmedBookings: ConfirmedFarmerBooking[];
    unreadNotificationsCount: number;
    updateDraftFilter: <K extends keyof FarmerSearchFilters>(
        key: K,
        value: FarmerSearchFilters[K],
    ) => void;
    applyFilters: () => void;
    resetFilters: () => void;
    setSortBy: (sort: ColdRoomSortKey) => void;
    setViewMode: (mode: ColdRoomViewMode) => void;
    selectColdRoom: (room: ColdRoomFacility | null) => void;
    setBookingDraft: (draft: FarmerBookingDraft | null) => void;
    confirmBooking: (
        room: ColdRoomFacility,
        draft: FarmerBookingDraft,
        method: FarmerPaymentMethod,
    ) => Promise<ConfirmedFarmerBooking>;
    extendStorageRecord: (
        bookingId: string,
        extraDays: number,
        additionalFee?: number,
    ) => Promise<{ previousCheckout: string; newCheckout: string } | null>;
    requestEarlyCheckout: (bookingId: string) => Promise<void>;
    refresh: () => Promise<void>;
}

const FarmerContext = createContext<FarmerContextValue | undefined>(undefined);

export const FarmerProvider = ({ children }: { children: React.ReactNode }) => {
    const { user } = useAuth();

    const isReady = useIceVaultStore((state) => state.isReady);
    const facilities = useIceVaultStore((state) => state.facilities);
    const storageRecords = useIceVaultStore((state) => state.farmerRecords);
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
    const refresh = useIceVaultStore((state) => state.refresh);

    const [draftFilters, setDraftFilters] = useState<FarmerSearchFilters>(
        DEFAULT_FARMER_FILTERS,
    );
    const [appliedFilters, setAppliedFilters] = useState<FarmerSearchFilters>(
        DEFAULT_FARMER_FILTERS,
    );
    const [sortBy, setSortBy] = useState<ColdRoomSortKey>("recommended");
    const [viewMode, setViewMode] = useState<ColdRoomViewMode>("list");
    const [selectedColdRoomId, setSelectedColdRoomId] = useState<string | null>(
        null,
    );
    const [bookingDraft, setBookingDraft] = useState<FarmerBookingDraft | null>(
        null,
    );

    // Merge live SQLite facility capacity & pricing with UI card/map metadata
    const coldRooms = useMemo<ColdRoomFacility[]>(() => {
        const activeCrateFacilities = facilities.filter(
            (f) => f.isActive && f.capacityUnit === "crates",
        );

        if (activeCrateFacilities.length === 0) {
            return FARMER_COLD_ROOMS;
        }

        return activeCrateFacilities.map((facility, index) => {
            const template =
                FARMER_COLD_ROOMS.find(
                    (item) =>
                        item.id === facility.id ||
                        item.name.toLowerCase() === facility.name.toLowerCase(),
                ) ?? FARMER_COLD_ROOMS[index % FARMER_COLD_ROOMS.length];

            const totalCrates = Math.max(1, facility.totalCapacity);
            const occupancyPercent = Math.min(
                100,
                Math.round((facility.occupiedCapacity / totalCrates) * 100),
            );

            return {
                ...template,
                id: facility.id,
                name: facility.name,
                location: facility.location,
                distanceKm: facility.distanceKm,
                rating: facility.rating,
                reviewCount: facility.reviewCount,
                verified: facility.verificationStatus === "verified",
                temperatureRange: facility.temperatureRange,
                produceTypes:
                    facility.acceptedProduce.length > 0
                        ? facility.acceptedProduce
                        : template.produceTypes,
                totalCrates,
                availableCrates: facility.availableCapacity,
                occupancyPercent,
                pricePerCratePerDay: facility.storageRate,
            };
        });
    }, [facilities]);

    const filteredRooms = useMemo<ColdRoomFacility[]>(() => {
        const locationQuery = appliedFilters.location.trim().toLowerCase();
        const produceQuery = appliedFilters.produceType.toLowerCase();
        const minCrates = Number(appliedFilters.crates) || 0;
        const maxPrice = appliedFilters.maxPricePerDay;

        const matches = coldRooms.filter((room) => {
            if (appliedFilters.verifiedOnly && !room.verified) {
                return false;
            }

            if (
                locationQuery &&
                !room.location.toLowerCase().includes(locationQuery) &&
                !room.city.toLowerCase().includes(locationQuery) &&
                !room.name.toLowerCase().includes(locationQuery)
            ) {
                return false;
            }

            if (
                produceQuery &&
                produceQuery !== "all" &&
                !room.produceTypes.some((item) =>
                    item.toLowerCase().includes(produceQuery),
                )
            ) {
                return false;
            }

            if (room.availableCrates < minCrates) {
                return false;
            }

            if (maxPrice !== null && room.pricePerCratePerDay > maxPrice) {
                return false;
            }

            return true;
        });

        return [...matches].sort((a, b) => {
            if (sortBy === "price_low") {
                return a.pricePerCratePerDay - b.pricePerCratePerDay;
            }
            if (sortBy === "rating") {
                return b.rating - a.rating;
            }
            if (sortBy === "distance") {
                return a.distanceKm - b.distanceKm;
            }
            return b.rating - a.rating || a.distanceKm - b.distanceKm;
        });
    }, [appliedFilters, coldRooms, sortBy]);

    const selectedColdRoom = useMemo(
        () =>
            coldRooms.find((room) => room.id === selectedColdRoomId) ??
            coldRooms[0] ??
            null,
        [coldRooms, selectedColdRoomId],
    );

    const dateRangeLabel = useMemo(() => {
        const start = appliedFilters.checkInDate || "03/10/2026";
        const end = appliedFilters.checkOutDate || "03/15/2026";
        return `${start} to ${end}`;
    }, [appliedFilters.checkInDate, appliedFilters.checkOutDate]);

    const activeStorageRecords = useMemo(
        () => storageRecords.filter((r) => r.category === "active"),
        [storageRecords],
    );

    const upcomingStorageRecords = useMemo(
        () => storageRecords.filter((r) => r.category === "upcoming"),
        [storageRecords],
    );

    const completedStorageRecords = useMemo(
        () => storageRecords.filter((r) => r.category === "completed"),
        [storageRecords],
    );

    const confirmedBookings = useMemo<ConfirmedFarmerBooking[]>(
        () =>
            storageRecords.map((record) => {
                const room = coldRooms.find((r) => r.id === record.coldRoomId);
                return {
                    id: record.id,
                    bookingCode: record.bookingCode,
                    coldRoomId: record.coldRoomId,
                    facilityName: record.facilityName,
                    facilityLocation: room?.location ?? "Lagos, Nigeria",
                    produceType: record.produceType,
                    crates: record.crates,
                    checkInDate: record.checkInDateLabel ?? "",
                    checkOutDate: record.checkOutDateLabel ?? "",
                    durationDays: record.totalDays ?? 1,
                    totalAmount: record.totalFee,
                    paymentMethod: "bank_transfer",
                    status:
                        record.status === "completed"
                            ? "Completed"
                            : record.status === "checked-in"
                                ? "Active"
                                : "Confirmed",
                    createdAt: record.checkInDateLabel ?? new Date().toISOString(),
                };
            }),
        [coldRooms, storageRecords],
    );

    const unreadNotificationsCount = useMemo(
        () =>
            notifications.filter(
                (item) => item.targetRole === "farmer" && !item.isRead,
            ).length,
        [notifications],
    );

    const updateDraftFilter = useCallback(
        <K extends keyof FarmerSearchFilters>(
            key: K,
            value: FarmerSearchFilters[K],
        ) => {
            setDraftFilters((prev) => ({ ...prev, [key]: value }));
        },
        [],
    );

    const applyFilters = useCallback(() => {
        setAppliedFilters(draftFilters);
    }, [draftFilters]);

    const resetFilters = useCallback(() => {
        setDraftFilters(DEFAULT_FARMER_FILTERS);
        setAppliedFilters(DEFAULT_FARMER_FILTERS);
    }, []);

    const selectColdRoom = useCallback((room: ColdRoomFacility | null) => {
        setSelectedColdRoomId(room?.id ?? null);
    }, []);

    const confirmBooking = useCallback(
        async (
            room: ColdRoomFacility,
            draft: FarmerBookingDraft,
            method: FarmerPaymentMethod,
        ): Promise<ConfirmedFarmerBooking> => {
            const days = Math.max(1, draft.durationDays || 1);
            const totalAmount =
                draft.estimatedTotal > 0
                    ? draft.estimatedTotal
                    : draft.crates * room.pricePerCratePerDay * days;

            const bookingCode = await createFarmerBooking({
                farmerId: user?.id ?? "farmer-amina",
                farmerName: user?.fullName || "Amina Okafor",
                farmerPhone: user?.phoneNumber || "0803 214 8871",
                facilityId: room.id,
                facilityName: room.name,
                facilityLocation: room.location,
                produceType: draft.produceType.trim(),
                crates: draft.crates,
                dailyRate: room.pricePerCratePerDay,
                totalFee: totalAmount,
                checkInDate: draft.checkInDate,
                checkOutDate: draft.checkOutDate,
                daysReserved: days,
            });

            setBookingDraft(null);

            return {
                id: bookingCode,
                bookingCode,
                coldRoomId: room.id,
                facilityName: room.name,
                facilityLocation: room.location,
                produceType: draft.produceType.trim(),
                crates: draft.crates,
                checkInDate: draft.checkInDate,
                checkOutDate: draft.checkOutDate,
                durationDays: days,
                totalAmount,
                paymentMethod: method,
                status: "Confirmed",
                createdAt: new Date().toISOString(),
            };
        },
        [createFarmerBooking, user],
    );

    const extendStorageRecord = useCallback(
        async (
            bookingId: string,
            extraDays: number,
            additionalFee?: number,
        ) => {
            const record = storageRecords.find((item) => item.id === bookingId);
            if (!record) return null;

            const rate =
                record.dailyRate ??
                coldRooms.find((r) => r.id === record.coldRoomId)?.pricePerCratePerDay ??
                0;
            const fee =
                typeof additionalFee === "number"
                    ? additionalFee
                    : record.crates * rate * extraDays;

            return extendFarmerStorage(bookingId, extraDays, fee);
        },
        [coldRooms, extendFarmerStorage, storageRecords],
    );

    const requestEarlyCheckout = useCallback(
        async (bookingId: string) => {
            await requestFarmerEarlyCheckout(bookingId);
        },
        [requestFarmerEarlyCheckout],
    );

    const value = useMemo<FarmerContextValue>(
        () => ({
            isReady,
            coldRooms,
            filteredRooms,
            selectedColdRoom,
            draftFilters,
            appliedFilters,
            dateRangeLabel,
            sortBy,
            viewMode,
            bookingDraft,
            storageRecords,
            activeStorageRecords,
            upcomingStorageRecords,
            completedStorageRecords,
            confirmedBookings,
            unreadNotificationsCount,
            updateDraftFilter,
            applyFilters,
            resetFilters,
            setSortBy,
            setViewMode,
            selectColdRoom,
            setBookingDraft,
            confirmBooking,
            extendStorageRecord,
            requestEarlyCheckout,
            refresh,
        }),
        [
            isReady,
            coldRooms,
            filteredRooms,
            selectedColdRoom,
            draftFilters,
            appliedFilters,
            dateRangeLabel,
            sortBy,
            viewMode,
            bookingDraft,
            storageRecords,
            activeStorageRecords,
            upcomingStorageRecords,
            completedStorageRecords,
            confirmedBookings,
            unreadNotificationsCount,
            updateDraftFilter,
            applyFilters,
            resetFilters,
            selectColdRoom,
            confirmBooking,
            extendStorageRecord,
            requestEarlyCheckout,
            refresh,
        ],
    );

    return (
        <FarmerContext.Provider value={value}>{children}</FarmerContext.Provider>
    );
};

export const useFarmer = (): FarmerContextValue => {
    const context = useContext(FarmerContext);

    if (!context) {
        throw new Error("useFarmer must be used within a FarmerProvider.");
    }

    return context;
};