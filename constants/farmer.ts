


import type { FilterOption } from "@/components/dashboards/attendant/bookings/types";
import type {
    ColdRoomFacility,
    ColdRoomSortKey,
    FarmerSearchFilters,
    PaymentMethodOption,
} from "@/components/dashboards/farmer/bookings/types";

import type {
    CheckoutReminderData,
    FarmerStorageRecord,
    StorageOverviewStat,
} from "@/components/dashboards/farmer/storage/types";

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

export const FARMER_STORAGE_OVERVIEW_STATS: StorageOverviewStat[] = [
    {
        id: "stat-crates",
        icon: "cube-outline",
        label: "Produce in storage",
        value: "174 crates",
        caption: "Across nearby facilities",
    },
    {
        id: "stat-bookings",
        icon: "snow-outline",
        label: "Active bookings",
        value: "9",
        caption: "All temperatures stable",
    },
    {
        id: "stat-value",
        icon: "receipt-outline",
        label: "Total storage value",
        value: "₦256,960",
        caption: "Current booking fees",
    },
    {
        id: "stat-checkout",
        icon: "calendar-outline",
        label: "Next checkout",
        value: "25 May",
        caption: "2 days remaining",
    },
];

export const INITIAL_FARMER_STORAGE_RECORDS: FarmerStorageRecord[] = [
    {
        id: "sr-1",
        bookingCode: "CR-1105-M12",
        coldRoomId: "cr-1",
        produceType: "Tomatoes",
        crates: 20,
        facilityName: "FreshKeep Mile 12",
        status: "confirmed",
        category: "active",
        storagePeriod: "20 May 2025 - 25 May 2025",
        totalFee: 32000,
        checkInDateLabel: "20 May 2025",
        checkOutDateLabel: "25 May 2025",
        availableExtensionDays: 5,
    },
    {
        id: "sr-2",
        bookingCode: "CR-2912-M12",
        coldRoomId: "cr-1",
        produceType: "Pepper",
        crates: 18,
        facilityName: "FreshKeep Mile 12",
        status: "checked-in",
        category: "active",
        storagePeriod: "20 May 2025 - 24 May 2025",
        totalFee: 23040,
        checkInDateLabel: "20 May 2025",
        checkOutDateLabel: "24 May 2025",
        availableExtensionDays: 5,
        daysUsed: 3,
        totalDays: 4,
        temperatureRange: "4–10°C",
        conditionLabel: "Condition good",
    },
    {
        id: "sr-3",
        bookingCode: "CR-2908-M12",
        coldRoomId: "cr-1",
        produceType: "Leafy greens",
        crates: 12,
        facilityName: "FreshKeep Mile 12",
        status: "confirmed",
        category: "active",
        storagePeriod: "20 May 2025 - 23 May 2025",
        totalFee: 11520,
        checkInDateLabel: "20 May 2025",
    },
    {
        id: "sr-4",
        bookingCode: "CR-3014-KTU",
        coldRoomId: "cr-2",
        produceType: "Onions",
        crates: 30,
        facilityName: "Agro-Fresh Thermal Hub",
        status: "confirmed",
        category: "upcoming",
        storagePeriod: "28 May 2025 - 03 Jun 2025",
        totalFee: 50400,
        checkInDateLabel: "28 May 2025",
    },
    {
        id: "sr-5",
        bookingCode: "CR-1042-M12",
        coldRoomId: "cr-1",
        produceType: "Tomatoes",
        crates: 25,
        facilityName: "FreshKeep Mile 12",
        status: "completed",
        category: "completed",
        storagePeriod: "08 May 2025 - 13 May 2025",
        totalFee: 40000,
        completedDateLabel: "Checked out on 13 May 2025",
    },
];

export const FARMER_CHECKOUT_REMINDER: CheckoutReminderData = {
    recordId: "sr-1",
    dayNumber: "25",
    monthLabel: "MAY",
    weekdayLabel: "FRIDAY",
    message:
        "Your tomatoes at FreshKeep Mile 12 are scheduled for checkout in 2 days.",
    lastCheckedLabel: "Last checked today at 8:42 AM",
};