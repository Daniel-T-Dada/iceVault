import type { BookingRecord } from "@/components/dashboards/attendant/bookings/types";
import type { FarmerStorageRecord } from "@/components/dashboards/farmer/storage/types";
import { getDatabase, initDatabase } from "@/services/database";
import {
    bookingRepository,
    toAttendantBookingRecord,
    toFarmerStorageRecord,
} from "@/services/vault/bookingRepository";
import {
    facilityRepository,
    type FacilityRecord,
} from "@/services/vault/facilityRepository";
import {
    notificationRepository,
    type VaultNotification,
} from "@/services/vault/notificationRepository";
import { runVaultSync } from "@/services/vault/syncEngine";
import type { UserRole } from "@/types/auth";
import { create } from "zustand";

interface IceVaultStore {
    isReady: boolean;
    isSyncing: boolean;
    authToken: string | null;
    pendingSyncCount: number;
    facilities: FacilityRecord[];
    attendantBookings: BookingRecord[];
    farmerRecords: FarmerStorageRecord[];
    notifications: VaultNotification[];

    setAuthToken: (token: string | null) => void;
    refresh: () => Promise<void>;
    syncNow: (token?: string | null) => Promise<void>;

    createFarmerBooking: (
        input: Parameters<typeof bookingRepository.createBooking>[1],
    ) => Promise<string>;
    extendFarmerStorage: (
        bookingId: string,
        extraDays: number,
        additionalFee: number,
    ) => Promise<{ previousCheckout: string; newCheckout: string } | null>;
    requestFarmerEarlyCheckout: (bookingId: string) => Promise<void>;

    confirmAttendantCheckIn: (
        bookingId: string,
        payload: Parameters<typeof bookingRepository.confirmCheckIn>[2],
    ) => Promise<void>;
    confirmAttendantCheckOut: (
        bookingId: string,
        attendantName: string,
    ) => Promise<void>;

    markNotificationRead: (notificationId: string) => Promise<void>;
    markAllNotificationsRead: (role?: UserRole) => Promise<void>;
}

export const useIceVaultStore = create<IceVaultStore>()((set, get) => ({
    isReady: false,
    isSyncing: false,
    authToken: null,
    pendingSyncCount: 0,
    facilities: [],
    attendantBookings: [],
    farmerRecords: [],
    notifications: [],

    setAuthToken: (token) => {
        set({ authToken: token });
    },

    refresh: async () => {
        await initDatabase();
        const db = await getDatabase();

        const [facilities, bookingRows, notifications, pendingRow] =
            await Promise.all([
                facilityRepository.getAll(db),
                bookingRepository.getAllRows(db),
                notificationRepository.getAll(db),
                db.getFirstAsync<{ count: number }>(
                    `SELECT COUNT(*) as count FROM sync_outbox WHERE status = 'pending'`,
                ),
            ]);

        set({
            isReady: true,
            facilities,
            attendantBookings: bookingRows.map(toAttendantBookingRecord),
            farmerRecords: bookingRows.map(toFarmerStorageRecord),
            notifications,
            pendingSyncCount: pendingRow?.count ?? 0,
        });
    },

    syncNow: async (token) => {
        const activeToken = token !== undefined ? token : get().authToken;
        if (token !== undefined) {
            set({ authToken: token });
        }

        if (get().isSyncing) return;
        set({ isSyncing: true });

        try {
            const db = await getDatabase();
            const { pendingCount } = await runVaultSync(db, activeToken);
            set({ pendingSyncCount: pendingCount });
            await get().refresh();
        } finally {
            set({ isSyncing: false });
        }
    },

    createFarmerBooking: async (input) => {
        const db = await getDatabase();
        const bookingCode = await bookingRepository.createBooking(db, input);
        await get().refresh();
        void get().syncNow();
        return bookingCode;
    },

    extendFarmerStorage: async (bookingId, extraDays, additionalFee) => {
        const db = await getDatabase();
        const result = await bookingRepository.extendStorage(
            db,
            bookingId,
            extraDays,
            additionalFee,
        );
        await get().refresh();
        void get().syncNow();
        return result;
    },

    requestFarmerEarlyCheckout: async (bookingId) => {
        const db = await getDatabase();
        await bookingRepository.requestEarlyCheckout(db, bookingId);
        await get().refresh();
        void get().syncNow();
    },

    confirmAttendantCheckIn: async (bookingId, payload) => {
        const db = await getDatabase();
        await bookingRepository.confirmCheckIn(db, bookingId, payload);
        await get().refresh();
        void get().syncNow();
    },

    confirmAttendantCheckOut: async (bookingId, attendantName) => {
        const db = await getDatabase();
        await bookingRepository.confirmCheckOut(db, bookingId, attendantName);
        await get().refresh();
        void get().syncNow();
    },

    markNotificationRead: async (notificationId) => {
        const db = await getDatabase();
        await notificationRepository.markAsRead(db, notificationId);
        await get().refresh();
        void get().syncNow();
    },

    markAllNotificationsRead: async (role) => {
        const db = await getDatabase();
        await notificationRepository.markAllAsRead(db, role);
        await get().refresh();
        void get().syncNow();
    },
}));