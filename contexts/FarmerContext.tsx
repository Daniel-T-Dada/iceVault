

import type {
    ColdRoomFacility,
    ColdRoomSortKey,
    ColdRoomViewMode,
    ConfirmedFarmerBooking,
    FarmerBookingDraft,
    FarmerPaymentMethod,
    FarmerSearchFilters,
} from "@/components/dashboards/farmer/bookings/types";
import {
    DEFAULT_FARMER_FILTERS,
    FARMER_COLD_ROOMS,
} from "@/constants/farmer";
import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";

const toIsoDisplayDate = (mmDdYyyy: string): string => {
    const parts = mmDdYyyy.trim().split("/");
    if (parts.length !== 3) return mmDdYyyy.trim();
    const [month, day, year] = parts;
    if (year.length !== 4) return mmDdYyyy.trim();
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};

interface FarmerContextValue {
    draftFilters: FarmerSearchFilters;
    appliedFilters: FarmerSearchFilters;
    dateRangeLabel: string;
    sortBy: ColdRoomSortKey;
    viewMode: ColdRoomViewMode;
    filteredRooms: ColdRoomFacility[];
    selectedColdRoom: ColdRoomFacility | null;
    bookingDraft: FarmerBookingDraft | null;
    confirmedBookings: ConfirmedFarmerBooking[];
    latestConfirmedBooking: ConfirmedFarmerBooking | null;
    confirmBooking: (
        room: ColdRoomFacility,
        draft: FarmerBookingDraft,
        paymentMethod: FarmerPaymentMethod,
    ) => ConfirmedFarmerBooking;
    setBookingDraft: (draft: FarmerBookingDraft | null) => void;
    updateDraftFilter: <K extends keyof FarmerSearchFilters>(
        key: K,
        value: FarmerSearchFilters[K],
    ) => void;
    applyFilters: () => void;
    setSortBy: (sort: ColdRoomSortKey) => void;
    setViewMode: (mode: ColdRoomViewMode) => void;
    selectColdRoom: (room: ColdRoomFacility | null) => void;
    resetFilters: () => void;
}

const FarmerContext = createContext<FarmerContextValue | undefined>(undefined);

const buildFacilitySuffix = (facilityName: string): string => {
    const words = facilityName.trim().split(/\s+/);
    const lastWord = words[words.length - 1] ?? "IV";
    if (/^\d+$/.test(lastWord) && words.length > 1) {
        return `${words[words.length - 2][0]?.toUpperCase() ?? "M"}${lastWord}`;
    }
    return lastWord.slice(0, 3).toUpperCase();
};

const generateBookingCode = (facilityName: string, sequence: number): string => {
    const numericPart = String(1105 + sequence).padStart(4, "0");
    const suffix = buildFacilitySuffix(facilityName);
    return `CR-${numericPart}-${suffix}`;
};

export const FarmerProvider = ({ children }: { children: ReactNode }) => {
    const [confirmedBookings, setConfirmedBookings] = useState<
        ConfirmedFarmerBooking[]
    >([]);
    const [bookingDraft, setBookingDraft] =
        useState<FarmerBookingDraft | null>(null);
    const [draftFilters, setDraftFilters] = useState<FarmerSearchFilters>(
        DEFAULT_FARMER_FILTERS,
    );
    const [appliedFilters, setAppliedFilters] = useState<FarmerSearchFilters>(
        DEFAULT_FARMER_FILTERS,
    );
    const [sortBy, setSortBy] = useState<ColdRoomSortKey>("recommended");
    const [viewMode, setViewMode] = useState<ColdRoomViewMode>("list");
    const [selectedColdRoom, setSelectedColdRoom] =
        useState<ColdRoomFacility | null>(null);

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
        setSortBy("recommended");
    }, []);

    const dateRangeLabel = useMemo(() => {
        const start = toIsoDisplayDate(appliedFilters.checkInDate);
        const end = toIsoDisplayDate(appliedFilters.checkOutDate);
        if (start && end) return `${start} to ${end}`;
        return start || end || "Flexible dates";
    }, [appliedFilters.checkInDate, appliedFilters.checkOutDate]);

    const filteredRooms = useMemo(() => {
        const locationQuery = appliedFilters.location.trim().toLowerCase();

        const matches = FARMER_COLD_ROOMS.filter((room) => {
            const matchesLocation =
                !locationQuery ||
                room.location.toLowerCase().includes(locationQuery) ||
                room.city.toLowerCase().includes(locationQuery) ||
                room.name.toLowerCase().includes(locationQuery);

            const matchesProduce =
                appliedFilters.produceType === "all" ||
                room.produceTypes.some(
                    (item) =>
                        item.toLowerCase() === appliedFilters.produceType.toLowerCase(),
                );

            const matchesCrates =
                appliedFilters.crates <= 0 ||
                room.availableCrates >= appliedFilters.crates;

            const matchesMaxPrice =
                appliedFilters.maxPricePerDay === null ||
                appliedFilters.maxPricePerDay <= 0 ||
                room.pricePerCratePerDay <= appliedFilters.maxPricePerDay;

            const matchesVerified =
                !appliedFilters.verifiedOnly || room.verified;

            return (
                matchesLocation &&
                matchesProduce &&
                matchesCrates &&
                matchesMaxPrice &&
                matchesVerified
            );
        });

        const sorted = [...matches];
        switch (sortBy) {
            case "price_low":
                sorted.sort((a, b) => a.pricePerCratePerDay - b.pricePerCratePerDay);
                break;
            case "distance":
                sorted.sort((a, b) => a.distanceKm - b.distanceKm);
                break;
            case "rating":
                sorted.sort((a, b) => b.rating - a.rating);
                break;
            case "recommended":
            default:
                break;
        }

        return sorted;
    }, [appliedFilters, sortBy]);

    const confirmBooking = useCallback(
        (
            room: ColdRoomFacility,
            draft: FarmerBookingDraft,
            paymentMethod: FarmerPaymentMethod,
        ): ConfirmedFarmerBooking => {
            const bookingCode = generateBookingCode(
                room.name,
                confirmedBookings.length,
            );

            const newBooking: ConfirmedFarmerBooking = {
                id: `fb-${Date.now()}`,
                bookingCode,
                coldRoomId: room.id,
                facilityName: room.name,
                facilityLocation: room.location,
                produceType: draft.produceType,
                crates: draft.crates,
                checkInDate: draft.checkInDate,
                checkOutDate: draft.checkOutDate,
                durationDays: draft.durationDays,
                totalAmount: draft.estimatedTotal,
                paymentMethod,
                status: "Confirmed",
                createdAt: new Date().toISOString(),
            };

            setConfirmedBookings((prev) => [newBooking, ...prev]);
            setBookingDraft(null);
            return newBooking;
        },
        [confirmedBookings.length],
    );

    const latestConfirmedBooking = confirmedBookings[0] ?? null;

    

    const value = useMemo<FarmerContextValue>(
        () => ({
            draftFilters,
            appliedFilters,
            dateRangeLabel,
            sortBy,
            viewMode,
            filteredRooms,
            selectedColdRoom,
            bookingDraft,
            confirmedBookings,
            latestConfirmedBooking,
            confirmBooking,
            setBookingDraft,
            updateDraftFilter,
            applyFilters,
            setSortBy,
            setViewMode,
            selectColdRoom: setSelectedColdRoom,
            resetFilters,
        }),
        [
            draftFilters,
            appliedFilters,
            dateRangeLabel,
            sortBy,
            viewMode,
            filteredRooms,
            selectedColdRoom,
            updateDraftFilter,
            applyFilters,
            resetFilters,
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