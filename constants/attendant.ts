


import { Colors } from "@/constants/theme";
import type {
    BookingRecord,
    FilterOption,
} from "@/components/dashboards/attendant/bookings/types";
import type { DailyBookingStat } from "@/components/dashboards/attendant/home/BookingActivityChartCard";
import type { FloorActivityEvent } from "@/components/dashboards/attendant/home/FloorActivityCard";
import type { RecentBookingEvent } from "@/components/dashboards/attendant/home/RecentBookingActivityCard";
import type { StatCardItem } from "@/components/dashboards/attendant/home/StatCard";
import type { ConditionOption } from "@/components/dashboards/attendant/check-in/types";
import type { AttendantNotification } from "@/components/dashboards/attendant/notifications/types";

export const MAX_CONDITION_PHOTOS = 4;

export const ATTENDANT_HUB_NAME = "Kano Fresh Hub";

export const ATTENDANT_STORAGE_CAPACITY = {
    occupied: 864,
    available: 336,
    total: 1200,
    unit: "crates",
} as const;

export const ATTENDANT_STATS: StatCardItem[] = [
    {
        id: "total-bookings",
        label: "Total bookings",
        value: "128",
        subtext: "12% vs last month",
        subtextColor: Colors.primary,
    },
    {
        id: "pending-checkins",
        label: "Pending check-ins",
        value: "08",
        subtext: "3 arriving today",
        labelColor: "#d97706",
    },
    {
        id: "active-storage",
        label: "Active storage",
        value: "86",
        subtext: "72% of capacity",
    },
    {
        id: "completed-checkouts",
        label: "Completed check-outs",
        value: "34",
        subtext: "8 this week",
        subtextColor: Colors.primary,
    },
];

export const WEEKLY_BOOKING_ACTIVITY: DailyBookingStat[] = [
    { day: "Mon", arrivals: 14, checkOuts: 8 },
    { day: "Tue", arrivals: 18, checkOuts: 11 },
    { day: "Wed", arrivals: 12, checkOuts: 7 },
    { day: "Thu", arrivals: 21, checkOuts: 10 },
    { day: "Fri", arrivals: 16, checkOuts: 9 },
    { day: "Sat", arrivals: 26, checkOuts: 14 },
    { day: "Sun", arrivals: 20, checkOuts: 12 },
];

export const RECENT_BOOKING_EVENTS: RecentBookingEvent[] = [
    {
        id: "bk-1",
        type: "received",
        title: "New booking received",
        farmerName: "Amina Yusuf",
        bookingCode: "IV-24083",
        timestamp: "09:12",
    },
    {
        id: "bk-2",
        type: "confirmed",
        title: "Booking confirmed",
        farmerName: "Chinedu Okafor",
        bookingCode: "IV-24082",
        timestamp: "08:45",
    },
    {
        id: "bk-3",
        type: "checkout",
        title: "Check-out completed",
        farmerName: "Emmanuel Adeyemi",
        bookingCode: "IV-24075",
        timestamp: "Yesterday",
    },
];

export const FLOOR_ACTIVITY_EVENTS: FloorActivityEvent[] = [
    {
        id: "fl-1",
        type: "checked_in",
        title: "Produce checked in",
        subtitle: "24 crates · Chiller B, Row 02",
        timestamp: "10:04",
    },
    {
        id: "fl-2",
        type: "checkout_ready",
        title: "Check-out ready",
        subtitle: "24 crates · Chiller B, Row 02",
        timestamp: "08:21",
    },
    {
        id: "fl-3",
        type: "quantity_review",
        title: "Quantity review pending",
        subtitle: "IV-24081 · 4-crate difference",
        timestamp: "07:55",
    },
];

export const ATTENDANT_BOOKINGS: BookingRecord[] = [
    {
        id: "bk-pending-checkout-1",
        bookingCode: "IV-24082",
        farmerName: "Chinedu Okafor",
        phoneNumber: "0805 662 1044",
        produce: "Peppers",
        crates: 24,
        storageUnits: 24,
        storageDates: "22 Nov – 30 Nov 2026",
        daysReserved: 8,
        dailyRate: "₦1,800",
        createdDate: "20 Nov 2026",
        expectedDate: "22 Nov",
        expectedTime: "09:30",
        facilityName: "Kano Fresh Hub",
        facilityLocation: "Kano, Nigeria",
        chillerSlot: "Chiller A · Row 04",
        status: "pending_checkout",
        notes:
            "Customer will arrive with two assistants. Keep crates in the low-humidity tomato zone.",
    },
    {
        id: "1",
        bookingCode: "IV-24083",
        farmerName: "Amina Yusuf",
        phoneNumber: "0803 214 8871",
        produce: "Tomatoes",
        produceCategory: "Fresh produce",
        crates: 48,
        storageUnits: 48,
        createdDate: "20 Nov 2026",
        expectedDate: "22 Nov",
        expectedTime: "09:30",
        storageDates: "22 Nov – 27 Nov 2026",
        durationLabel: "5 days reserved",
        dailyRate: "₦1,600",
        facilityName: "Kano Fresh Hub",
        facilityLocation: "Kano, Nigeria",
        chillerSlot: "Chiller A · Row 02",
        notes: "Inspect crates on arrival and store in Zone A.",
        status: "pending_checkin",
    },
    {
        id: "2",
        bookingCode: "IV-24082",
        farmerName: "Chinedu Okafor",
        phoneNumber: "0805 662 1044",
        produce: "Peppers",
        produceCategory: "Fresh produce",
        crates: 24,
        createdDate: "19 Nov 2026",
        expectedDate: "22 Nov",
        expectedTime: "08:15",
        storageDates: "22 Nov – 27 Nov 2026",
        durationLabel: "5 days reserved",
        dailyRate: "₦1,800",
        facilityName: "Kano Fresh Hub",
        facilityLocation: "Kano, Nigeria",
        chillerSlot: "Chiller B · Row 02",
        notes: "Store away from ethylene-producing produce.",
        status: "in_storage",
    },
    {
        id: "3",
        bookingCode: "IV-24079",
        farmerName: "Fatima Bello",
        phoneNumber: "0810 449 2390",
        produce: "Carrots",
        produceCategory: "Root vegetables",
        crates: 36,
        createdDate: "18 Nov 2026",
        expectedDate: "21 Nov",
        expectedTime: "16:45",
        storageDates: "21 Nov – 28 Nov 2026",
        durationLabel: "7 days reserved",
        dailyRate: "₦1,600",
        facilityName: "Kano Fresh Hub",
        facilityLocation: "Kano, Nigeria",
        chillerSlot: "Chiller A · Row 01",
        notes: "Pre-washed crates; inspect moisture barrier on arrival.",
        status: "in_storage",
    },
    {
        id: "4",
        bookingCode: "IV-24076",
        farmerName: "Emmanuel Adeyemi",
        phoneNumber: "0706 281 7762",
        produce: "Greens",
        produceCategory: "Leafy greens",
        crates: 18,
        createdDate: "18 Nov 2026",
        expectedDate: "21 Nov",
        expectedTime: "12:20",
        storageDates: "21 Nov – 24 Nov 2026",
        durationLabel: "3 days reserved",
        dailyRate: "₦2,000",
        facilityName: "Kano Fresh Hub",
        facilityLocation: "Kano, Nigeria",
        chillerSlot: "Chiller C · Row 03",
        notes: "Scheduled for midday pickup by distributor van.",
        status: "pending_checkout",
    },
    {
        id: "5",
        bookingCode: "IV-24071",
        farmerName: "Hauwa Abdullahi",
        phoneNumber: "0802 990 4421",
        produce: "Mangoes",
        produceCategory: "Fresh fruit",
        crates: 60,
        createdDate: "17 Nov 2026",
        expectedDate: "20 Nov",
        expectedTime: "14:00",
        storageDates: "20 Nov – 27 Nov 2026",
        durationLabel: "7 days reserved",
        dailyRate: "₦1,700",
        facilityName: "Kano Fresh Hub",
        facilityLocation: "Kano, Nigeria",
        chillerSlot: "Chiller B · Row 05",
        status: "in_storage",
    },
    {
        id: "6",
        bookingCode: "IV-24068",
        farmerName: "Babatunde Akinyemi",
        phoneNumber: "0814 321 5608",
        produce: "Cucumbers",
        produceCategory: "Fresh produce",
        crates: 30,
        createdDate: "16 Nov 2026",
        expectedDate: "20 Nov",
        expectedTime: "10:30",
        storageDates: "20 Nov – 23 Nov 2026",
        durationLabel: "3 days reserved",
        dailyRate: "₦1,800",
        facilityName: "Kano Fresh Hub",
        facilityLocation: "Kano, Nigeria",
        chillerSlot: "Chiller A · Row 06",
        status: "checked_out",
    },

    {
        id: "6",
        bookingCode: "IV-24068",
        farmerName: "Babatunde Akinyemi",
        phoneNumber: "0814 321 5608",
        produce: "Cucumber",
        produceCategory: "Fresh produce",
        crates: 30,
        storageUnits: 24,
        createdDate: "20 Nov 2026",
        expectedDate: "20 Nov",
        expectedTime: "08:30AM",
        storageDates: "17 Nov – 20 Nov 2026",
        durationLabel: "3 days reserved",
        dailyRate: "₦1,500",
        facilityName: "Kano Fresh Hub",
        facilityLocation: "Kano, Nigeria",
        chillerSlot: "Chiller A · Row 04",
        notes:
            "Checked in by Kabiru Adamu at 02:39. Maintain airflow around the top stack.",
        status: "checked_out",
    },
];

export const BOOKING_DATE_OPTIONS: FilterOption[] = [
    { label: "All dates", value: "all" },
    { label: "22 Nov", value: "22 Nov" },
    { label: "21 Nov", value: "21 Nov" },
    { label: "20 Nov", value: "20 Nov" },
];

export const BOOKING_STATUS_OPTIONS: FilterOption[] = [
    { label: "All statuses", value: "all" },
    { label: "Pending check-in", value: "pending_checkin" },
    { label: "In storage", value: "in_storage" },
    { label: "Pending checkout", value: "pending_checkout" },
    { label: "Checked Out", value: "checked_out" },
];

export const PRODUCE_TYPE_OPTIONS: FilterOption[] = [
    { label: "Tomatoes", value: "Tomatoes" },
    { label: "Peppers", value: "Peppers" },
    { label: "Carrots", value: "Carrots" },
    { label: "Greens", value: "Greens" },
    { label: "Mangoes", value: "Mangoes" },
    { label: "Cucumbers", value: "Cucumbers" },
    { label: "Onions", value: "Onions" },
];

export const STORAGE_UNIT_OPTIONS: FilterOption[] = [
    { label: "Crates", value: "Crates" },
    { label: "Bags", value: "Bags" },
    { label: "Baskets", value: "Baskets" },
    { label: "Boxes", value: "Boxes" },
];

export const PRODUCE_CONDITION_OPTIONS: ConditionOption[] = [
    {
        value: "good",
        label: "Good",
        description: "Fresh and ready for storage",
    },
    {
        value: "fair",
        label: "Fair",
        description: "Minor issues to note",
    },
    {
        value: "poor",
        label: "Poor",
        description: "Needs attention before storage",
    },
];

export const ATTENDANT_PROFILE_DATA = {
    staffId: "IV-ATT-014",
    roleTitle: "Attendant · Facility manager",
    phoneNumber: "0806 441 2089",
    email: "kabiru.adamu@icevault.ng",
    currentShift: "Morning · 07:00–15:00",
    facilityLocation: "Kano, Nigeria",
} as const;

export const ATTENDANT_WORKSPACE_PERMISSIONS: string[] = [
    "Booking verification",
    "Produce check-in",
    "Storage monitoring",
    "Produce checkout",
    "Early checkout and extension requests",
];

export const ATTENDANT_NOTIFICATION_PREFERENCES = [
    {
        id: "notif-checkin-release",
        label: "Check-in and release updates",
        status: "Enabled",
    },
    {
        id: "notif-operator-decisions",
        label: "Operator decisions",
        status: "Enabled",
    },
] as const;

export const ATTENDANT_NOTIFICATIONS: AttendantNotification[] = [
    {
        id: "notif-1",
        category: "booking_received",
        title: "Storage booking received",
        message: "Amina Yusuf · IV-24083 has been added to today's arrivals.",
        timestamp: "8 min ago",
        isRead: false,
        bookingId: "1",
    },
    {
        id: "notif-2",
        category: "checkin_request",
        title: "New check-in request",
        message:
            "IV-24083 is expected at 09:30 today and is ready for verification.",
        timestamp: "12 min ago",
        isRead: false,
        bookingId: "1",
    },
    {
        id: "notif-3",
        category: "checked_in",
        title: "Produce checked in",
        message: "24 crates of peppers are now in Chiller B · Row 02.",
        timestamp: "1 hr ago",
        isRead: false,
        bookingId: "2",
    },
    {
        id: "notif-4",
        category: "checkout_completed",
        title: "Produce check out completed",
        message: "IV-24076 was checked out and the receipt is available.",
        timestamp: "Yesterday",
        isRead: true,
        bookingId: "4",
    },
    {
        id: "notif-5",
        category: "early_checkout_submitted",
        title: "Early checkout request submitted",
        message: "A customer request is waiting for operator review.",
        timestamp: "Yesterday",
        isRead: true,
    },
    {
        id: "notif-6",
        category: "extension_requested",
        title: "Storage extension request",
        message: "An extension request was sent to the operator for approval.",
        timestamp: "Yesterday",
        isRead: true,
    },
    {
        id: "notif-7",
        category: "extension_granted",
        title: "Storage extension granted",
        message: "An extension request was approved by the operator.",
        timestamp: "Yesterday",
        isRead: true,
    },
];
