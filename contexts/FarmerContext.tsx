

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
import { useAuth } from "@/contexts/AuthContext";
import { USE_MOCK_AUTH } from "@/services/api/config";
import { bookingService, type BookingRecord } from "@/services/bookings/bookingService";
import { paymentService, type PaymentMethod } from "@/services/payments/paymentService";
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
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
    isLoadingBookings: boolean;
    bookingsError: string | null;
    refreshBookings: () => Promise<void>;
    confirmBooking: (
        room: ColdRoomFacility,
        draft: FarmerBookingDraft,
        paymentMethod: FarmerPaymentMethod,
    ) => Promise<ConfirmedFarmerBooking>;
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

const mapApiBookingToConfirmed = (
    record: BookingRecord,
    index: number,
): ConfirmedFarmerBooking => {
    const id = String(record.id ?? record._id ?? `remote-${index}`);
    const facilityName = String(record.facilityName ?? "Cold Room Facility");
    const rawStatus = String(record.status ?? "Confirmed").toLowerCase();
    const status: ConfirmedFarmerBooking["status"] =
        rawStatus === "active" || rawStatus === "checked_in"
            ? "Active"
            : rawStatus === "completed" || rawStatus === "checked_out"
              ? "Completed"
              : "Confirmed";

    return {
        id,
        bookingCode: String(
            record.bookingCode ?? generateBookingCode(facilityName, index),
        ),
        coldRoomId: String(record.facilityId ?? record.coldRoomId ?? ""),
        facilityName,
        facilityLocation: String(record.facilityLocation ?? ""),
        produceType: String(record.produceType ?? "Mixed Produce"),
        crates: Number(record.crateCount ?? record.crates ?? 1),
        checkInDate: String(record.startDate ?? record.checkInDate ?? ""),
        checkOutDate: String(record.endDate ?? record.checkOutDate ?? ""),
        durationDays: Number(record.durationDays ?? 1),
        totalAmount: Number(record.totalAmount ?? 0),
        paymentMethod:
            (record.paymentMethod as FarmerPaymentMethod | undefined) ??
            "bank_transfer",
        status,
        createdAt: String(record.createdAt ?? new Date().toISOString()),
    };
};

export const FarmerProvider = ({ children }: { children: ReactNode }) => {
    const { isAuthenticated } = useAuth();
    const [confirmedBookings, setConfirmedBookings] = useState<
        ConfirmedFarmerBooking[]
    >([]);
    const [isLoadingBookings, setIsLoadingBookings] = useState(false);
    const [bookingsError, setBookingsError] = useState<string | null>(null);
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

    const refreshBookings = useCallback(async () => {
        if (USE_MOCK_AUTH || !isAuthenticated) return;

        setIsLoadingBookings(true);
        setBookingsError(null);
        try {
            const res = await bookingService.getMyBookings();
            const list = Array.isArray(res.data) ? res.data : [];
            setConfirmedBookings(list.map(mapApiBookingToConfirmed));
        } catch (error) {
            setBookingsError(
                error instanceof Error
                    ? error.message
                    : "Failed to load bookings.",
            );
        } finally {
            setIsLoadingBookings(false);
        }
    }, [isAuthenticated]);

    useEffect(() => {
        refreshBookings();
    }, [refreshBookings]);

    const confirmBooking = useCallback(
        async (
            room: ColdRoomFacility,
            draft: FarmerBookingDraft,
            paymentMethod: FarmerPaymentMethod,
        ): Promise<ConfirmedFarmerBooking> => {
            const bookingCode = generateBookingCode(
                room.name,
                confirmedBookings.length,
            );

            let remoteId: string | undefined;

            if (!USE_MOCK_AUTH && isAuthenticated) {
                const created = await bookingService.create({
                    facilityId: room.id,
                    facilityName: room.name,
                    facilityLocation: room.location,
                    produceType: draft.produceType,
                    crateCount: draft.crates,
                    startDate: toIsoDisplayDate(draft.checkInDate),
                    endDate: toIsoDisplayDate(draft.checkOutDate),
                    durationDays: draft.durationDays,
                    totalAmount: draft.estimatedTotal,
                    paymentMethod,
                });

                remoteId = created.data?.id ?? created.data?._id ?? created.id ?? created._id;

                if (remoteId && paymentMethod !== "cash") {
                    const apiMethod: PaymentMethod =
                        paymentMethod === "card" ? "card" : "bank_transfer";
                    await paymentService.initiate({
                        bookingId: String(remoteId),
                        method: apiMethod,
                        amount: Math.round(draft.estimatedTotal * 100),
                        transactionReference: `IV-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
                    });
                }
            }

            const newBooking: ConfirmedFarmerBooking = {
                id: remoteId ? String(remoteId) : `fb-${Date.now()}`,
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
        [confirmedBookings.length, isAuthenticated],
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
            isLoadingBookings,
            bookingsError,
            refreshBookings,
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
            bookingDraft,
            confirmedBookings,
            latestConfirmedBooking,
            isLoadingBookings,
            bookingsError,
            refreshBookings,
            confirmBooking,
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