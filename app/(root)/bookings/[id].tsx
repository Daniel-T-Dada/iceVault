



import AssignedFacilityCard from "@/components/dashboards/attendant/bookings/details/AssignedFacilityCard";
import BookingDetailsFooter from "@/components/dashboards/attendant/bookings/details/BookingDetailsFooter";
import BookingDetailsHeader from "@/components/dashboards/attendant/bookings/details/BookingDetailsHeader";
import BookingNotesCard from "@/components/dashboards/attendant/bookings/details/BookingNotesCard";
import BookingSummaryCard from "@/components/dashboards/attendant/bookings/details/BookingSummaryCard";
import ContactCustomerCard from "@/components/dashboards/attendant/bookings/details/ContactCustomerCard";
import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_BOOKINGS,
    ATTENDANT_HUB_NAME,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { Href, router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BookingDetailsScreen = () => {
    const { user } = useAuth();
    const { id } = useLocalSearchParams<{ id?: string }>();

    const booking = useMemo(() => {
        return (
            ATTENDANT_BOOKINGS.find((item) => item.id === id) ??
            ATTENDANT_BOOKINGS[0]
        );
    }, [id]);

    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/(root)/(tabs)/bookings");
        }
    };

    const handleProceedToCheckIn = () => {
        router.push({
            pathname: "/(root)/check-in",
            params: { bookingId: booking.id },
        } as unknown as Href);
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
                <BookingDetailsHeader
                    bookingCode={booking.bookingCode}
                    status={booking.status}
                    createdDate={booking.createdDate}
                    expectedDate={booking.expectedDate}
                    expectedTime={booking.expectedTime}
                    onPressBack={handleBack}
                />

                <BookingSummaryCard booking={booking} />

                <AssignedFacilityCard
                    facilityName={booking.facilityName}
                    facilityLocation={booking.facilityLocation}
                    chillerSlot={booking.chillerSlot}
                />

                <BookingNotesCard notes={booking.notes} />

                <ContactCustomerCard phoneNumber={booking.phoneNumber} />
            </ScrollView>

            <BookingDetailsFooter onProceedToCheckIn={handleProceedToCheckIn} />
        </SafeAreaView>
    );
};

export default BookingDetailsScreen;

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