


import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_BOOKINGS,
    ATTENDANT_HUB_NAME,
    BOOKING_DATE_OPTIONS,
    BOOKING_STATUS_OPTIONS,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ComponentRef, useMemo, useRef, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { BookingRecord, BookingStatus } from "./bookings/types";
import OperationsFilterCard from "./operations/OperationsFilterCard";
import OperationsHeaderSection from "./operations/OperationsHeaderSection";
import OperationsSectionGroup from "./operations/OperationsSectionGroup";


interface OperationSectionMeta {
    key: string;
    title: string;
    subtitle: string;
    statuses: BookingStatus[];
}

const OPERATION_SECTIONS: OperationSectionMeta[] = [
    {
        key: "pending-checkin",
        title: "Pending check-in",
        subtitle: "Bookings waiting for physical receiving",
        statuses: ["pending_checkin", "confirmed"],
    },
    {
        key: "in-storage",
        title: "In storage",
        subtitle: "Produce currently held at the facility",
        statuses: ["in_storage"],
    },
    {
        key: "pending-checkout",
        title: "Pending check out",
        subtitle: "Storage period has ended or release is due",
        statuses: ["pending_checkout"],
    },
    {
        key: "checked-out",
        title: "Checked out",
        subtitle: "Produce has been released",
        statuses: ["checked_out", "completed"],
    },
];

const AttendantOperations = () => {
    const { user } = useAuth();
    const searchInputRef = useRef<ComponentRef<typeof TextInput>>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedDate, setSelectedDate] = useState("all");
    const [selectedStatus, setSelectedStatus] = useState("all");

    const uniqueBookings = useMemo(() => {
        const seenCodes = new Set<string>();
        return ATTENDANT_BOOKINGS.filter((item) => {
            if (item.id === "bk-pending-checkout-1") return false;
            if (seenCodes.has(item.bookingCode)) return false;
            seenCodes.add(item.bookingCode);
            return true;
        });
    }, []);

    const filteredBookings = useMemo(() => {
        const normalizedQuery = searchQuery.trim().toLowerCase();

        return uniqueBookings.filter((booking) => {
            if (selectedDate !== "all" && booking.expectedDate !== selectedDate) {
                return false;
            }

            if (selectedStatus !== "all" && booking.status !== selectedStatus) {
                return false;
            }

            if (!normalizedQuery) return true;

            return (
                booking.bookingCode.toLowerCase().includes(normalizedQuery) ||
                booking.farmerName.toLowerCase().includes(normalizedQuery) ||
                booking.phoneNumber.toLowerCase().includes(normalizedQuery) ||
                booking.produce.toLowerCase().includes(normalizedQuery)
            );
        });
    }, [uniqueBookings, searchQuery, selectedDate, selectedStatus]);

    const sections = useMemo(() => {
        return OPERATION_SECTIONS.map((section) => ({
            ...section,
            items: filteredBookings.filter((booking) =>
                section.statuses.includes(booking.status),
            ),
        })).filter(
            (section) => selectedStatus === "all" || section.items.length > 0,
        );
    }, [filteredBookings, selectedStatus]);

    const handleResetFilters = () => {
        setSearchQuery("");
        setSelectedDate("all");
        setSelectedStatus("all");
    };

    const handleOpenBooking = (booking: BookingRecord) => {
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
                onPressProfile={() => router.push("/(root)/(tabs)/more")}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <OperationsHeaderSection
                    onPressFindBooking={() => searchInputRef.current?.focus()}
                />

                <OperationsFilterCard
                    searchInputRef={searchInputRef}
                    searchQuery={searchQuery}
                    selectedDate={selectedDate}
                    selectedStatus={selectedStatus}
                    dateOptions={BOOKING_DATE_OPTIONS}
                    statusOptions={BOOKING_STATUS_OPTIONS}
                    onChangeSearch={setSearchQuery}
                    onSelectDate={setSelectedDate}
                    onSelectStatus={setSelectedStatus}
                    onReset={handleResetFilters}
                />

                <Text style={styles.lastUpdatedText}>Last updated 10:05</Text>

                {sections.map((section) => (
                    <OperationsSectionGroup
                        key={section.key}
                        title={section.title}
                        subtitle={section.subtitle}
                        bookings={section.items}
                        onPressBooking={handleOpenBooking}
                    />
                ))}
            </ScrollView>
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
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 28,
        gap: 16,
    },
    lastUpdatedText: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
});
