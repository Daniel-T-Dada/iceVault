import { API_BASE_URL, apiRequest } from "@/services/api/apiClient";
import {
  bookingRepository,
  type ServerBookingDto,
  type ServerStorageDto,
} from "@/services/vault/bookingRepository";
import {
  facilityRepository,
  type ServerFacilityDto,
} from "@/services/vault/facilityRepository";
import * as Crypto from "expo-crypto";
import type { SQLiteDatabase } from "expo-sqlite";

const IS_BACKEND_LIVE = true;
const OBJECT_ID_REGEX = /^[a-f\d]{24}$/i;
const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SUPPORTED_REGIONS = [
  "Lagos",
  "Abuja",
  "Kano",
  "Rivers",
  "Ogun",
  "Kaduna",
  "Oyo",
  "Enugu",
] as const;

interface OutboxItem {
  id: string;
  entity_type: string;
  entity_id: string;
  operation: string;
  endpoint_hint: string;
  payload_json: string;
}

const isMongoObjectId = (value?: string | null): boolean =>
  Boolean(value && OBJECT_ID_REGEX.test(value));

const extractRegion = (location: string): string => {
  const lower = location.toLowerCase();
  const matched = SUPPORTED_REGIONS.find((r) =>
    lower.includes(r.toLowerCase()),
  );
  return matched ?? "Lagos";
};

const toIsoDate = (raw?: string): string => {
  if (!raw) return new Date().toISOString().split("T")[0];
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);

  // Convert MM/DD/YYYY -> YYYY-MM-DD
  const slashParts = raw.split("/");
  if (slashParts.length === 3) {
    const [month, day, year] = slashParts;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  // Convert "10 Dec 2026" -> YYYY-MM-DD
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime())
    ? new Date().toISOString().split("T")[0]
    : parsed.toISOString().split("T")[0];
};

const flushOutboxItem = async (
  db: SQLiteDatabase,
  item: OutboxItem,
  authToken: string,
): Promise<{ syncedEntityId: string }> => {
  const payload = JSON.parse(item.payload_json || "{}") as Record<
    string,
    unknown
  >;
  let syncedEntityId = item.entity_id;

  // 1. Operator registers a facility -> POST /facilities + FK-safe ID swap
  if (
    item.operation === "CREATE_FACILITY" ||
    item.endpoint_hint === "POST /facilities"
  ) {
    const location = String(payload.location ?? "Lagos, Nigeria");
    const rawCapacity = Number(payload.totalCapacity ?? 100);
    const capacityKg =
      payload.capacityUnit === "tons" ? rawCapacity * 1000 : rawCapacity;

    const rawRate = Number(payload.storageRate ?? 250);
    const priceperKgperDay =
      payload.billingPeriod === "week"
        ? Math.max(1, Math.round(rawRate / 7))
        : payload.billingPeriod === "month"
          ? Math.max(1, Math.round(rawRate / 30))
          : rawRate;

    const created = await apiRequest<{
      data: { _id: string; operator?: string };
    }>("/facilities", {
      method: "POST",
      token: authToken,
      body: {
        name: String(payload.name ?? "Cold Vault Facility"),
        region: extractRegion(location),
        address: location,
        capacityKg,
        priceperKgperDay,
        acceptedProduce: Array.isArray(payload.acceptedProduce)
          ? payload.acceptedProduce
          : ["Tomatoes", "Onions", "Pepper"],
        photos: Array.isArray(payload.photos) ? payload.photos : [],
        isAvailable: true,
      },
    });

    const serverId = created.data?._id;
    if (serverId && serverId !== item.entity_id) {
      await db.withTransactionAsync(async () => {
        await db.runAsync(
          `INSERT INTO facilities (
            id, operator_id, name, location, description, distance_km,
            rating, review_count, capacity_unit, total_capacity, occupied_capacity,
            storage_rate, billing_period, min_temp_c, max_temp_c, temperature_range,
            accepted_produce_json, photos_json, verification_status, is_active,
            sync_status, updated_at
          )
          SELECT ?, COALESCE(?, operator_id), name, location, description, distance_km,
            rating, review_count, capacity_unit, total_capacity, occupied_capacity,
            storage_rate, billing_period, min_temp_c, max_temp_c, temperature_range,
            accepted_produce_json, photos_json, 'verified', is_active,
            'synced', updated_at
          FROM facilities WHERE id = ?`,
          [serverId, created.data?.operator ?? null, item.entity_id],
        );
        await db.runAsync(
          `UPDATE bookings SET facility_id = ? WHERE facility_id = ?`,
          [serverId, item.entity_id],
        );
        await db.runAsync(
          `UPDATE facility_availability SET facility_id = ? WHERE facility_id = ?`,
          [serverId, item.entity_id],
        );
        await db.runAsync(`DELETE FROM facilities WHERE id = ?`, [
          item.entity_id,
        ]);
      });
      syncedEntityId = serverId;
    }

    return { syncedEntityId };
  }

  // 2. Operator updates facility settings -> PATCH /facilities/:id
  if (
    item.operation === "UPDATE_FACILITY" ||
    item.endpoint_hint.startsWith("PATCH /facilities/")
  ) {
    const facilityId = String(payload.facilityId ?? item.entity_id);
    if (!isMongoObjectId(facilityId)) return { syncedEntityId };

    const body: Record<string, unknown> = {};
    if (typeof payload.totalCapacity === "number") {
      body.capacityKg =
        payload.capacityUnit === "tons"
          ? payload.totalCapacity * 1000
          : payload.totalCapacity;
    }
    if (typeof payload.storageRate === "number") {
      body.priceperKgperDay =
        payload.billingPeriod === "week"
          ? Math.max(1, Math.round(payload.storageRate / 7))
          : payload.billingPeriod === "month"
            ? Math.max(1, Math.round(payload.storageRate / 30))
            : payload.storageRate;
    }
    if (Array.isArray(payload.acceptedProduce)) {
      body.acceptedProduce = payload.acceptedProduce;
    }

    if (Object.keys(body).length > 0) {
      await apiRequest(`/facilities/${facilityId}`, {
        method: "PATCH",
        token: authToken,
        body,
      });
    }
    return { syncedEntityId };
  }

  // 3. Operator availability toggle -> PATCH /facilities/:id (backend has no PUT /availability route)
  if (item.operation === "SET_AVAILABILITY") {
    const facilityId = String(payload.facilityId ?? item.entity_id);
    if (
      isMongoObjectId(facilityId) &&
      typeof payload.isAvailable === "boolean"
    ) {
      await apiRequest(`/facilities/${facilityId}`, {
        method: "PATCH",
        token: authToken,
        body: { isAvailable: payload.isAvailable },
      });
    }
    return { syncedEntityId };
  }

  // 4. Booking creation -> POST /bookings + ID swap + POST /payments/initiate
  if (
    item.operation === "CREATE_BOOKING" ||
    item.endpoint_hint === "POST /bookings"
  ) {
    const facilityId = String(payload.facilityId ?? payload.facility ?? "");
    if (!isMongoObjectId(facilityId)) {
      // Local demo facility ID (e.g. "cr-1"); mark complete locally without jamming queue
      return { syncedEntityId };
    }

    const quantity = Number(payload.crates ?? payload.quantity ?? 1);
    const created = await apiRequest<{
      data: { _id: string; reference?: string; totalAmount?: number };
    }>("/bookings", {
      method: "POST",
      token: authToken,
      body: {
        facility: facilityId,
        produce: String(payload.produceType ?? payload.produce ?? "Tomatoes"),
        quantity,
        startDate: toIsoDate(String(payload.checkInDate ?? payload.startDate)),
        endDate: toIsoDate(String(payload.checkOutDate ?? payload.endDate)),
      },
    });

    const serverBookingId = created.data?._id;
    if (serverBookingId && serverBookingId !== item.entity_id) {
      await db.withTransactionAsync(async () => {
        await db.runAsync(
          `UPDATE bookings
           SET id = ?,
               booking_code = COALESCE(?, booking_code),
               sync_status = 'synced'
           WHERE id = ?`,
          [serverBookingId, created.data?.reference ?? null, item.entity_id],
        );
        await db.runAsync(
          `UPDATE booking_requests SET booking_id = ? WHERE booking_id = ?`,
          [serverBookingId, item.entity_id],
        );
        await db.runAsync(
          `UPDATE notifications SET booking_id = ? WHERE booking_id = ?`,
          [serverBookingId, item.entity_id],
        );
      });
      syncedEntityId = serverBookingId;
    }

    const totalAmount = Number(
      created.data?.totalAmount ?? payload.totalFee ?? 0,
    );

    if (serverBookingId && totalAmount > 0) {
      await apiRequest("/payments/initiate", {
        method: "POST",
        token: authToken,
        body: {
          bookingId: serverBookingId,
          method: String(payload.paymentMethod ?? "bank_transfer"),
          amount: Math.round(totalAmount),
        },
      });
    }
    return { syncedEntityId };
  }

  // 5. Attendant Check-In -> POST /attendants/check-in + save server_storage_id
  if (
    item.operation === "CHECK_IN" ||
    item.endpoint_hint.includes("/check-in")
  ) {
    if (!isMongoObjectId(item.entity_id)) return { syncedEntityId };

    const checkedIn = await apiRequest<{
      data?: { storage?: { _id?: string } };
    }>("/attendants/check-in", {
      method: "POST",
      token: authToken,
      body: {
        bookingId: item.entity_id,
        agreedQuantityKg: Number(
          payload.actualCrates ?? payload.agreedQuantityKg ?? 1,
        ),
        ...(payload.notes ? { discrepancyNote: String(payload.notes) } : {}),
      },
    });

    const serverStorageId = checkedIn.data?.storage?._id;
    if (serverStorageId) {
      await db.runAsync(
        `UPDATE bookings SET server_storage_id = ? WHERE id = ?`,
        [serverStorageId, item.entity_id],
      );
    }
    return { syncedEntityId };
  }

  // 6. Attendant Check-Out -> POST /attendants/checkout
  if (
    item.operation === "CHECK_OUT" ||
    item.endpoint_hint.includes("/checkout")
  ) {
    if (!isMongoObjectId(item.entity_id)) return { syncedEntityId };

    await apiRequest("/attendants/checkout", {
      method: "POST",
      token: authToken,
      body: {
        bookingId: item.entity_id,
      },
    });
    return { syncedEntityId };
  }

  // 7. Storage Extension -> PATCH /storage/:id/extend
  if (
    item.operation === "EXTEND_STORAGE" ||
    item.endpoint_hint.includes("/extend")
  ) {
    const localBooking = await db.getFirstAsync<{
      server_storage_id: string | null;
    }>(`SELECT server_storage_id FROM bookings WHERE id = ?`, [item.entity_id]);

    const storageId =
      localBooking?.server_storage_id ??
      String(payload.storageId ?? item.entity_id);
    if (!isMongoObjectId(storageId)) return { syncedEntityId };

    await apiRequest(`/storage/${storageId}/extend`, {
      method: "PATCH",
      token: authToken,
      body: {
        newEndDate: toIsoDate(String(payload.newCheckout ?? payload.newEndDate)),
      },
    });
    return { syncedEntityId };
  }

  // 8. Farmer Early Checkout Request -> POST /storage/:id/checkout
  if (
    item.operation === "REQUEST_CHECKOUT" ||
    item.operation === "REQUEST_EARLY_CHECKOUT"
  ) {
    const localBooking = await db.getFirstAsync<{
      server_storage_id: string | null;
    }>(`SELECT server_storage_id FROM bookings WHERE id = ?`, [item.entity_id]);

    const storageId =
      localBooking?.server_storage_id ??
      String(payload.storageId ?? item.entity_id);
    if (!isMongoObjectId(storageId)) return { syncedEntityId };

    await apiRequest(`/storage/${storageId}/checkout`, {
      method: "POST",
      token: authToken,
    });
    return { syncedEntityId };
  }

  // 9. Generic endpoint_hint fallback (e.g. PATCH /notifications/:id/read, PATCH /notifications/read-all)
  if (item.endpoint_hint) {
    const [method, rawPath] = item.endpoint_hint.split(" ");
    const cleanPath = rawPath.replace(/^\/api/, "");
    const segments = cleanPath.split("/");
    const hasLocalUuid = segments.some((seg) => UUID_REGEX.test(seg));
    if (hasLocalUuid) return { syncedEntityId };

    await apiRequest(cleanPath, {
      method: method || "POST",
      token: authToken,
      ...(method !== "GET" && method !== "DELETE" ? { body: payload } : {}),
    });
  }

  return { syncedEntityId };
};

const pullRemoteState = async (
  db: SQLiteDatabase,
  authToken: string,
): Promise<void> => {
  // 1. Pull public facilities
  try {
    const facilitiesRes = await apiRequest<{ data: ServerFacilityDto[] }>(
      "/facilities",
      { method: "GET", token: authToken },
    );
    if (Array.isArray(facilitiesRes.data)) {
      await facilityRepository.upsertFromServer(db, facilitiesRes.data);
    }
  } catch {
    // Ignore pull failure when offline
  }

  // 2. Pull farmer/trader bookings & active storage
  try {
    const [myBookingsRes, myStorageRes] = await Promise.allSettled([
      apiRequest<{ data: ServerBookingDto[] }>("/bookings/my-bookings", {
        method: "GET",
        token: authToken,
      }),
      apiRequest<{ data: ServerStorageDto[] }>("/storage/my-storage", {
        method: "GET",
        token: authToken,
      }),
    ]);

    const serverBookings =
      myBookingsRes.status === "fulfilled" &&
        Array.isArray(myBookingsRes.value.data)
        ? myBookingsRes.value.data
        : [];
    const serverStorage =
      myStorageRes.status === "fulfilled" &&
        Array.isArray(myStorageRes.value.data)
        ? myStorageRes.value.data
        : [];

    if (serverBookings.length > 0 || serverStorage.length > 0) {
      await bookingRepository.upsertFromServer(
        db,
        serverBookings,
        serverStorage,
      );
    }
  } catch {
    // Role-restricted or offline
  }

  // 3. Pull facility-wide storage list when signed in as an attendant
  try {
    const allStorageRes = await apiRequest<{ data: ServerStorageDto[] }>(
      "/storage",
      { method: "GET", token: authToken },
    );
    if (Array.isArray(allStorageRes.data) && allStorageRes.data.length > 0) {
      await bookingRepository.upsertFromServer(db, [], allStorageRes.data);
    }
  } catch {
    // Expected 403 for non-attendant roles
  }

  // 4. Pull notifications
  try {
    const notifRes = await apiRequest<{
      data: {
        _id: string;
        title: string;
        message: string;
        type?: string;
        isRead?: boolean;
      }[];
    }>("/notifications", { method: "GET", token: authToken });

    if (Array.isArray(notifRes.data)) {
      const now = new Date().toISOString();
      await db.withTransactionAsync(async () => {
        for (const n of notifRes.data) {
          await db.runAsync(
            `INSERT INTO notifications (
              id, target_role, category, title, message, timestamp_label,
              is_read, created_at, sync_status, updated_at
            ) VALUES (?, 'farmer', ?, ?, ?, 'Recent', ?, ?, 'synced', ?)
            ON CONFLICT(id) DO UPDATE SET
              is_read = excluded.is_read,
              sync_status = 'synced',
              updated_at = excluded.updated_at`,
            [
              n._id ?? Crypto.randomUUID(),
              n.type ?? "system",
              n.title,
              n.message,
              n.isRead ? 1 : 0,
              now,
              now,
            ],
          );
        }
      });
    }
  } catch {
    // Ignore pull failure
  }
};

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

  // Step 1: Push queued local mutations to Render API
  const queue = await db.getAllAsync<OutboxItem>(
    `SELECT * FROM sync_outbox WHERE status = 'pending' ORDER BY created_at ASC LIMIT 25`,
  );

  for (const item of queue) {
    try {
      const { syncedEntityId } = await flushOutboxItem(db, item, authToken);

      await db.withTransactionAsync(async () => {
        await db.runAsync(`DELETE FROM sync_outbox WHERE id = ?`, [item.id]);

        if (item.entity_type === "booking") {
          await db.runAsync(
            `UPDATE bookings SET sync_status = 'synced' WHERE id = ?`,
            [syncedEntityId],
          );
        } else if (item.entity_type === "facility") {
          await db.runAsync(
            `UPDATE facilities SET sync_status = 'synced' WHERE id = ?`,
            [syncedEntityId],
          );
        } else if (item.entity_type === "facility_availability") {
          await db.runAsync(
            `UPDATE facility_availability SET sync_status = 'synced' WHERE facility_id = ?`,
            [syncedEntityId],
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

  // Step 2: Pull latest facilities, bookings, storage, and notifications from Render API
  await pullRemoteState(db, authToken);

  return { pendingCount: await getPendingCount() };
};