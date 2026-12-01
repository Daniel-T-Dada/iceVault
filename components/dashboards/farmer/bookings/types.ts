import type { ImageProps } from "expo-image";

export type ColdRoomViewMode = "list" | "map";

export type ColdRoomSortKey =
    | "recommended"
    | "price_low"
    | "distance"
    | "rating";

export interface DailyCrateAvailability {
    dateLabel: string;
    availableCrates: number;
}

export interface ColdRoomFacility {
    id: string;
    name: string;
    location: string;
    city: string;
    distanceKm: number;
    rating: number;
    reviewCount: number;
    verified: boolean;
    temperatureRange: string;
    capacityUnit: string;
    produceTypes: string[];
    totalCrates: number;
    availableCrates: number;
    occupancyPercent: number;
    pricePerCratePerDay: number;
    weeklyAvailability: DailyCrateAvailability[];
    image: ImageProps["source"];
    coordinates: {
        latitude: number;
        longitude: number;
    };
}

export interface FarmerSearchFilters {
    location: string;
    produceType: string;
    crates: number;
    checkInDate: string;
    checkOutDate: string;
    maxPricePerDay: number | null;
    verifiedOnly: boolean;
}

export type ReservationDrawerStep = 1 | 2 | 3;

export type ReserveDrawerView = "details" | "review" | "payment" | "confirmed";

export type FarmerPaymentMethod = "bank_transfer" | "cash" | "card";

export interface PaymentMethodOption {
    value: FarmerPaymentMethod;
    title: string;
    subtitle: string;
}

export interface FarmerBookingDraft {
    coldRoomId: string;
    produceType: string;
    crates: number;
    checkInDate: string;
    checkOutDate: string;
    durationDays: number;
    estimatedTotal: number;
    paymentMethod?: FarmerPaymentMethod;
}

export interface ConfirmedFarmerBooking {
    id: string;
    bookingCode: string;
    coldRoomId: string;
    facilityName: string;
    facilityLocation: string;
    produceType: string;
    crates: number;
    checkInDate: string;
    checkOutDate: string;
    durationDays: number;
    totalAmount: number;
    paymentMethod: FarmerPaymentMethod;
    status: "Confirmed" | "Active" | "Completed";
    createdAt: string;
}