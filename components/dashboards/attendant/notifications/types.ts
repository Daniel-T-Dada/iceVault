


export type NotificationCategory =
    | "booking_received"
    | "checkin_request"
    | "checked_in"
    | "checkout_completed"
    | "early_checkout_submitted"
    | "extension_requested"
    | "extension_granted";

export interface AttendantNotification {
    id: string;
    category: NotificationCategory;
    title: string;
    message: string;
    timestamp: string;
    isRead: boolean;
    bookingId?: string;
}