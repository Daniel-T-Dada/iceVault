


export type BookingStatus =
    | "pending_checkin"
    | "in_storage"
    | "pending_checkout"
    | "checked_out";

export interface BookingRecord {
    id: string;
    bookingCode: string;
    farmerName: string;
    phoneNumber: string;
    produce: string;
    produceCategory: string;
    crates: number;
    createdDate: string;
    expectedDate: string;
    expectedTime: string;
    storageDates: string;
    durationLabel: string;
    dailyRate: string;
    facilityName: string;
    facilityLocation: string;
    chillerSlot: string;
    notes?: string;
    status: BookingStatus;
}

export interface FilterOption<T extends string = string> {
    label: string;
    value: T;
}