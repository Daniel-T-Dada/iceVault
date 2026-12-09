import { apiClient } from '@/services/api/client';

export interface OperatorProfile {
    id?: string;
    _id?: string;
    fullName?: string;
    email?: string;
    phoneNumber?: string;
    facilityName?: string;
    location?: string;
    [key: string]: unknown;
}

export interface UpdateOperatorProfilePayload {
    fullName?: string;
    phoneNumber?: string;
    facilityName?: string;
    location?: string;
    [key: string]: unknown;
}

export interface OperatorDashboardResponse {
    success?: boolean;
    data?: Record<string, unknown>;
    [key: string]: unknown;
}

export const operatorService = {
    getProfile: () =>
        apiClient.get<{ success?: boolean; data?: OperatorProfile } & OperatorProfile>(
            '/api/operators/profile',
        ),

    updateProfile: (payload: UpdateOperatorProfilePayload) =>
        apiClient.patch<{ success?: boolean; data?: OperatorProfile } & OperatorProfile>(
            '/api/operators/profile',
            payload,
        ),

    getDashboard: () =>
        apiClient.get<OperatorDashboardResponse>('/api/operators/dashboard'),
};
