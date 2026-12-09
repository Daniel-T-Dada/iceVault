import {
    ATTENDANT_BOOKINGS,
    ATTENDANT_HUB_NAME,
    BOOKING_DATE_OPTIONS,
    BOOKING_STATUS_OPTIONS,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BookingCard from "./bookings/BookingCard";
import BookingsFilterHeader from "./bookings/BookingsFilterHeader";
import FilterPickerModal from "./bookings/FilterPickerModal";
import { BookingRecord, BookingStatus } from "./bookings/types";
import AttendantHeader from "./home/AttendantHeader";

interface OperationGroup {
    status: BookingStatus;
    title: string;
    subtitle: string;
}

const OPERATION_GROUPS: OperationGroup[] = [
    {
        status: "pending_checkin",
        title: "Pending check-in",
        subtitle: "Bookings waiting for physical receiving",
    },
    {
        status: "in_storage",
        title: "In storage",
        subtitle: "Produce currently held at the facility",
    },
    {
        status: "pending_checkout",
        title: "Pending check out",
        subtitle: "Storage period has ended or release is due",
    },
    {
        status: "checked_out",
        title: "Checked out",
        subtitle: "Produce has been released",
    },
];

const AttendantOperations = () => {
    const { user } = useAuth();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedDate, setSelectedDate] = useState("all");
    const [selectedStatus, setSelectedStatus] = useState("all");
    const [activePicker, setActivePicker] = useState<"date" | "status" | null>(null);

    const selectedDateLabel =
        BOOKING_DATE_OPTIONS.find((item) => item.value === selectedDate)?.label ||
        "All dates";
    const selectedStatusLabel =
        BOOKING_STATUS_OPTIONS.find((item) => item.value === selectedStatus)
            ?.label || "All statuses";

    const filteredBookings = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return ATTENDANT_BOOKINGS.filter((booking) => {
            const matchesSearch =
                !query ||
                booking.bookingCode.toLowerCase().includes(query) ||
                booking.farmerName.toLowerCase().includes(query) ||
                booking.phoneNumber.toLowerCase().includes(query) ||
                booking.produce.toLowerCase().includes(query);

            const matchesDate =
                selectedDate === "all" || booking.expectedDate === selectedDate;
            const matchesStatus =
                selectedStatus === "all" || booking.status === selectedStatus;

            return matchesSearch && matchesDate && matchesStatus;
        });
    }, [searchQuery, selectedDate, selectedStatus]);

    const groupedBookings = useMemo(() => {
        return OPERATION_GROUPS.map((group) => ({
            ...group,
            items: filteredBookings.filter((b) => b.status === group.status),
        })).filter(
            (group) =>
                selectedStatus === "all" ||
                group.status === selectedStatus ||
                group.items.length > 0
        );
    }, [filteredBookings, selectedStatus]);

    const handleResetFilters = () => {
        setSearchQuery("");
        setSelectedDate("all");
        setSelectedStatus("all");
    };

    const handlePressBooking = (booking: BookingRecord) => {
        router.push({
            pathname: "/(root)/bookings/[id]",
            params: { id: booking.id },
        } as unknown as Href);
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <AttendantHeader
                hubName={ATTENDANT_HUB_NAME}
                fullName={user?.fullName || "Kabiru Adamu"}
                onPressProfile={() => router.push("/(root)/profile" as unknown as Href)}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.headingBlock}>
                    <Text style={styles.title}>Today’s Operations</Text>
                    <Text style={styles.subtitle}>
                        Verify arrivals, monitor stored produce and release bookings ready
                        for checkout.
                    </Text>

                    <Pressable
                        accessibilityRole="button"
                        onPress={() => router.push("/(root)/booking-lookup" as unknown as Href)}
                        style={({ pressed }) => [
                            styles.findBookingButton,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Ionicons name="search-outline" size={18} color={Colors.onPrimary} />
                        <Text style={styles.findBookingText}>Find a booking</Text>
                    </Pressable>
                </View>

                <BookingsFilterHeader
                    hubName={ATTENDANT_HUB_NAME}
                    searchQuery={searchQuery}
                    onChangeSearch={setSearchQuery}
                    selectedDateLabel={selectedDateLabel}
                    selectedStatusLabel={selectedStatusLabel}
                    onPressDateFilter={() => setActivePicker("date")}
                    onPressStatusFilter={() => setActivePicker("status")}
                    filteredCount={filteredBookings.length}
                    totalCount={ATTENDANT_BOOKINGS.length}
                    lastUpdated="10:05"
                />

                <Pressable
                    accessibilityRole="button"
                    onPress={handleResetFilters}
                    style={({ pressed }) => [styles.resetButton, pressed && styles.pressed]}
                >
                    <Text style={styles.resetButtonText}>Reset</Text>
                </Pressable>

                {groupedBookings.map((group) => (
                    <View key={group.status} style={styles.groupSection}>
                        <View style={styles.groupHeaderRow}>
                            <Text style={styles.groupTitle}>{group.title}</Text>
                            <View style={styles.countBadge}>
                                <Text style={styles.countBadgeText}>
                                    {String(group.items.length).padStart(2, "0")}
                                </Text>
                            </View>
                        </View>
                        <Text style={styles.groupSubtitle}>{group.subtitle}</Text>

                        {group.items.length === 0 ? (
                            <View style={styles.emptyGroupCard}>
                                <Text style={styles.emptyGroupText}>
                                    No bookings in this stage
                                </Text>
                            </View>
                        ) : (
                            <View style={styles.cardsStack}>
                                {group.items.map((booking) => (
                                    <BookingCard
                                        key={booking.id}
                                        booking={booking}
                                        onPress={handlePressBooking}
                                    />
                                ))}
                            </View>
                        )}
                    </View>
                ))}
            </ScrollView>

            <FilterPickerModal
                visible={activePicker === "date"}
                title="Filter by date"
                options={BOOKING_DATE_OPTIONS}
                selectedValue={selectedDate}
                onSelect={setSelectedDate}
                onClose={() => setActivePicker(null)}
            />

            <FilterPickerModal
                visible={activePicker === "status"}
                title="Filter by status"
                options={BOOKING_STATUS_OPTIONS}
                selectedValue={selectedStatus}
                onSelect={setSelectedStatus}
                onClose={() => setActivePicker(null)}
            />
        </SafeAreaView>
    );
};

export default AttendantOperations;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 28,
        gap: 16,
    },
    headingBlock: {
        gap: 10,
    },
    title: {
        fontSize: 24,
        lineHeight: 32,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "400",
        color: Colors.onSurfaceVariant,
    },
    findBookingButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        marginTop: 4,
    },
    findBookingText: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.8,
    },
    resetButton: {
        height: 44,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: Colors.outlineVariant,
        backgroundColor: Colors.surface,
        alignItems: "center",
        justifyContent: "center",
    },
    resetButtonText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.primary,
    },
    groupSection: {
        gap: 8,
    },
    groupHeaderRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    groupTitle: {
        fontSize: 17,
        lineHeight: 24,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    countBadge: {
        backgroundColor: Colors.primaryContainer,
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 3,
    },
    countBadgeText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.primary,
    },
    groupSubtitle: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    cardsStack: {
        gap: 12,
        marginTop: 4,
    },
    emptyGroupCard: {
        backgroundColor: Colors.surface,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 16,
        alignItems: "center",
    },
    emptyGroupText: {
        fontSize: 13,
        color: Colors.outline,
    },
});
