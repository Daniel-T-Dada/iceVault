import { apiClient } from '@/services/api/client';

export interface CheckInProducePayload {
    bookingId: string;
    produceCondition?: string;
    temperatureCelsius?: number;
    weightKg?: number;
    crateCount?: number;
    notes?: string;
    [key: string]: unknown;
}

export interface ExtendStoragePayload {
    newEndDate: string;
    reason?: string;
}

export interface StorageRecord {
    id?: string;
    _id?: string;
    bookingId?: string;
    status?: string;
    createdAt?: string;
    updatedAt?: string;
    [key: string]: unknown;
}

export const storageService = {
    checkIn: (payload: CheckInProducePayload) =>
        apiClient.post<{ success?: boolean; data?: StorageRecord } & StorageRecord>(
            '/api/storage/check-in',
            payload,
        ),

    getMyStorage: () =>
        apiClient.get<{ success?: boolean; data?: StorageRecord[] }>(
            '/api/storage/my-storage',
        ),

    getById: (storageId: string) =>
        apiClient.get<{ success?: boolean; data?: StorageRecord } & StorageRecord>(
            `/api/storage/${encodeURIComponent(storageId)}`,
        ),

    getAll: () =>
        apiClient.get<{ success?: boolean; data?: StorageRecord[] }>(
            '/api/storage',
        ),

    requestExtension: (storageId: string, payload: ExtendStoragePayload) =>
        apiClient.patch<{ success?: boolean; data?: StorageRecord } & StorageRecord>(
            `/api/storage/${encodeURIComponent(storageId)}/extend`,
            payload,
        ),

    requestCheckout: (storageId: string) =>
        apiClient.patch<{ success?: boolean; data?: StorageRecord } & StorageRecord>(
            `/api/storage/${encodeURIComponent(storageId)}/checkout`,
        ),

    confirmCheckout: (storageId: string, payload?: Record<string, unknown>) =>
        apiClient.patch<{ success?: boolean; data?: StorageRecord } & StorageRecord>(
            `/api/storage/${encodeURIComponent(storageId)}/confirm-checkout`,
            payload,
        ),
};
