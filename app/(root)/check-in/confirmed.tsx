


import CheckedInCustomerCard from "@/components/dashboards/attendant/check-in/CheckedInCustomerCard";
import CheckInConfirmedActions from "@/components/dashboards/attendant/check-in/CheckInConfirmedActions";
import CheckInStorageSummaryCard from "@/components/dashboards/attendant/check-in/CheckInStorageSummaryCard";
import CheckInSuccessCard from "@/components/dashboards/attendant/check-in/CheckInSuccessCard";
import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_BOOKINGS,
    ATTENDANT_HUB_NAME,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { useIceVaultStore } from "@/stores/useIceVaultStore";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProduceCheckInConfirmedScreen = () => {
    const { user } = useAuth();
    const bookings = useIceVaultStore((state) => state.attendantBookings);
    const params = useLocalSearchParams<{
        bookingId?: string;
        produceType?: string;
        actualReceived?: string;
        unit?: string;
    }>();

    const booking = useMemo(() => {
        const source = bookings.length > 0 ? bookings : ATTENDANT_BOOKINGS;
        return source.find((item) => item.id === params.bookingId) ?? source[0];
    }, [bookings, params.bookingId]);

    const produceType = params.produceType || booking.produce;
    const actualReceived = params.actualReceived
        ? Number(params.actualReceived)
        : booking.crates;
    const unit = params.unit || "Crates";

    const handleBackToDashboard = () => {
        router.replace("/(root)/(tabs)/dashboard");
    };

    const handleViewStorageRecord = () => {
        router.replace({
            pathname: "/(root)/bookings/[id]",
            params: { id: booking.id, status: "in_storage" },
        });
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
                <CheckInSuccessCard />

                <CheckedInCustomerCard
                    farmerName={booking.farmerName}
                    phoneNumber={booking.phoneNumber}
                />

                <CheckInStorageSummaryCard
                    bookingCode={booking.bookingCode}
                    produceType={produceType}
                    actualReceived={actualReceived}
                    unit={unit}
                    storageDates={booking.storageDates}
                    facilityName={booking.facilityName}
                    assignedZone={booking.chillerSlot}
                />
            </ScrollView>

            <CheckInConfirmedActions
                onPressBackToDashboard={handleBackToDashboard}
                onPressViewStorageRecord={handleViewStorageRecord}
            />
        </SafeAreaView>
    );
};

export default ProduceCheckInConfirmedScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 20,
        gap: 14,
    },
});