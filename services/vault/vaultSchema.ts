import type { SQLiteDatabase } from "expo-sqlite";

export const initializeVaultSchema = async (
  db: SQLiteDatabase,
): Promise<void> => {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS facilities (
      id TEXT PRIMARY KEY NOT NULL,
      operator_id TEXT,
      name TEXT NOT NULL,
      location TEXT NOT NULL,
      description TEXT,
      distance_km REAL NOT NULL DEFAULT 0,
      rating REAL NOT NULL DEFAULT 4.8,
      review_count INTEGER NOT NULL DEFAULT 0,
      capacity_unit TEXT NOT NULL DEFAULT 'crates' CHECK (capacity_unit IN ('crates', 'tons')),
      total_capacity REAL NOT NULL,
      occupied_capacity REAL NOT NULL DEFAULT 0,
      storage_rate INTEGER NOT NULL,
      billing_period TEXT NOT NULL DEFAULT 'day' CHECK (billing_period IN ('day', 'week', 'month')),
      min_temp_c REAL NOT NULL DEFAULT 2,
      max_temp_c REAL NOT NULL DEFAULT 8,
      temperature_range TEXT NOT NULL DEFAULT '2°C–8°C',
      accepted_produce_json TEXT NOT NULL DEFAULT '["Tomatoes","Peppers","Carrots","Greens"]',
      photos_json TEXT NOT NULL DEFAULT '[]',
      verification_status TEXT NOT NULL DEFAULT 'verified' CHECK (verification_status IN ('submitted', 'under_review', 'verified', 'rejected')),
      is_active INTEGER NOT NULL DEFAULT 1,
      sync_status TEXT NOT NULL DEFAULT 'local_only' CHECK (sync_status IN ('local_only', 'synced')),
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS facility_availability (
      id TEXT PRIMARY KEY NOT NULL,
      facility_id TEXT NOT NULL,
      calendar_date TEXT NOT NULL,
      is_available INTEGER NOT NULL DEFAULT 1,
      available_capacity REAL NOT NULL,
      sync_status TEXT NOT NULL DEFAULT 'local_only' CHECK (sync_status IN ('local_only', 'synced')),
      updated_at TEXT NOT NULL,
      UNIQUE(facility_id, calendar_date),
      FOREIGN KEY (facility_id) REFERENCES facilities (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY NOT NULL,
      server_storage_id TEXT,
      booking_code TEXT UNIQUE NOT NULL,
      farmer_id TEXT NOT NULL,
      farmer_name TEXT NOT NULL,
      farmer_phone TEXT NOT NULL,
      facility_id TEXT NOT NULL,
      facility_name TEXT NOT NULL,
      facility_location TEXT NOT NULL,
      produce_type TEXT NOT NULL,
      produce_category TEXT NOT NULL DEFAULT 'Fresh produce',
      quantity_unit TEXT NOT NULL DEFAULT 'crates' CHECK (quantity_unit IN ('crates', 'tons')),
      reserved_quantity REAL NOT NULL,
      actual_quantity REAL,
      storage_units INTEGER,
      daily_rate INTEGER NOT NULL,
      total_fee INTEGER NOT NULL,
      outstanding_fee INTEGER NOT NULL DEFAULT 0,
      check_in_date TEXT NOT NULL,
      check_out_date TEXT NOT NULL,
      expected_date TEXT NOT NULL,
      expected_time TEXT NOT NULL DEFAULT '09:30',
      days_reserved INTEGER NOT NULL,
      days_used INTEGER NOT NULL DEFAULT 0,
      available_extension_days INTEGER NOT NULL DEFAULT 5,
      chiller_slot TEXT NOT NULL DEFAULT 'Unassigned',
      temperature_range TEXT NOT NULL DEFAULT '4–10°C',
      produce_condition TEXT,
      notes TEXT,
      attendant_name TEXT,
      early_checkout_requested INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL,
      created_at TEXT NOT NULL,
      checked_in_at TEXT,
      checked_out_at TEXT,
      sync_status TEXT NOT NULL DEFAULT 'local_only' CHECK (sync_status IN ('local_only', 'synced')),
      updated_at TEXT NOT NULL,
      FOREIGN KEY (facility_id) REFERENCES facilities (id)
    );

    CREATE TABLE IF NOT EXISTS booking_requests (
      id TEXT PRIMARY KEY NOT NULL,
      booking_id TEXT NOT NULL,
      booking_code TEXT NOT NULL,
      farmer_id TEXT NOT NULL,
      farmer_name TEXT NOT NULL,
      facility_id TEXT NOT NULL,
      request_type TEXT NOT NULL CHECK (request_type IN ('extension', 'early_checkout')),
      extra_days INTEGER NOT NULL DEFAULT 0,
      additional_fee INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'approved' CHECK (status IN ('pending', 'approved', 'rejected')),
      reviewed_by TEXT,
      created_at TEXT NOT NULL,
      reviewed_at TEXT,
      sync_status TEXT NOT NULL DEFAULT 'local_only' CHECK (sync_status IN ('local_only', 'synced')),
      updated_at TEXT NOT NULL,
      FOREIGN KEY (booking_id) REFERENCES bookings (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY NOT NULL,
      target_role TEXT NOT NULL CHECK (target_role IN ('farmer', 'attendant', 'operator')),
      target_user_id TEXT,
      booking_id TEXT,
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      timestamp_label TEXT NOT NULL,
      is_read INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      sync_status TEXT NOT NULL DEFAULT 'local_only' CHECK (sync_status IN ('local_only', 'synced')),
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id TEXT PRIMARY KEY NOT NULL,
      facility_id TEXT NOT NULL,
      booking_id TEXT,
      actor_name TEXT NOT NULL,
      actor_role TEXT NOT NULL CHECK (actor_role IN ('farmer', 'attendant', 'operator')),
      action_type TEXT NOT NULL,
      summary TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sync_outbox (
      id TEXT PRIMARY KEY NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      operation TEXT NOT NULL,
      endpoint_hint TEXT NOT NULL,
      payload_json TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'failed')),
      retry_count INTEGER NOT NULL DEFAULT 0,
      last_error TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sync_state (
      entity_type TEXT PRIMARY KEY NOT NULL,
      last_pulled_at TEXT
    );

    CREATE INDEX IF NOT EXISTS idx_bookings_facility ON bookings(facility_id);
    CREATE INDEX IF NOT EXISTS idx_bookings_farmer ON bookings(farmer_id);
    CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
    CREATE INDEX IF NOT EXISTS idx_notifications_role ON notifications(target_role, is_read);
    CREATE INDEX IF NOT EXISTS idx_outbox_status ON sync_outbox(status, created_at);
  `);

  // Safe migration for existing SQLite databases created before server_storage_id existed
  try {
    await db.execAsync(
      `ALTER TABLE bookings ADD COLUMN server_storage_id TEXT;`,
    );
  } catch {
    // Column already exists
  }
};