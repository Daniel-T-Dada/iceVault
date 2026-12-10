import type { SQLiteDatabase } from "expo-sqlite";

export const seedInitialVaultData = async (
    db: SQLiteDatabase,
): Promise<void> => {
    const existing = await db.getFirstAsync<{ count: number }>(
        `SELECT COUNT(*) as count FROM facilities`,
    );

    if ((existing?.count ?? 0) > 0) {
        return;
    }

    const now = new Date().toISOString();

    await db.withTransactionAsync(async () => {
        await db.runAsync(
            `INSERT INTO facilities (
        id, operator_id, name, location, description, distance_km, rating, review_count,
        capacity_unit, total_capacity, occupied_capacity, storage_rate, billing_period,
        min_temp_c, max_temp_c, temperature_range, accepted_produce_json,
        verification_status, is_active, sync_status, updated_at
      ) VALUES
        ('cr-1', 'op-1', 'FreshKeep Mile 12', 'Mile 12 Market, Lagos',
         'Solar-powered multi-chamber cold room with loading bay access.',
         1.2, 4.9, 128, 'crates', 1000, 640, 320, 'day',
         4, 10, '4–10°C', '["Tomatoes","Pepper","Onions","Leafy Greens"]',
         'verified', 1, 'synced', ?),

        ('cr-2', 'op-1', 'Kano Fresh Hub', 'Kano, Nigeria',
         'High-capacity regional cold chain facility for perishable produce.',
         2.4, 4.8, 94, 'crates', 1200, 864, 1500, 'day',
         2, 8, '2–8°C', '["Tomatoes","Carrots","Peppers","Mangoes","Greens","Cucumber"]',
         'verified', 1, 'synced', ?),

        ('cr-3', 'op-2', 'Riverside Cold Storage', 'Port Harcourt, Rivers State',
         'Metric-ton cold storage facility for bulk wholesale produce.',
         3.5, 4.8, 62, 'tons', 100, 75, 15000, 'week',
         0, 5, '0°C–5°C', '["Tomatoes","Lettuce","Maize","Carrots","Cabbages"]',
         'verified', 1, 'synced', ?)`,
            [now, now, now],
        );

        await db.runAsync(
            `INSERT INTO facility_availability (
        id, facility_id, calendar_date, is_available, available_capacity, sync_status, updated_at
      ) VALUES
        ('avail-1', 'cr-3', '2026-11-21', 1, 25, 'synced', ?),
        ('avail-2', 'cr-3', '2026-11-22', 1, 25, 'synced', ?)`,
            [now, now],
        );

        await db.runAsync(
            `INSERT INTO bookings (
        id, booking_code, farmer_id, farmer_name, farmer_phone,
        facility_id, facility_name, facility_location,
        produce_type, produce_category, quantity_unit, reserved_quantity, actual_quantity, storage_units,
        daily_rate, total_fee, outstanding_fee,
        check_in_date, check_out_date, expected_date, expected_time,
        days_reserved, days_used, available_extension_days,
        chiller_slot, temperature_range, produce_condition, notes, attendant_name,
        early_checkout_requested, status, created_at, sync_status, updated_at
      ) VALUES
        ('bk-1', 'IV-24083', 'farmer-amina', 'Amina Yusuf', '0803 214 8871',
         'cr-2', 'Kano Fresh Hub', 'Kano, Nigeria',
         'Tomatoes', 'Fresh produce', 'crates', 48, NULL, 48,
         1600, 384000, 0,
         '22 Nov 2026', '27 Nov 2026', '22 Nov', '09:30',
         5, 0, 5,
         'Chiller A · Row 02', '2–8°C', NULL, 'Inspect crates on arrival and store in Zone A.', NULL,
         0, 'pending_checkin', ?, 'synced', ?),

        ('bk-2', 'CR-1105-M12', 'farmer-amina', 'Amina Okafor', '0803 214 8871',
         'cr-1', 'FreshKeep Mile 12', 'Mile 12 Market, Lagos',
         'Tomatoes', 'Fresh produce', 'crates', 20, NULL, 20,
         320, 32000, 0,
         '20 May 2025', '25 May 2025', '22 Nov', '10:00',
         5, 0, 5,
         'Chiller A · Row 01', '4–10°C', NULL, 'Awaiting produce arrival.', NULL,
         0, 'pending_checkin', ?, 'synced', ?),

        ('bk-3', 'CR-2912-M12', 'farmer-amina', 'Amina Okafor', '0803 214 8871',
         'cr-1', 'FreshKeep Mile 12', 'Mile 12 Market, Lagos',
         'Pepper', 'Fresh produce', 'crates', 18, 18, 18,
         320, 23040, 0,
         '20 May 2025', '24 May 2025', '22 Nov', '08:15',
         4, 3, 5,
         'Chiller B · Row 02', '4–10°C', 'Good', 'Condition good. Keep airflow steady.', 'Kabiru Adamu',
         0, 'in_storage', ?, 'synced', ?),

        ('bk-4', 'IV-24079', 'farmer-fatima', 'Fatima Bello', '0810 449 2390',
         'cr-2', 'Kano Fresh Hub', 'Kano, Nigeria',
         'Carrots', 'Root vegetables', 'crates', 32, 32, 32,
         1500, 144000, 0,
         '18 Nov 2026', '21 Nov 2026', '21 Nov', '16:45',
         3, 2, 4,
         'Chiller A · Row 05', '2–8°C', 'Good', 'Stored in top rack.', 'Kabiru Adamu',
         0, 'in_storage', ?, 'synced', ?),

        ('bk-5', 'IV-24071', 'farmer-hauwa', 'Hauwa Abdullahi', '0802 990 4421',
         'cr-2', 'Kano Fresh Hub', 'Kano, Nigeria',
         'Mangoes', 'Fruits', 'crates', 60, 60, 60,
         1500, 360000, 0,
         '16 Nov 2026', '20 Nov 2026', '20 Nov', '14:00',
         4, 3, 5,
         'Chiller C · Row 01', '2–8°C', 'Good', 'Export batch crates.', 'Kabiru Adamu',
         0, 'in_storage', ?, 'synced', ?),

        ('bk-6', 'IV-24076', 'farmer-emmanuel', 'Emmanuel Adeyemi', '0706 281 7762',
         'cr-2', 'Kano Fresh Hub', 'Kano, Nigeria',
         'Greens', 'Leafy greens', 'crates', 18, 18, 18,
         1500, 108000, 0,
         '17 Nov 2026', '21 Nov 2026', '21 Nov', '12:20',
         4, 4, 2,
         'Chiller D · Row 04', '2–8°C', 'Good', 'Ready for customer pickup.', 'Kabiru Adamu',
         1, 'pending_checkout', ?, 'synced', ?),

        ('bk-7', 'IV-24068', 'farmer-babatunde', 'Babatunde Akinyemi', '0814 321 5608',
         'cr-2', 'Kano Fresh Hub', 'Kano, Nigeria',
         'Cucumber', 'Fresh produce', 'crates', 30, 30, 24,
         1500, 135000, 0,
         '17 Nov 2026', '20 Nov 2026', '20 Nov', '10:30',
         3, 3, 0,
         'Chiller A · Row 04', '2–8°C', 'Good', 'Checked in by Kabiru Adamu at 02:39. Maintain airflow around the top stack.', 'Kabiru Adamu',
         0, 'checked_out', ?, 'synced', ?)`,
            [now, now, now, now, now, now, now, now, now, now, now, now, now, now],
        );

        await db.runAsync(
            `INSERT INTO notifications (
        id, target_role, booking_id, category, title, message,
        timestamp_label, is_read, created_at, sync_status, updated_at
      ) VALUES
        ('notif-1', 'attendant', 'bk-1', 'booking_received', 'Storage booking received',
         'Amina Yusuf · IV-24083 has been added to today''s arrivals.', '8 min ago', 0, ?, 'synced', ?),
        ('notif-2', 'attendant', 'bk-1', 'checkin_request', 'New check-in request',
         'IV-24083 is expected at 09:30 today and is ready for verification.', '12 min ago', 0, ?, 'synced', ?),
        ('notif-3', 'attendant', 'bk-3', 'checked_in', 'Produce checked in',
         '18 crates of pepper are now in Chiller B · Row 02.', '1 hr ago', 0, ?, 'synced', ?),
        ('notif-4', 'attendant', 'bk-6', 'checkout_completed', 'Produce check out completed',
         'IV-24076 is scheduled for customer release.', 'Yesterday', 1, ?, 'synced', ?),
        ('notif-5', 'farmer', 'bk-3', 'checked_in', 'Produce checked in',
         'Your 18 crates of Pepper are now stored in Chiller B · Row 02.', '1 hr ago', 0, ?, 'synced', ?)`,
            [now, now, now, now, now, now, now, now, now, now],
        );
    });
};