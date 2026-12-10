import {
    ATTENDANT_HUB_NAME,
    ATTENDANT_STATS,
    ATTENDANT_STORAGE_CAPACITY,
    FLOOR_ACTIVITY_EVENTS,
    RECENT_BOOKING_EVENTS,
    WEEKLY_BOOKING_ACTIVITY,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { useIceVaultStore } from "@/stores/useIceVaultStore";
import { Href, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AttendantHeader from "./home/AttendantHeader";
import BookingActivityChartCard from "./home/BookingActivityChartCard";
import FloorActivityCard from "./home/FloorActivityCard";
import GreetingSection from "./home/GreetingSection";
import RecentBookingActivityCard from "./home/RecentBookingActivityCard";
import StatsGrid from "./home/StatsGrid";
import StorageCard from "./home/StorageCard";

const AttendantDashboard = () => {
    const { user } = useAuth();
    const bookings = useIceVaultStore((state) => state.attendantBookings);
    const facilities = useIceVaultStore((state) => state.facilities);

    const firstName = user?.fullName?.trim().split(/\s+/)[0] || "Kabiru";

    const liveStats = useMemo(() => {
        const pendingCheckIn = bookings.filter(
            (b) => b.status === "pending_checkin" || b.status === "confirmed",
        ).length;
        const inStorage = bookings.filter(
            (b) => b.status === "in_storage",
        ).length;
        const pendingCheckout = bookings.filter(
            (b) => b.status === "pending_checkout",
        ).length;
        const checkedOut = bookings.filter(
            (b) => b.status === "checked_out" || b.status === "completed",
        ).length;

        const counts = [
            pendingCheckIn,
            inStorage,
            pendingCheckout,
            checkedOut,
        ];

        return ATTENDANT_STATS.map((stat, index) => ({
            ...stat,
            value:
                index < counts.length ? String(counts[index]) : stat.value,
        }));
    }, [bookings]);

    const storageCapacity = useMemo(() => {
        const hubFacility =
            facilities.find(
                (f) =>
                    f.name.toLowerCase() === ATTENDANT_HUB_NAME.toLowerCase(),
            ) ?? facilities.find((f) => f.capacityUnit === "crates");

        if (!hubFacility) {
            return ATTENDANT_STORAGE_CAPACITY;
        }

        return {
            occupied: hubFacility.occupiedCapacity,
            available: hubFacility.availableCapacity,
            total: hubFacility.totalCapacity,
            unit: hubFacility.capacityUnit,
        };
    }, [facilities]);

    const handleFindBookingPress = () => {
        router.push("/(root)/booking-lookup" as Href);
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <AttendantHeader
                hubName={ATTENDANT_HUB_NAME}
                fullName={user?.fullName || "Kabiru"}
                onPressProfile={() => router.push("/(root)/(tabs)/more")}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <GreetingSection
                    firstName={firstName}
                    hubName={ATTENDANT_HUB_NAME}
                    onFindBookingPress={handleFindBookingPress}
                />

                <StatsGrid stats={liveStats} />

                <StorageCard
                    occupied={storageCapacity.occupied}
                    available={storageCapacity.available}
                    total={storageCapacity.total}
                    unit={storageCapacity.unit}
                />

                <BookingActivityChartCard data={WEEKLY_BOOKING_ACTIVITY} />

                <RecentBookingActivityCard
                    events={RECENT_BOOKING_EVENTS}
                    onPressViewAll={() => router.push("/(root)/(tabs)/bookings")}
                />

                <FloorActivityCard
                    events={FLOOR_ACTIVITY_EVENTS}
                    onPressViewAll={() => router.push("/(root)/(tabs)/storage")}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

export default AttendantDashboard;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    scrollContent: {
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 28,
        gap: 18,
    },
});