import type {
    AttendantNotification,
    NotificationCategory,
} from "@/components/dashboards/attendant/notifications/types";
import type { UserRole } from "@/types/auth";
import type { SQLiteDatabase } from "expo-sqlite";

export interface VaultNotification extends AttendantNotification {
    targetRole: UserRole;
}

interface NotificationDbRow {
    id: string;
    target_role: UserRole;
    booking_id: string | null;
    category: NotificationCategory;
    title: string;
    message: string;
    timestamp_label: string;
    is_read: number;
}

export const notificationRepository = {
    async getAll(db: SQLiteDatabase): Promise<VaultNotification[]> {
        const rows = await db.getAllAsync<NotificationDbRow>(
            `SELECT * FROM notifications ORDER BY created_at DESC`,
        );

        return rows.map((row) => ({
            id: row.id,
            targetRole: row.target_role,
            category: row.category,
            title: row.title,
            message: row.message,
            timestamp: row.timestamp_label,
            isRead: Boolean(row.is_read),
            bookingId: row.booking_id ?? undefined,
        }));
    },

    async markAsRead(db: SQLiteDatabase, notificationId: string): Promise<void> {
        await db.runAsync(
            `UPDATE notifications SET is_read = 1, updated_at = ? WHERE id = ?`,
            [new Date().toISOString(), notificationId],
        );
    },

    async markAllAsRead(db: SQLiteDatabase, role?: UserRole): Promise<void> {
        const now = new Date().toISOString();
        if (role) {
            await db.runAsync(
                `UPDATE notifications SET is_read = 1, updated_at = ? WHERE target_role = ? AND is_read = 0`,
                [now, role],
            );
            return;
        }

        await db.runAsync(
            `UPDATE notifications SET is_read = 1, updated_at = ? WHERE is_read = 0`,
            [now],
        );
    },
};