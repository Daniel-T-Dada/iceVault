


import type { SQLiteDatabase } from "expo-sqlite";

const IS_BACKEND_LIVE = false;
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "";

interface OutboxItem {
  id: string;
  entity_type: string;
  entity_id: string;
  operation: string;
  endpoint_hint: string;
  payload_json: string;
}

export const runVaultSync = async (
  db: SQLiteDatabase,
  authToken?: string | null,
): Promise<{ pendingCount: number }> => {
  const getPendingCount = async () => {
    const row = await db.getFirstAsync<{ count: number }>(
      `SELECT COUNT(*) as count FROM sync_outbox WHERE status = 'pending'`,
    );
    return row?.count ?? 0;
  };

  if (!IS_BACKEND_LIVE || !API_BASE_URL || !authToken) {
    return { pendingCount: await getPendingCount() };
  }

  const queue = await db.getAllAsync<OutboxItem>(
    `SELECT * FROM sync_outbox WHERE status = 'pending' ORDER BY created_at ASC LIMIT 25`,
  );

  for (const item of queue) {
    try {
      const [method, path] = item.endpoint_hint.split(" ");
      const response = await fetch(`${API_BASE_URL}${path}`, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: item.payload_json,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} on ${path}`);
      }

      await db.withTransactionAsync(async () => {
        await db.runAsync(`DELETE FROM sync_outbox WHERE id = ?`, [item.id]);

        if (item.entity_type === "booking") {
          await db.runAsync(
            `UPDATE bookings SET sync_status = 'synced' WHERE id = ?`,
            [item.entity_id],
          );
        } else if (item.entity_type === "facility") {
          await db.runAsync(
            `UPDATE facilities SET sync_status = 'synced' WHERE id = ?`,
            [item.entity_id],
          );
        } else if (item.entity_type === "facility_availability") {
          await db.runAsync(
            `UPDATE facility_availability SET sync_status = 'synced' WHERE facility_id = ?`,
            [item.entity_id],
          );
        }
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Network error";
      await db.runAsync(
        `UPDATE sync_outbox SET retry_count = retry_count + 1, last_error = ? WHERE id = ?`,
        [msg, item.id],
      );
      break;
    }
  }

  return { pendingCount: await getPendingCount() };
};