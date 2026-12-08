


import type { ComponentProps } from "react";
import type { Ionicons } from "@expo/vector-icons";

export type StorageRecordTab = "active" | "upcoming" | "completed";

export type StorageRecordStatus = "confirmed" | "checked-in" | "completed";

export type ManageStorageDrawerView =
    | "manage"
    | "extend"
    | "extended"
    | "checkout_review"
    | "checkout_requested";

export interface StorageExtensionReceipt {
    bookingCode: string;
    facilityName: string;
    crates: number;
    extraDays: number;
    additionalFee: number;
    previousCheckout: string;
    newCheckout: string;
}

export interface StorageOverviewStat {
    id: string;
    icon: ComponentProps<typeof Ionicons>["name"];
    label: string;
    value: string;
    caption: string;
}

export interface FarmerStorageRecord {
    id: string;
    bookingCode: string;
    coldRoomId: string;
    produceType: string;
    crates: number;
    facilityName: string;
    status: StorageRecordStatus;
    category: StorageRecordTab;
    storagePeriod: string;
    totalFee: number;
    dailyRate?: number;
    checkInDateLabel?: string;
    checkOutDateLabel?: string;
    availableExtensionDays?: number;
    earlyCheckoutRequested?: boolean;
    daysUsed?: number;
    totalDays?: number;
    temperatureRange?: string;
    conditionLabel?: string;
    completedDateLabel?: string;
}

export interface CheckoutReminderData {
    recordId: string;
    dayNumber: string;
    monthLabel: string;
    weekdayLabel: string;
    message: string;
    lastCheckedLabel: string;
}

