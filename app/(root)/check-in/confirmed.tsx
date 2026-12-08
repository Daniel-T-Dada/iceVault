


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
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProduceCheckInConfirmedScreen = () => {
    const { user } = useAuth();
    const params = useLocalSearchParams<{
        bookingId?: string;
        produceType?: string;
        actualReceived?: string;
        unit?: string;
    }>();

    const booking = useMemo(() => {
        return (
            ATTENDANT_BOOKINGS.find((item) => item.id === params.bookingId) ??
            ATTENDANT_BOOKINGS[0]
        );
    }, [params.bookingId]);

    const produceType = params.produceType || booking.produce;
    const actualReceived = params.actualReceived
        ? Number(params.actualReceived)
        : Math.max(booking.crates - 4, 1);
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