


import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_BOOKINGS,
    ATTENDANT_HUB_NAME,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { useIceVaultStore } from "@/stores/useIceVaultStore";
import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AssignedFacilityCard from "./details/AssignedFacilityCard";
import BookingDetailsFooter from "./details/BookingDetailsFooter";
import BookingDetailsHeader from "./details/BookingDetailsHeader";
import BookingNotesCard from "./details/BookingNotesCard";
import BookingSummaryCard from "./details/BookingSummaryCard";
import ContactCustomerCard from "./details/ContactCustomerCard";
import PendingBookingInfoCard from "./details/PendingBookingInfoCard";
import PendingCheckoutHeaderCard from "./details/PendingCheckoutHeaderCard";
import PendingContactCustomerCard from "./details/PendingContactCustomerCard";
import type { BookingStatus } from "./types";

interface AttendantBookingDetailsProps {
    bookingId?: string;
    statusOverride?: BookingStatus;
}

const AttendantBookingDetails = ({
    bookingId,
    statusOverride,
}: AttendantBookingDetailsProps) => {
    const { user } = useAuth();
    const bookings = useIceVaultStore((state) => state.attendantBookings);
    const requestFarmerEarlyCheckout = useIceVaultStore(
        (state) => state.requestFarmerEarlyCheckout,
    );

    const booking = useMemo(() => {
        const source = bookings.length > 0 ? bookings : ATTENDANT_BOOKINGS;
        const found =
            source.find((item) => item.id === bookingId) ?? source[0];

        return statusOverride ? { ...found, status: statusOverride } : found;
    }, [bookingId, bookings, statusOverride]);

    const isPendingCheckout = booking.status === "pending_checkout";
    const isCheckedOutOrCompleted =
        booking.status === "checked_out" || booking.status === "completed";
    const usesGridDetailsLayout = isPendingCheckout || isCheckedOutOrCompleted;
    const isInStorage = booking.status === "in_storage";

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

    const handleProceedToCheckout = () => {
        router.push({
            pathname: "/(root)/check-out",
            params: { bookingId: booking.id },
        } as unknown as Href);
    };

    const handleViewReceipt = () => {
        router.push({
            pathname: "/(root)/check-out/confirmed",
            params: { bookingId: booking.id },
        } as unknown as Href);
    };

    const handleRequestEarlyCheckout = async () => {
        await requestFarmerEarlyCheckout(booking.id);
    };

    const handleManageStorageExtension = () => {
        console.log("Manage storage extension for:", booking.bookingCode);
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <AttendantHeader
                hubName={ATTENDANT_HUB_NAME}
                fullName={user?.fullName || "Kabiru"}
                onPressProfile={() => router.push("/(root)/(tabs)/more")}
            />

            {usesGridDetailsLayout ? (
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <PendingCheckoutHeaderCard
                        bookingCode={booking.bookingCode}
                        status={booking.status}
                        createdDate={booking.createdDate}
                        expectedDate={booking.expectedDate}
                        expectedTime={booking.expectedTime}
                        onPressBack={handleBack}
                        onProceedToCheckout={handleProceedToCheckout}
                        onViewReceipt={handleViewReceipt}
                    />

                    <PendingBookingInfoCard booking={booking} />

                    <AssignedFacilityCard
                        facilityName={booking.facilityName}
                        facilityLocation={booking.facilityLocation}
                        chillerSlot={booking.chillerSlot}
                    />

                    <PendingContactCustomerCard
                        phoneNumber={booking.phoneNumber}
                        showStorageActions={isPendingCheckout}
                        onPressEarlyCheckout={handleRequestEarlyCheckout}
                        onPressManageExtension={handleManageStorageExtension}
                    />
                </ScrollView>
            ) : (
                <>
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

                        <ContactCustomerCard
                            phoneNumber={booking.phoneNumber}
                            isInStorage={isInStorage}
                            onPressEarlyCheckout={handleRequestEarlyCheckout}
                            onPressManageExtension={handleManageStorageExtension}
                        />
                    </ScrollView>

                    <BookingDetailsFooter onProceedToCheckIn={handleProceedToCheckIn} />
                </>
            )}
        </SafeAreaView>
    );
};

export default AttendantBookingDetails;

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