


import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_BOOKINGS,
    ATTENDANT_HUB_NAME,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BookingStatusBadge from "./BookingStatusBadge";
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

    const booking = useMemo(() => {
        const found =
            ATTENDANT_BOOKINGS.find((item) => item.id === bookingId) ??
            ATTENDANT_BOOKINGS[0];

        return statusOverride ? { ...found, status: statusOverride } : found;
    }, [bookingId, statusOverride]);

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

    const handleRequestEarlyCheckout = () => {
        console.log("Request early check out for:", booking.bookingCode);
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
                onPressProfile={() => router.push("/(root)/profile" as unknown as Href)}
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
    heroSection: {
        gap: 12,
    },
    backRow: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
    },
    backText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.78,
    },
    identityCard: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 20,
        gap: 12,
    },
    identityCode: {
        fontSize: 24,
        lineHeight: 32,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    identityMeta: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    badgeWrap: {
        alignSelf: "flex-start",
    },
    heroButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        marginTop: 4,
    },
    heroButtonText: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
});