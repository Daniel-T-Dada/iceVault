import { apiClient } from '@/services/api/client';

export type PaymentMethod = 'card' | 'mobile_money' | 'bank_transfer';

export interface InitiatePaymentPayload {
    bookingId: string;
    method: PaymentMethod;
    /** Amount in kobo */
    amount: number;
    transactionReference: string;
}

export interface PaymentRecord {
    id?: string;
    _id?: string;
    bookingId: string;
    method: PaymentMethod;
    amount: number;
    transactionReference: string;
    status: string;
    createdAt?: string;
    updatedAt?: string;
    [key: string]: unknown;
}

export const paymentService = {
    initiate: (payload: InitiatePaymentPayload) =>
        apiClient.post<{ success?: boolean; data?: PaymentRecord } & PaymentRecord>(
            '/api/payments/initiate',
            payload,
        ),

    confirm: (paymentId: string, payload?: Record<string, unknown>) =>
        apiClient.post<{ success?: boolean; data?: PaymentRecord } & PaymentRecord>(
            `/api/payments/${encodeURIComponent(paymentId)}/confirm`,
            payload,
        ),

    getById: (paymentId: string) =>
        apiClient.get<{ success?: boolean; data?: PaymentRecord } & PaymentRecord>(
            `/api/payments/${encodeURIComponent(paymentId)}`,
        ),

    getMyPayments: () =>
        apiClient.get<{ success?: boolean; data?: PaymentRecord[] }>(
            '/api/payments/my-payments',
        ),

    getHistory: () =>
        apiClient.get<{ success?: boolean; data?: PaymentRecord[] }>(
            '/api/payments/history',
        ),
};
