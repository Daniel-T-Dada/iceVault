import type { SyncStatus } from "@/types/auth";
import * as Crypto from "expo-crypto";
import type { SQLiteDatabase } from "expo-sqlite";

export interface FacilityRecord {
    id: string;
    operatorId: string | null;
    name: string;
    location: string;
    description: string | null;
    distanceKm: number;
    rating: number;
    reviewCount: number;
    capacityUnit: "crates" | "tons";
    totalCapacity: number;
    occupiedCapacity: number;
    availableCapacity: number;
    storageRate: number;
    billingPeriod: "day" | "week" | "month";
    minTempC: number;
    maxTempC: number;
    temperatureRange: string;
    acceptedProduce: string[];
    photos: string[];
    verificationStatus: "submitted" | "under_review" | "verified" | "rejected";
    isActive: boolean;
    syncStatus: SyncStatus;
}

export interface ServerFacilityDto {
    _id: string;
    operator?: string;
    name: string;
    region?: string;
    address?: string;
    capacityKg?: number;
    occupiedCapacity?: number;
    priceperKgperDay?: number;
    acceptedProduce?: string[];
    photos?: string[];
    isAvailable?: boolean;
}

interface FacilityDbRow {
    id: string;
    operator_id: string | null;
    name: string;
    location: string;
    description: string | null;
    distance_km: number;
    rating: number;
    review_count: number;
    capacity_unit: "crates" | "tons";
    total_capacity: number;
    occupied_capacity: number;
    storage_rate: number;
    billing_period: "day" | "week" | "month";
    min_temp_c: number;
    max_temp_c: number;
    temperature_range: string;
    accepted_produce_json: string;
    photos_json: string;
    verification_status: "submitted" | "under_review" | "verified" | "rejected";
    is_active: number;
    sync_status: SyncStatus;
}

const mapFacilityRow = (row: FacilityDbRow): FacilityRecord => {
    let acceptedProduce: string[] = [];
    let photos: string[] = [];

    try {
        acceptedProduce = JSON.parse(row.accepted_produce_json);
    } catch {
        acceptedProduce = [];
    }

    try {
        photos = JSON.parse(row.photos_json);
    } catch {
        photos = [];
    }

    return {
        id: row.id,
        operatorId: row.operator_id,
        name: row.name,
        location: row.location,
        description: row.description,
        distanceKm: row.distance_km,
        rating: row.rating,
        reviewCount: row.review_count,
        capacityUnit: row.capacity_unit,
        totalCapacity: row.total_capacity,
        occupiedCapacity: row.occupied_capacity,
        availableCapacity: Math.max(0, row.total_capacity - row.occupied_capacity),
        storageRate: row.storage_rate,
        billingPeriod: row.billing_period,
        minTempC: row.min_temp_c,
        maxTempC: row.max_temp_c,
        temperatureRange: row.temperature_range,
        acceptedProduce,
        photos,
        verificationStatus: row.verification_status,
        isActive: Boolean(row.is_active),
        syncStatus: row.sync_status,
    };
};

export const facilityRepository = {
    async getAll(db: SQLiteDatabase): Promise<FacilityRecord[]> {
        const rows = await db.getAllAsync<FacilityDbRow>(
            `SELECT * FROM facilities ORDER BY distance_km ASC`,
        );
        return rows.map(mapFacilityRow);
    },

    async upsertFromServer(
        db: SQLiteDatabase,
        serverFacilities: ServerFacilityDto[],
    ): Promise<void> {
        if (serverFacilities.length === 0) return;
        const now = new Date().toISOString();

        await db.withTransactionAsync(async () => {
            for (const item of serverFacilities) {
                const existing = await db.getFirstAsync<{ sync_status: SyncStatus }>(
                    `SELECT sync_status FROM facilities WHERE id = ?`,
                    [item._id],
                );

                // Preserve un-synced local modifications until sync_outbox flushes
                if (existing?.sync_status === "local_only") {
                    continue;
                }

                const location = [item.address, item.region]
                    .filter(Boolean)
                    .join(", ") || "Lagos, Nigeria";
                const totalCapacity = Number(item.capacityKg ?? 1000);
                const occupiedCapacity = Number(item.occupiedCapacity ?? 0);
                const storageRate = Number(item.priceperKgperDay ?? 250);
                const acceptedProduceJson = JSON.stringify(
                    Array.isArray(item.acceptedProduce) && item.acceptedProduce.length > 0
                        ? item.acceptedProduce
                        : ["Tomatoes", "Onions", "Pepper"],
                );
                const photosJson = JSON.stringify(
                    Array.isArray(item.photos) ? item.photos : [],
                );

                await db.runAsync(
                    `INSERT INTO facilities (
            id, operator_id, name, location, capacity_unit,
            total_capacity, occupied_capacity, storage_rate, billing_period,
            accepted_produce_json, photos_json, verification_status,
            is_active, sync_status, updated_at
          ) VALUES (?, ?, ?, ?, 'crates', ?, ?, ?, 'day', ?, ?, 'verified', ?, 'synced', ?)
          ON CONFLICT(id) DO UPDATE SET
            operator_id = COALESCE(excluded.operator_id, facilities.operator_id),
            name = excluded.name,
            location = excluded.location,
            total_capacity = excluded.total_capacity,
            occupied_capacity = excluded.occupied_capacity,
            storage_rate = excluded.storage_rate,
            accepted_produce_json = excluded.accepted_produce_json,
            photos_json = excluded.photos_json,
            is_active = excluded.is_active,
            sync_status = 'synced',
            updated_at = excluded.updated_at`,
                    [
                        item._id,
                        item.operator ?? null,
                        item.name,
                        location,
                        totalCapacity,
                        occupiedCapacity,
                        storageRate,
                        acceptedProduceJson,
                        photosJson,
                        item.isAvailable === false ? 0 : 1,
                        now,
                    ],
                );
            }
        });
    },

    async registerFacility(
        db: SQLiteDatabase,
        input: {
            operatorId: string;
            name: string;
            location: string;
            totalCapacity: number;
            capacityUnit?: "crates" | "tons";
            storageRate: number;
            billingPeriod?: "day" | "week" | "month";
            description?: string;
            photos?: string[];
        },
    ): Promise<string> {
        const now = new Date().toISOString();
        const facilityId = Crypto.randomUUID();

        await db.withTransactionAsync(async () => {
            await db.runAsync(
                `INSERT INTO facilities (
          id, operator_id, name, location, description,
          capacity_unit, total_capacity, occupied_capacity,
          storage_rate, billing_period, photos_json,
          verification_status, is_active, sync_status, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, 'under_review', 1, 'local_only', ?)`,
                [
                    facilityId,
                    input.operatorId,
                    input.name,
                    input.location,
                    input.description ?? null,
                    input.capacityUnit ?? "tons",
                    input.totalCapacity,
                    input.storageRate,
                    input.billingPeriod ?? "week",
                    JSON.stringify(input.photos ?? []),
                    now,
                ],
            );

            await db.runAsync(
                `INSERT INTO sync_outbox (
          id, entity_type, entity_id, operation, endpoint_hint, payload_json, created_at
        ) VALUES (?, 'facility', ?, 'CREATE_FACILITY', 'POST /facilities', ?, ?)`,
                [
                    Crypto.randomUUID(),
                    facilityId,
                    JSON.stringify({ id: facilityId, ...input, createdAt: now }),
                    now,
                ],
            );
        });

        return facilityId;
    },

    async updateFacilitySettings(
        db: SQLiteDatabase,
        facilityId: string,
        patch: {
            totalCapacity?: number;
            acceptedProduce?: string[];
            minTempC?: number;
            maxTempC?: number;
            storageRate?: number;
            billingPeriod?: "day" | "week" | "month";
        },
    ): Promise<void> {
        const current = await db.getFirstAsync<FacilityDbRow>(
            `SELECT * FROM facilities WHERE id = ?`,
            [facilityId],
        );
        if (!current) return;

        const now = new Date().toISOString();
        const nextCapacity = patch.totalCapacity ?? current.total_capacity;
        const nextMinTemp = patch.minTempC ?? current.min_temp_c;
        const nextMaxTemp = patch.maxTempC ?? current.max_temp_c;
        const nextTempRange = `${nextMinTemp}°C–${nextMaxTemp}°C`;
        const nextProduceJson = patch.acceptedProduce
            ? JSON.stringify(patch.acceptedProduce)
            : current.accepted_produce_json;
        const nextRate = patch.storageRate ?? current.storage_rate;
        const nextBillingPeriod = patch.billingPeriod ?? current.billing_period;

        await db.withTransactionAsync(async () => {
            await db.runAsync(
                `UPDATE facilities
         SET total_capacity = ?,
             accepted_produce_json = ?,
             min_temp_c = ?,
             max_temp_c = ?,
             temperature_range = ?,
             storage_rate = ?,
             billing_period = ?,
             sync_status = 'local_only',
             updated_at = ?
         WHERE id = ?`,
                [
                    nextCapacity,
                    nextProduceJson,
                    nextMinTemp,
                    nextMaxTemp,
                    nextTempRange,
                    nextRate,
                    nextBillingPeriod,
                    now,
                    facilityId,
                ],
            );

            await db.runAsync(
                `INSERT INTO sync_outbox (
          id, entity_type, entity_id, operation, endpoint_hint, payload_json, created_at
        ) VALUES (?, 'facility', ?, 'UPDATE_FACILITY', ?, ?, ?)`,
                [
                    Crypto.randomUUID(),
                    facilityId,
                    `PATCH /facilities/${facilityId}`,
                    JSON.stringify({
                        facilityId,
                        capacityUnit: current.capacity_unit,
                        billingPeriod: nextBillingPeriod,
                        ...patch,
                        updatedAt: now,
                    }),
                    now,
                ],
            );
        });
    },

    async setDateAvailability(
        db: SQLiteDatabase,
        input: {
            facilityId: string;
            calendarDate: string;
            isAvailable: boolean;
            availableCapacity: number;
        },
    ): Promise<void> {
        const now = new Date().toISOString();
        const recordId = Crypto.randomUUID();

        await db.withTransactionAsync(async () => {
            await db.runAsync(
                `INSERT INTO facility_availability (
          id, facility_id, calendar_date, is_available, available_capacity, sync_status, updated_at
        ) VALUES (?, ?, ?, ?, ?, 'local_only', ?)
        ON CONFLICT(facility_id, calendar_date) DO UPDATE SET
          is_available = excluded.is_available,
          available_capacity = excluded.available_capacity,
          sync_status = 'local_only',
          updated_at = excluded.updated_at`,
                [
                    recordId,
                    input.facilityId,
                    input.calendarDate,
                    input.isAvailable ? 1 : 0,
                    input.availableCapacity,
                    now,
                ],
            );

            await db.runAsync(
                `INSERT INTO sync_outbox (
          id, entity_type, entity_id, operation, endpoint_hint, payload_json, created_at
        ) VALUES (?, 'facility_availability', ?, 'SET_AVAILABILITY', ?, ?, ?)`,
                [
                    Crypto.randomUUID(),
                    input.facilityId,
                    `PUT /facilities/${input.facilityId}/availability`,
                    JSON.stringify({ ...input, updatedAt: now }),
                    now,
                ],
            );
        });
    },
};