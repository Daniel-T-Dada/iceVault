import type {
    BookingRecord,
    BookingStatus,
} from "@/components/dashboards/attendant/bookings/types";
import type {
    FarmerStorageRecord,
    StorageRecordStatus,
    StorageRecordTab,
} from "@/components/dashboards/farmer/storage/types";
import type { SyncStatus } from "@/types/auth";
import * as Crypto from "expo-crypto";
import type { SQLiteDatabase } from "expo-sqlite";

export interface BookingDbRow {
    id: string;
    server_storage_id: string | null;
    booking_code: string;
    farmer_id: string;
    farmer_name: string;
    farmer_phone: string;
    facility_id: string;
    facility_name: string;
    facility_location: string;
    produce_type: string;
    produce_category: string;
    quantity_unit: "crates" | "tons";
    reserved_quantity: number;
    actual_quantity: number | null;
    storage_units: number | null;
    daily_rate: number;
    total_fee: number;
    outstanding_fee: number;
    check_in_date: string;
    check_out_date: string;
    expected_date: string;
    expected_time: string;
    days_reserved: number;
    days_used: number;
    available_extension_days: number;
    chiller_slot: string;
    temperature_range: string;
    produce_condition: string | null;
    notes: string | null;
    attendant_name: string | null;
    early_checkout_requested: number;
    status: BookingStatus;
    created_at: string;
    sync_status: SyncStatus;
}

export interface ServerBookingDto {
    _id: string;
    reference?: string;
    facility?: string | { _id: string; name?: string; region?: string; address?: string; priceperKgperDay?: number };
    farmer?: string | { _id: string; name?: string; phone?: string };
    productType?: string;
    produce?: string;
    quantityKg?: number;
    agreedQuantityKg?: number;
    startDate?: string;
    endDate?: string;
    totalAmount?: number;
    outstandingFees?: number;
    lifecycleStatus?: string;
    bookingStatus?: string;
    approvalStatus?: string;
}

export interface ServerStorageDto {
    _id: string;
    booking?: string | ServerBookingDto;
    farmer?: string | { _id: string; name?: string; phone?: string };
    facility?: string | { _id: string; name?: string; region?: string; address?: string };
    quantityKg?: number;
    status?: string;
}

const MONTH_NAMES = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
] as const;

const formatIsoToDisplay = (iso?: string): string => {
    if (!iso) return "10 Dec 2026";
    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) return iso;
    const day = String(parsed.getUTCDate()).padStart(2, "0");
    return `${day} ${MONTH_NAMES[parsed.getUTCMonth()]} ${parsed.getUTCFullYear()}`;
};

const shiftDisplayDate = (rawDate: string, daysToAdd: number): string => {
    const parts = rawDate.trim().split(/\s+/);
    if (parts.length !== 3) return rawDate;

    const day = Number(parts[0]);
    const monthIndex = MONTH_NAMES.findIndex(
        (m) => m.toLowerCase() === parts[1].slice(0, 3).toLowerCase(),
    );
    const year = Number(parts[2]);

    if (!Number.isInteger(day) || monthIndex < 0 || !Number.isInteger(year)) {
        return rawDate;
    }

    const updated = new Date(year, monthIndex, day + daysToAdd);
    const nextDay = String(updated.getDate()).padStart(2, "0");
    return `${nextDay} ${MONTH_NAMES[updated.getMonth()]} ${updated.getFullYear()}`;
};

const mapServerStatus = (rawStatus?: string): BookingStatus => {
    switch (rawStatus) {
        case "checked_in":
            return "in_storage";
        case "checkout_requested":
            return "pending_checkout";
        case "checked_out":
            return "checked_out";
        case "confirmed":
            return "confirmed";
        default:
            return "pending_checkin";
    }
};

export const toAttendantBookingRecord = (row: BookingDbRow): BookingRecord => ({
    id: row.id,
    bookingCode: row.booking_code,
    farmerName: row.farmer_name,
    phoneNumber: row.farmer_phone,
    produce: row.produce_type,
    produceCategory: row.produce_category,
    crates: row.actual_quantity ?? row.reserved_quantity,
    storageUnits: row.storage_units ?? row.reserved_quantity,
    storageDates: `${row.check_in_date} – ${row.check_out_date}`,
    durationLabel: `${row.days_reserved} ${row.days_reserved === 1 ? "day" : "days"} reserved`,
    daysReserved: row.days_reserved,
    dailyRate: `₦${row.daily_rate.toLocaleString()}`,
    outstandingFees:
        row.outstanding_fee > 0
            ? `₦${row.outstanding_fee.toLocaleString()}`
            : "None recorded",
    createdDate: row.check_in_date,
    expectedDate: row.expected_date,
    expectedTime: row.expected_time,
    facilityName: row.facility_name,
    facilityLocation: row.facility_location,
    chillerSlot: row.chiller_slot,
    status: row.status,
    notes: row.notes ?? undefined,
});

export const toFarmerStorageRecord = (
    row: BookingDbRow,
): FarmerStorageRecord => {
    let status: StorageRecordStatus = "confirmed";
    let category: StorageRecordTab = "active";

    if (row.status === "in_storage" || row.status === "pending_checkout") {
        status = "checked-in";
        category = "active";
    } else if (row.status === "checked_out" || row.status === "completed") {
        status = "completed";
        category = "completed";
    }

    return {
        id: row.id,
        bookingCode: row.booking_code,
        coldRoomId: row.facility_id,
        produceType: row.produce_type,
        crates: row.actual_quantity ?? row.reserved_quantity,
        facilityName: row.facility_name,
        status,
        category,
        storagePeriod: `${row.check_in_date} - ${row.check_out_date}`,
        totalFee: row.total_fee,
        dailyRate: row.daily_rate,
        checkInDateLabel: row.check_in_date,
        checkOutDateLabel: row.check_out_date,
        availableExtensionDays: row.available_extension_days,
        earlyCheckoutRequested: Boolean(row.early_checkout_requested),
        daysUsed: row.days_used,
        totalDays: row.days_reserved,
        temperatureRange: row.temperature_range,
        conditionLabel:
            row.produce_condition === "Good"
                ? "Condition good"
                : (row.produce_condition ?? undefined),
        completedDateLabel:
            status === "completed" ? `Checked out ${row.check_out_date}` : undefined,
    };
};

export const bookingRepository = {
    async getAllRows(db: SQLiteDatabase): Promise<BookingDbRow[]> {
        return db.getAllAsync<BookingDbRow>(
            `SELECT * FROM bookings ORDER BY created_at DESC`,
        );
    },

    async upsertFromServer(
        db: SQLiteDatabase,
        serverBookings: ServerBookingDto[],
        serverStorage: ServerStorageDto[] = [],
        fallbackFarmer?: { id: string; name: string; phone: string },
    ): Promise<void> {
        const now = new Date().toISOString();

        // Index storage records by booking ID so server_storage_id stays attached
        const storageByBookingId = new Map<string, ServerStorageDto>();
        for (const st of serverStorage) {
            const bId = typeof st.booking === "string" ? st.booking : st.booking?._id;
            if (bId) {
                storageByBookingId.set(bId, st);
            }
        }

        await db.withTransactionAsync(async () => {
            for (const item of serverBookings) {
                if (item.lifecycleStatus === "cancelled" || item.bookingStatus === "cancelled") {
                    continue;
                }

                const existing = await db.getFirstAsync<{ sync_status: SyncStatus }>(
                    `SELECT sync_status FROM bookings WHERE id = ?`,
                    [item._id],
                );
                if (existing?.sync_status === "local_only") {
                    continue;
                }

                const linkedStorage = storageByBookingId.get(item._id);
                const facilityObj =
                    typeof item.facility === "object" && item.facility !== null
                        ? item.facility
                        : null;
                const facilityId =
                    typeof item.facility === "string"
                        ? item.facility
                        : (facilityObj?._id ?? "unknown-facility");

                const farmerObj =
                    typeof item.farmer === "object" && item.farmer !== null
                        ? item.farmer
                        : null;

                const checkInLabel = formatIsoToDisplay(item.startDate);
                const checkOutLabel = formatIsoToDisplay(item.endDate);
                const startMs = item.startDate ? Date.parse(item.startDate) : NaN;
                const endMs = item.endDate ? Date.parse(item.endDate) : NaN;
                const daysReserved =
                    !Number.isNaN(startMs) && !Number.isNaN(endMs)
                        ? Math.max(1, Math.round((endMs - startMs) / 86400000))
                        : 5;

                const qty = Number(
                    linkedStorage?.quantityKg ??
                    item.agreedQuantityKg ??
                    item.quantityKg ??
                    1,
                );
                const totalFee = Number(item.totalAmount ?? 0);
                const dailyRate =
                    facilityObj?.priceperKgperDay ??
                    Math.max(1, Math.round(totalFee / Math.max(1, qty * daysReserved)));

                const rawStatus =
                    linkedStorage?.status ??
                    item.lifecycleStatus ??
                    item.bookingStatus ??
                    item.approvalStatus;
                const mappedStatus = mapServerStatus(rawStatus);

                await db.runAsync(
                    `INSERT INTO bookings (
            id, server_storage_id, booking_code, farmer_id, farmer_name, farmer_phone,
            facility_id, facility_name, facility_location, produce_type,
            quantity_unit, reserved_quantity, actual_quantity, storage_units,
            daily_rate, total_fee, outstanding_fee, check_in_date, check_out_date,
            expected_date, expected_time, days_reserved, early_checkout_requested,
            status, created_at, sync_status, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'crates', ?, ?, ?, ?, ?, ?, ?, ?, ?, '09:30', ?, ?, ?, ?, 'synced', ?)
          ON CONFLICT(id) DO UPDATE SET
            server_storage_id = COALESCE(excluded.server_storage_id, bookings.server_storage_id),
            actual_quantity = COALESCE(excluded.actual_quantity, bookings.actual_quantity),
            total_fee = excluded.total_fee,
            outstanding_fee = excluded.outstanding_fee,
            check_in_date = excluded.check_in_date,
            check_out_date = excluded.check_out_date,
            days_reserved = excluded.days_reserved,
            early_checkout_requested = excluded.early_checkout_requested,
            status = excluded.status,
            sync_status = 'synced',
            updated_at = excluded.updated_at`,
                    [
                        item._id,
                        linkedStorage?._id ?? null,
                        item.reference ?? `IV-${item._id.slice(-6).toUpperCase()}`,
                        farmerObj?._id ?? fallbackFarmer?.id ?? "farmer",
                        farmerObj?.name ?? fallbackFarmer?.name ?? "Farmer",
                        farmerObj?.phone ?? fallbackFarmer?.phone ?? "",
                        facilityId,
                        facilityObj?.name ?? "Cold Storage Facility",
                        [facilityObj?.address, facilityObj?.region]
                            .filter(Boolean)
                            .join(", ") || "Lagos, Nigeria",
                        item.productType ?? item.produce ?? "Tomatoes",
                        Number(item.quantityKg ?? qty),
                        linkedStorage ? qty : null,
                        qty,
                        dailyRate,
                        totalFee,
                        Number(item.outstandingFees ?? 0),
                        checkInLabel,
                        checkOutLabel,
                        checkInLabel.slice(0, 6),
                        daysReserved,
                        rawStatus === "checkout_requested" ? 1 : 0,
                        mappedStatus,
                        item.startDate ?? now,
                        now,
                    ],
                );
            }

            // Also upsert any storage records returned on GET /api/storage (attendant view)
            for (const st of serverStorage) {
                const embeddedBooking =
                    typeof st.booking === "object" && st.booking !== null
                        ? st.booking
                        : null;
                const bookingId =
                    typeof st.booking === "string" ? st.booking : embeddedBooking?._id;

                if (!bookingId) continue;

                const mappedStatus = mapServerStatus(st.status);
                const existing = await db.getFirstAsync<{ id: string }>(
                    `SELECT id FROM bookings WHERE id = ?`,
                    [bookingId],
                );

                if (existing) {
                    await db.runAsync(
                        `UPDATE bookings
             SET server_storage_id = ?,
                 actual_quantity = COALESCE(?, actual_quantity),
                 status = ?,
                 early_checkout_requested = ?,
                 sync_status = 'synced',
                 updated_at = ?
             WHERE id = ?`,
                        [
                            st._id,
                            st.quantityKg ?? null,
                            mappedStatus,
                            st.status === "checkout_requested" ? 1 : 0,
                            now,
                            bookingId,
                        ],
                    );
                } else {
                    const facilityObj =
                        typeof st.facility === "object" && st.facility !== null
                            ? st.facility
                            : null;
                    const farmerObj =
                        typeof st.farmer === "object" && st.farmer !== null
                            ? st.farmer
                            : null;
                    const qty = Number(st.quantityKg ?? embeddedBooking?.quantityKg ?? 1);
                    const checkInLabel = formatIsoToDisplay(embeddedBooking?.startDate);
                    const checkOutLabel = formatIsoToDisplay(embeddedBooking?.endDate);

                    await db.runAsync(
                        `INSERT INTO bookings (
              id, server_storage_id, booking_code, farmer_id, farmer_name, farmer_phone,
              facility_id, facility_name, facility_location, produce_type,
              quantity_unit, reserved_quantity, actual_quantity, storage_units,
              daily_rate, total_fee, check_in_date, check_out_date,
              expected_date, expected_time, days_reserved, early_checkout_requested,
              status, created_at, sync_status, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'crates', ?, ?, ?, 250, ?, ?, ?, ?, '09:30', 5, ?, ?, ?, 'synced', ?)`,
                        [
                            bookingId,
                            st._id,
                            embeddedBooking?.reference ??
                            `IV-${bookingId.slice(-6).toUpperCase()}`,
                            farmerObj?._id ?? "farmer",
                            farmerObj?.name ?? "Farmer",
                            farmerObj?.phone ?? "",
                            facilityObj?._id ?? "facility",
                            facilityObj?.name ?? "Cold Storage Facility",
                            [facilityObj?.address, facilityObj?.region]
                                .filter(Boolean)
                                .join(", ") || "Lagos, Nigeria",
                            embeddedBooking?.productType ??
                            embeddedBooking?.produce ??
                            "Fresh Produce",
                            qty,
                            qty,
                            qty,
                            Number(embeddedBooking?.totalAmount ?? qty * 250),
                            checkInLabel,
                            checkOutLabel,
                            checkInLabel.slice(0, 6),
                            st.status === "checkout_requested" ? 1 : 0,
                            mappedStatus,
                            now,
                            now,
                        ],
                    );
                }
            }
        });
    },

    async createBooking(
        db: SQLiteDatabase,
        input: {
            farmerId: string;
            farmerName: string;
            farmerPhone: string;
            facilityId: string;
            facilityName: string;
            facilityLocation: string;
            produceType: string;
            crates: number;
            dailyRate: number;
            totalFee: number;
            checkInDate: string;
            checkOutDate: string;
            daysReserved: number;
        },
    ): Promise<string> {
        const now = new Date().toISOString();
        const bookingId = Crypto.randomUUID();
        const bookingCode = `IV-${Math.floor(10000 + Math.random() * 90000)}`;

        await db.withTransactionAsync(async () => {
            await db.runAsync(
                `INSERT INTO bookings (
          id, booking_code, farmer_id, farmer_name, farmer_phone,
          facility_id, facility_name, facility_location,
          produce_type, quantity_unit, reserved_quantity, storage_units,
          daily_rate, total_fee, check_in_date, check_out_date,
          expected_date, expected_time, days_reserved, status,
          created_at, sync_status, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'crates', ?, ?, ?, ?, ?, ?, ?, '09:30', ?, 'pending_checkin', ?, 'local_only', ?)`,
                [
                    bookingId,
                    bookingCode,
                    input.farmerId,
                    input.farmerName,
                    input.farmerPhone,
                    input.facilityId,
                    input.facilityName,
                    input.facilityLocation,
                    input.produceType,
                    input.crates,
                    input.crates,
                    input.dailyRate,
                    input.totalFee,
                    input.checkInDate,
                    input.checkOutDate,
                    input.checkInDate.slice(0, 6),
                    input.daysReserved,
                    now,
                    now,
                ],
            );

            await db.runAsync(
                `INSERT INTO notifications (
          id, target_role, booking_id, category, title, message,
          timestamp_label, is_read, created_at, sync_status, updated_at
        ) VALUES (?, 'attendant', ?, 'booking_received', 'Storage booking received', ?, 'Just now', 0, ?, 'local_only', ?)`,
                [
                    Crypto.randomUUID(),
                    bookingId,
                    `${input.farmerName} · ${bookingCode} (${input.crates} crates) has been added to arrivals.`,
                    now,
                    now,
                ],
            );

            await db.runAsync(
                `INSERT INTO sync_outbox (
          id, entity_type, entity_id, operation, endpoint_hint, payload_json, created_at
        ) VALUES (?, 'booking', ?, 'CREATE_BOOKING', 'POST /bookings', ?, ?)`,
                [
                    Crypto.randomUUID(),
                    bookingId,
                    JSON.stringify({ id: bookingId, bookingCode, ...input, createdAt: now }),
                    now,
                ],
            );
        });

        return bookingCode;
    },

    async extendStorage(
        db: SQLiteDatabase,
        bookingId: string,
        extraDays: number,
        additionalFee: number,
    ): Promise<{ previousCheckout: string; newCheckout: string } | null> {
        const row = await db.getFirstAsync<BookingDbRow>(
            `SELECT * FROM bookings WHERE id = ?`,
            [bookingId],
        );
        if (!row) return null;

        const now = new Date().toISOString();
        const previousCheckout = row.check_out_date;
        const newCheckout = shiftDisplayDate(previousCheckout, extraDays);
        const nextExtensionDays = Math.max(
            0,
            row.available_extension_days - extraDays,
        );
        const targetStorageId = row.server_storage_id ?? bookingId;

        await db.withTransactionAsync(async () => {
            await db.runAsync(
                `UPDATE bookings
         SET check_out_date = ?,
             total_fee = total_fee + ?,
             days_reserved = days_reserved + ?,
             available_extension_days = ?,
             sync_status = 'local_only',
             updated_at = ?
         WHERE id = ?`,
                [
                    newCheckout,
                    additionalFee,
                    extraDays,
                    nextExtensionDays,
                    now,
                    bookingId,
                ],
            );

            await db.runAsync(
                `INSERT INTO booking_requests (
          id, booking_id, booking_code, farmer_id, farmer_name, facility_id,
          request_type, extra_days, additional_fee, status, created_at, sync_status, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, 'extension', ?, ?, 'approved', ?, 'local_only', ?)`,
                [
                    Crypto.randomUUID(),
                    bookingId,
                    row.booking_code,
                    row.farmer_id,
                    row.farmer_name,
                    row.facility_id,
                    extraDays,
                    additionalFee,
                    now,
                    now,
                ],
            );

            await db.runAsync(
                `INSERT INTO notifications (
          id, target_role, booking_id, category, title, message,
          timestamp_label, is_read, created_at, sync_status, updated_at
        ) VALUES (?, 'attendant', ?, 'extension_granted', 'Storage extended', ?, 'Just now', 0, ?, 'local_only', ?)`,
                [
                    Crypto.randomUUID(),
                    bookingId,
                    `${row.booking_code} extended by +${extraDays} days until ${newCheckout}.`,
                    now,
                    now,
                ],
            );

            await db.runAsync(
                `INSERT INTO sync_outbox (
          id, entity_type, entity_id, operation, endpoint_hint, payload_json, created_at
        ) VALUES (?, 'booking', ?, 'EXTEND_STORAGE', ?, ?, ?)`,
                [
                    Crypto.randomUUID(),
                    bookingId,
                    `PATCH /storage/${targetStorageId}/extend`,
                    JSON.stringify({
                        bookingId,
                        storageId: targetStorageId,
                        extraDays,
                        additionalFee,
                        newCheckout,
                    }),
                    now,
                ],
            );
        });

        return { previousCheckout, newCheckout };
    },

    async requestEarlyCheckout(
        db: SQLiteDatabase,
        bookingId: string,
    ): Promise<void> {
        const row = await db.getFirstAsync<BookingDbRow>(
            `SELECT * FROM bookings WHERE id = ?`,
            [bookingId],
        );
        if (!row) return;

        const now = new Date().toISOString();
        const targetStorageId = row.server_storage_id ?? bookingId;

        await db.withTransactionAsync(async () => {
            await db.runAsync(
                `UPDATE bookings
         SET status = 'pending_checkout',
             early_checkout_requested = 1,
             sync_status = 'local_only',
             updated_at = ?
         WHERE id = ?`,
                [now, bookingId],
            );

            await db.runAsync(
                `INSERT INTO booking_requests (
          id, booking_id, booking_code, farmer_id, farmer_name, facility_id,
          request_type, status, created_at, sync_status, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, 'early_checkout', 'approved', ?, 'local_only', ?)`,
                [
                    Crypto.randomUUID(),
                    bookingId,
                    row.booking_code,
                    row.farmer_id,
                    row.farmer_name,
                    row.facility_id,
                    now,
                    now,
                ],
            );

            await db.runAsync(
                `INSERT INTO notifications (
          id, target_role, booking_id, category, title, message,
          timestamp_label, is_read, created_at, sync_status, updated_at
        ) VALUES (?, 'attendant', ?, 'early_checkout_submitted', 'Early checkout requested', ?, 'Just now', 0, ?, 'local_only', ?)`,
                [
                    Crypto.randomUUID(),
                    bookingId,
                    `${row.farmer_name} requested early checkout for ${row.booking_code}.`,
                    now,
                    now,
                ],
            );

            await db.runAsync(
                `INSERT INTO sync_outbox (
          id, entity_type, entity_id, operation, endpoint_hint, payload_json, created_at
        ) VALUES (?, 'booking', ?, 'REQUEST_CHECKOUT', ?, ?, ?)`,
                [
                    Crypto.randomUUID(),
                    bookingId,
                    `POST /storage/${targetStorageId}/checkout`,
                    JSON.stringify({
                        bookingId,
                        storageId: targetStorageId,
                        requestedAt: now,
                    }),
                    now,
                ],
            );
        });
    },

    async confirmCheckIn(
        db: SQLiteDatabase,
        bookingId: string,
        payload: {
            actualCrates: number;
            produceCondition: string;
            chillerSlot: string;
            notes?: string;
            attendantName: string;
        },
    ): Promise<void> {
        const row = await db.getFirstAsync<BookingDbRow>(
            `SELECT * FROM bookings WHERE id = ?`,
            [bookingId],
        );
        if (!row) return;

        const now = new Date().toISOString();

        await db.withTransactionAsync(async () => {
            await db.runAsync(
                `UPDATE bookings
         SET status = 'in_storage',
             actual_quantity = ?,
             produce_condition = ?,
             chiller_slot = ?,
             notes = COALESCE(?, notes),
             attendant_name = ?,
             checked_in_at = ?,
             sync_status = 'local_only',
             updated_at = ?
         WHERE id = ?`,
                [
                    payload.actualCrates,
                    payload.produceCondition,
                    payload.chillerSlot,
                    payload.notes ?? null,
                    payload.attendantName,
                    now,
                    now,
                    bookingId,
                ],
            );

            await db.runAsync(
                `UPDATE facilities
         SET occupied_capacity = MIN(total_capacity, occupied_capacity + ?),
             updated_at = ?
         WHERE id = ?`,
                [payload.actualCrates, now, row.facility_id],
            );

            await db.runAsync(
                `INSERT INTO activity_logs (
          id, facility_id, booking_id, actor_name, actor_role, action_type, summary, created_at
        ) VALUES (?, ?, ?, ?, 'attendant', 'CHECK_IN', ?, ?)`,
                [
                    Crypto.randomUUID(),
                    row.facility_id,
                    bookingId,
                    payload.attendantName,
                    `Checked in ${payload.actualCrates} crates of ${row.produce_type} into ${payload.chillerSlot}.`,
                    now,
                ],
            );

            await db.runAsync(
                `INSERT INTO notifications (
          id, target_role, booking_id, category, title, message,
          timestamp_label, is_read, created_at, sync_status, updated_at
        ) VALUES (?, 'attendant', ?, 'checked_in', 'Produce checked in', ?, 'Just now', 0, ?, 'local_only', ?)`,
                [
                    Crypto.randomUUID(),
                    bookingId,
                    `${payload.actualCrates} crates of ${row.produce_type.toLowerCase()} are now in ${payload.chillerSlot}.`,
                    now,
                    now,
                ],
            );

            await db.runAsync(
                `INSERT INTO sync_outbox (
          id, entity_type, entity_id, operation, endpoint_hint, payload_json, created_at
        ) VALUES (?, 'booking', ?, 'CHECK_IN', 'POST /attendants/check-in', ?, ?)`,
                [
                    Crypto.randomUUID(),
                    bookingId,
                    JSON.stringify({ bookingId, ...payload, checkedInAt: now }),
                    now,
                ],
            );
        });
    },

    async confirmCheckOut(
        db: SQLiteDatabase,
        bookingId: string,
        attendantName: string,
    ): Promise<void> {
        const row = await db.getFirstAsync<BookingDbRow>(
            `SELECT * FROM bookings WHERE id = ?`,
            [bookingId],
        );
        if (!row) return;

        const now = new Date().toISOString();
        const quantityReleased = row.actual_quantity ?? row.reserved_quantity;

        await db.withTransactionAsync(async () => {
            await db.runAsync(
                `UPDATE bookings
         SET status = 'checked_out',
             attendant_name = ?,
             checked_out_at = ?,
             sync_status = 'local_only',
             updated_at = ?
         WHERE id = ?`,
                [attendantName, now, now, bookingId],
            );

            await db.runAsync(
                `UPDATE facilities
         SET occupied_capacity = MAX(0, occupied_capacity - ?),
             updated_at = ?
         WHERE id = ?`,
                [quantityReleased, now, row.facility_id],
            );

            await db.runAsync(
                `INSERT INTO activity_logs (
          id, facility_id, booking_id, actor_name, actor_role, action_type, summary, created_at
        ) VALUES (?, ?, ?, ?, 'attendant', 'CHECK_OUT', ?, ?)`,
                [
                    Crypto.randomUUID(),
                    row.facility_id,
                    bookingId,
                    attendantName,
                    `Released ${quantityReleased} crates for ${row.booking_code} (${row.farmer_name}).`,
                    now,
                ],
            );

            await db.runAsync(
                `INSERT INTO notifications (
          id, target_role, booking_id, category, title, message,
          timestamp_label, is_read, created_at, sync_status, updated_at
        ) VALUES (?, 'attendant', ?, 'checkout_completed', 'Produce check out completed', ?, 'Just now', 0, ?, 'local_only', ?)`,
                [
                    Crypto.randomUUID(),
                    bookingId,
                    `${row.booking_code} was checked out and the receipt is available.`,
                    now,
                    now,
                ],
            );

            await db.runAsync(
                `INSERT INTO sync_outbox (
          id, entity_type, entity_id, operation, endpoint_hint, payload_json, created_at
        ) VALUES (?, 'booking', ?, 'CHECK_OUT', 'POST /attendants/checkout', ?, ?)`,
                [
                    Crypto.randomUUID(),
                    bookingId,
                    JSON.stringify({ bookingId, attendantName, checkedOutAt: now }),
                    now,
                ],
            );
        });
    },
};