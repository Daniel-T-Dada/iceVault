


import type { FilterOption } from "@/components/dashboards/attendant/bookings/types";
import type {
    ColdRoomFacility,
    ColdRoomSortKey,
    FarmerSearchFilters,
    PaymentMethodOption,
} from "@/components/dashboards/farmer/bookings/types";

const FRESHKEEP_IMG = require("@/assets/images/dashboard/freshkeep.png");
const HERO_TOMATOES_IMG = require("@/assets/images/dashboard/agro-fresh.png");
const HERO_PEPPER_IMG = require("@/assets/images/dashboard/farmgate.png");


export const DEFAULT_FARMER_FILTERS: FarmerSearchFilters = {
    location: "Lagos",
    produceType: "all",
    crates: 20,
    checkInDate: "03/10/2026",
    checkOutDate: "03/15/2026",
    maxPricePerDay: 450,
    verifiedOnly: false,
};

export const FARMER_PRODUCE_OPTIONS: FilterOption[] = [
    { label: "All produce", value: "all" },
    { label: "Tomatoes", value: "Tomatoes" },
    { label: "Pepper", value: "Pepper" },
    { label: "Leafy greens", value: "Leafy greens" },
    { label: "Onions", value: "Onions" },
    { label: "Fruits", value: "Fruits" },
];

export const FARMER_SORT_OPTIONS: FilterOption<ColdRoomSortKey>[] = [
    { label: "Recommended", value: "recommended" },
    { label: "Lowest price", value: "price_low" },
    { label: "Nearest first", value: "distance" },
    { label: "Highest rated", value: "rating" },
];

export const FARMER_COLD_ROOMS: ColdRoomFacility[] = [
    {
        id: "cr-1",
        name: "FreshKeep Mile 12",
        location: "Mile 12 Market, Lagos",
        city: "Lagos",
        distanceKm: 1.8,
        rating: 4.9,
        reviewCount: 124,
        verified: true,
        temperatureRange: "4–10°C",
        capacityUnit: "Crates",
        produceTypes: ["Tomatoes", "Pepper", "Leafy greens"],
        totalCrates: 100,
        availableCrates: 68,
        occupancyPercent: 65,
        pricePerCratePerDay: 320,
        weeklyAvailability: [
            { dateLabel: "20 May", availableCrates: 68 },
            { dateLabel: "21 May", availableCrates: 62 },
            { dateLabel: "22 May", availableCrates: 58 },
            { dateLabel: "23 May", availableCrates: 54 },
            { dateLabel: "24 May", availableCrates: 50 },
        ],
        image: FRESHKEEP_IMG,
        coordinates: { latitude: 6.6063, longitude: 3.3902 },
    },
    {
        id: "cr-2",
        name: "Agro-Fresh Thermal Hub",
        location: "Ketu, Lagos",
        city: "Lagos",
        distanceKm: 3.2,
        rating: 4.8,
        reviewCount: 89,
        verified: true,
        temperatureRange: "2–8°C",
        capacityUnit: "Crates",
        produceTypes: ["Tomatoes", "Onions", "Fruits"],
        totalCrates: 120,
        availableCrates: 92,
        occupancyPercent: 51,
        pricePerCratePerDay: 280,
        weeklyAvailability: [
            { dateLabel: "20 May", availableCrates: 92 },
            { dateLabel: "21 May", availableCrates: 88 },
            { dateLabel: "22 May", availableCrates: 84 },
            { dateLabel: "23 May", availableCrates: 79 },
            { dateLabel: "24 May", availableCrates: 76 },
        ],
        image: HERO_TOMATOES_IMG,
        coordinates: { latitude: 6.5975, longitude: 3.3833 },
    },
    {
        id: "cr-3",
        name: "FarmGate Solar Coldroom",
        location: "Epe, Lagos",
        city: "Lagos",
        distanceKm: 5.8,
        rating: 4.4,
        reviewCount: 47,
        verified: false,
        temperatureRange: "5–12°C",
        capacityUnit: "Crates",
        produceTypes: ["Pepper", "Fruits", "Leafy greens"],
        totalCrates: 90,
        availableCrates: 64,
        occupancyPercent: 31,
        pricePerCratePerDay: 250,
        weeklyAvailability: [
            { dateLabel: "20 May", availableCrates: 64 },
            { dateLabel: "21 May", availableCrates: 60 },
            { dateLabel: "22 May", availableCrates: 55 },
            { dateLabel: "23 May", availableCrates: 52 },
            { dateLabel: "24 May", availableCrates: 48 },
        ],
        image: HERO_PEPPER_IMG,
        coordinates: { latitude: 6.5841, longitude: 3.9833 },
    },
];

export const FARMER_PAYMENT_OPTIONS: PaymentMethodOption[] = [
    {
        value: "bank_transfer",
        title: "Bank transfer",
        subtitle: "Confirm instantly with your reference",
    },
    {
        value: "cash",
        title: "Cash at facility",
        subtitle: "Operator records payment on arrival",
    },
    {
        value: "card",
        title: "Card · test gateway",
        subtitle: "Secure test-mode card payment",
    },
];

export const ICE_VAULT_BANK_DETAILS = {
    accountName: "ICE VAULT",
    accountNumber: "0123456789",
    bankName: "Providus Bank",
    referenceNote: "Use your phone number as reference",
};