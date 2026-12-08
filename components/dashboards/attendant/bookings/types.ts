


export type BookingStatus =
    | "pending_checkin"
    | "confirmed"
    | "in_storage"
    | "pending_checkout"
    | "checked_out"
    | "completed"
    | "cancelled";

export interface BookingRecord {
    id: string;
    bookingCode: string;
    farmerName: string;
    phoneNumber: string;
    produce: string;
    produceCategory?: string;
    crates: number;
    storageUnits?: number;
    storageDates: string;
    durationLabel?: string;
    daysReserved?: number;
    dailyRate: string;
    outstandingFees?: string;
    createdDate: string;
    expectedDate: string;
    expectedTime: string;
    facilityName: string;
    facilityLocation: string;
    chillerSlot: string;
    status: BookingStatus;
    notes?: string;
}

export interface FilterOption<T extends string = string> {
    label: string;
    value: T;
}