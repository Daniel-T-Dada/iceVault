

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
    INITIAL_FARMER_STORAGE_RECORDS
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

import type { FarmerStorageRecord } from "@/components/dashboards/farmer/storage/types";

const toIsoDisplayDate = (mmDdYyyy: string): string => {
    const parts = mmDdYyyy.trim().split("/");
    if (parts.length !== 3) return mmDdYyyy.trim();
    const [month, day, year] = parts;
    if (year.length !== 4) return mmDdYyyy.trim();
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};


const MONTH_NAMES = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
] as const;

const shiftDisplayDate = (rawDate: string, daysToAdd: number): string => {
    const trimmed = rawDate.trim();

    // Handles "25 May 2025"
    const textParts = trimmed.split(/\s+/);
    if (textParts.length === 3) {
        const day = Number(textParts[0]);
        const monthIndex = MONTH_NAMES.findIndex(
            (m) => m.toLowerCase() === textParts[1].slice(0, 3).toLowerCase(),
        );
        const year = Number(textParts[2]);

        if (
            Number.isInteger(day) &&
            monthIndex >= 0 &&
            Number.isInteger(year)
        ) {
            const updated = new Date(year, monthIndex, day + daysToAdd);
            const nextDay = String(updated.getDate()).padStart(2, "0");
            const nextMonth = MONTH_NAMES[updated.getMonth()];
            return `${nextDay} ${nextMonth} ${updated.getFullYear()}`;
        }
    }

    // Handles "MM/DD/YYYY"
    const slashParts = trimmed.split("/");
    if (slashParts.length === 3) {
        const month = Number(slashParts[0]);
        const day = Number(slashParts[1]);
        const year = Number(slashParts[2]);

        if (
            Number.isInteger(month) &&
            Number.isInteger(day) &&
            Number.isInteger(year)
        ) {
            const updated = new Date(year, month - 1, day + daysToAdd);
            const nextMonth = String(updated.getMonth() + 1).padStart(2, "0");
            const nextDay = String(updated.getDate()).padStart(2, "0");
            return `${nextMonth}/${nextDay}/${updated.getFullYear()}`;
        }
    }

    return trimmed;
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
    storageRecords: FarmerStorageRecord[]
    requestEarlyCheckout: (recordId: string) => void;
    extendStorageRecord: (
        recordId: string,
        extraDays: number,
        additionalFee: number,
    ) => { previousCheckout: string; newCheckout: string } | null;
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
        ConfirmedFarmerBooking[]>([]);
    const [storageOverrides, setStorageOverrides] = useState<
        Record<string, Partial<FarmerStorageRecord>>>({});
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

    const storageRecords = useMemo<FarmerStorageRecord[]>(() => {
        const newRecords: FarmerStorageRecord[] = confirmedBookings.map(
            (booking) => ({
                id: booking.id,
                bookingCode: booking.bookingCode,
                coldRoomId: booking.coldRoomId,
                produceType: booking.produceType,
                crates: booking.crates,
                facilityName: booking.facilityName,
                status: "confirmed",
                category: "active",
                storagePeriod: `${booking.checkInDate} - ${booking.checkOutDate}`,
                totalFee: booking.totalAmount,
                checkInDateLabel: booking.checkInDate,
                checkOutDateLabel: booking.checkOutDate,
                availableExtensionDays: 5,
            }),
        );

        const existingCodes = new Set(newRecords.map((item) => item.bookingCode));
        const seeded = INITIAL_FARMER_STORAGE_RECORDS.filter(
            (item) => !existingCodes.has(item.bookingCode),
        );

        return [...newRecords, ...seeded].map((record) =>
            storageOverrides[record.id]
                ? { ...record, ...storageOverrides[record.id] }
                : record,
        );
    }, [confirmedBookings, storageOverrides]);

    const extendStorageRecord = useCallback(
        (
            recordId: string,
            extraDays: number,
            additionalFee: number,
        ): { previousCheckout: string; newCheckout: string } | null => {
            const target = storageRecords.find((item) => item.id === recordId);
            if (!target) return null;

            const periodParts = target.storagePeriod.split(" - ");
            const currentStart =
                target.checkInDateLabel ?? periodParts[0]?.trim() ?? "";
            const currentEnd =
                target.checkOutDateLabel ?? periodParts[1]?.trim() ?? "";
            const nextEnd = shiftDisplayDate(currentEnd, extraDays);
            const currentExtension = target.availableExtensionDays ?? 5;

            setStorageOverrides((prev) => ({
                ...prev,
                [recordId]: {
                    ...prev[recordId],
                    checkOutDateLabel: nextEnd,
                    storagePeriod: currentStart
                        ? `${currentStart} - ${nextEnd}`
                        : target.storagePeriod,
                    totalFee: target.totalFee + additionalFee,
                    totalDays:
                        target.totalDays !== undefined
                            ? target.totalDays + extraDays
                            : undefined,
                    availableExtensionDays: Math.max(0, currentExtension - extraDays),
                },
            }));

            return {
                previousCheckout: currentEnd,
                newCheckout: nextEnd,
            };
        },
        [storageRecords],
    );

    const requestEarlyCheckout = useCallback((recordId: string) => {
        setStorageOverrides((prev) => ({
            ...prev,
            [recordId]: {
                ...prev[recordId],
                earlyCheckoutRequested: true,
            },
        }));
    }, []);
    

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
            storageRecords,
            requestEarlyCheckout,
            extendStorageRecord,
            confirmBooking,
            setBookingDraft,
            updateDraftFilter,
            applyFilters,
            setSortBy,
            setViewMode,
            selectColdRoom: setSelectedColdRoom,
            resetFilters,
        }),
        [draftFilters, appliedFilters, dateRangeLabel, sortBy, viewMode, filteredRooms, selectedColdRoom, bookingDraft, confirmedBookings, latestConfirmedBooking, storageRecords, requestEarlyCheckout, extendStorageRecord, confirmBooking, updateDraftFilter, applyFilters, resetFilters],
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