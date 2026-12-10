



import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import BookingCustomerCard from "@/components/dashboards/attendant/lookup/BookingCustomerCard";
import LookupFooter from "@/components/dashboards/attendant/lookup/LookupFooter";
import LookupStepper from "@/components/dashboards/attendant/lookup/LookupStepper";
import ReservationStorageCard from "@/components/dashboards/attendant/lookup/ReservationStorageCard";
import VerifiedStatusCard from "@/components/dashboards/attendant/lookup/VerifiedStatusCard";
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

const BookingVerifyScreen = () => {
    const { user } = useAuth();
    const bookings = useIceVaultStore((state) => state.attendantBookings);
    const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();

    const booking = useMemo(() => {
        const source = bookings.length > 0 ? bookings : ATTENDANT_BOOKINGS;
        return source.find((item) => item.id === bookingId) ?? source[0];
    }, [bookingId, bookings]);

    const handleProceedToCheckIn = () => {
        router.push({
            pathname: "/(root)/check-in" as never,
            params: { bookingId: booking.id },
        });
    };

    const handleBackToLookup = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/(root)/booking-lookup" as Href);
        }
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
                <LookupStepper currentStep={2} />

                <VerifiedStatusCard />

                <BookingCustomerCard
                    farmerName={booking.farmerName}
                    phoneNumber={booking.phoneNumber}
                    status={booking.status}
                />

                <ReservationStorageCard booking={booking} />
            </ScrollView>

            <LookupFooter
                primaryLabel="Proceed to check-in"
                primaryIcon="arrow-forward"
                backLabel="Back to lookup"
                onPrimaryPress={handleProceedToCheckIn}
                onBackPress={handleBackToLookup}
            />
        </SafeAreaView>
    );
};

export default BookingVerifyScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 24,
        gap: 16,
    },
});