


import CheckoutActionsSection from "@/components/dashboards/attendant/check-out/CheckoutActionsSection";
import CheckoutHeaderSection from "@/components/dashboards/attendant/check-out/CheckoutHeaderSection";
import CheckoutReleaseSummaryCard from "@/components/dashboards/attendant/check-out/CheckoutReleaseSummaryCard";
import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_BOOKINGS,
    ATTENDANT_HUB_NAME,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { useIceVaultStore } from "@/stores/useIceVaultStore";
import { router, useLocalSearchParams, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CheckoutProduceScreen = () => {
    const { user } = useAuth();
    const bookings = useIceVaultStore((state) => state.attendantBookings);
    const confirmAttendantCheckOut = useIceVaultStore(
        (state) => state.confirmAttendantCheckOut,
    );
    const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();

    const booking = useMemo(() => {
        const source = bookings.length > 0 ? bookings : ATTENDANT_BOOKINGS;
        return (
            source.find((item) => item.id === bookingId) ??
            source.find((item) => item.status === "pending_checkout") ??
            source[0]
        );
    }, [bookingId, bookings]);

    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/(root)/(tabs)/bookings");
        }
    };

    const handleConfirmRelease = async () => {
        await confirmAttendantCheckOut(
            booking.id,
            user?.fullName || "Kabiru Adamu",
        );

        router.replace({
            pathname: "/(root)/check-out/confirmed",
            params: { bookingId: booking.id },
        } as unknown as Href);
    };

    const handleBackToOperations = () => {
        router.replace("/(root)/(tabs)/storage");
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
                showsVerticalScrollIndicator={false}
            >
                <CheckoutHeaderSection
                    bookingCode={booking.bookingCode}
                    status={booking.status}
                    onPressBack={handleBack}
                />

                <CheckoutReleaseSummaryCard
                    booking={booking}
                    attendantName={user?.fullName || "Kabiru Adamu"}
                />

                <CheckoutActionsSection
                    onConfirmRelease={handleConfirmRelease}
                    onBackToOperations={handleBackToOperations}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

export default CheckoutProduceScreen;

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
});