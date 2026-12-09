import { apiClient } from '@/services/api/client';

export interface CreateBookingPayload {
    facilityId: string;
    produceType: string;
    quantityKg?: number;
    crateCount?: number;
    startDate: string;
    endDate: string;
    notes?: string;
    [key: string]: unknown;
}

export interface UpdateBookingStatusPayload {
    status: 'confirmed' | 'rejected';
    reason?: string;
}

export interface BookingRecord {
    id?: string;
    _id?: string;
    facilityId?: string;
    status?: string;
    createdAt?: string;
    updatedAt?: string;
    [key: string]: unknown;
}

export const bookingService = {
    create: (payload: CreateBookingPayload) =>
        apiClient.post<{ success?: boolean; data?: BookingRecord } & BookingRecord>(
            '/api/bookings',
            payload,
        ),

    getMyBookings: () =>
        apiClient.get<{ success?: boolean; data?: BookingRecord[] }>(
            '/api/bookings/my-bookings',
        ),

    getById: (bookingId: string) =>
        apiClient.get<{ success?: boolean; data?: BookingRecord } & BookingRecord>(
            `/api/bookings/${encodeURIComponent(bookingId)}`,
        ),

    cancel: (bookingId: string, reason?: string) =>
        apiClient.patch<{ success?: boolean; data?: BookingRecord } & BookingRecord>(
            `/api/bookings/${encodeURIComponent(bookingId)}/cancel`,
            reason ? { reason } : undefined,
        ),

    updateStatus: (bookingId: string, payload: UpdateBookingStatusPayload) =>
        apiClient.patch<{ success?: boolean; data?: BookingRecord } & BookingRecord>(
            `/api/bookings/${encodeURIComponent(bookingId)}/status`,
            payload,
        ),
};
