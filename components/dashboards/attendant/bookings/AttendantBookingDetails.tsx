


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

interface AttendantBookingDetailsProps {
    bookingId?: string;
}

const AttendantBookingDetails = ({
    bookingId,
}: AttendantBookingDetailsProps) => {
    const { user } = useAuth();

    const booking = useMemo(() => {
        return (
            ATTENDANT_BOOKINGS.find((item) => item.id === bookingId) ??
            ATTENDANT_BOOKINGS[0]
        );
    }, [bookingId]);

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

    const handleProceedToCheckOut = () => {
        router.push({
            pathname: "/(root)/check-out",
            params: { bookingId: booking.id },
        } as unknown as Href);
    };

    const handleViewReceipt = () => {
        router.push({
            pathname: "/(root)/check-out/receipt",
            params: { bookingId: booking.id },
        } as unknown as Href);
    };

    const handleEarlyCheckoutRequest = () => {
        Alert.alert(
            "Early Check-Out Request",
            `Send an early check-out request for ${booking.bookingCode} (${booking.farmerName}) to the operator?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Proceed to Checkout",
                    onPress: handleProceedToCheckOut,
                },
            ]
        );
    };

    const handleManageExtension = () => {
        Alert.alert(
            "Storage Extension",
            `Extension options for ${booking.bookingCode} (${booking.storageDates}) can be submitted for operator approval.`,
            [{ text: "OK" }]
        );
    };

    const isPendingCheckIn = booking.status === "pending_checkin";
    const isInStorage = booking.status === "in_storage";
    const isPendingCheckout = booking.status === "pending_checkout";
    const isCheckedOut = booking.status === "checked_out";
    const showActionHeroCard = isPendingCheckout || isCheckedOut;

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <AttendantHeader
                hubName={ATTENDANT_HUB_NAME}
                fullName={user?.fullName || "Kabiru"}
                onPressProfile={() => router.push("/(root)/profile" as unknown as Href)}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {showActionHeroCard ? (
                    <View style={styles.heroSection}>
                        <Pressable
                            accessibilityRole="button"
                            hitSlop={8}
                            onPress={handleBack}
                            style={({ pressed }) => [
                                styles.backRow,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Ionicons name="arrow-back" size={16} color={Colors.primary} />
                            <Text style={styles.backText}>Back to bookings</Text>
                        </Pressable>

                        <View style={styles.identityCard}>
                            <Text style={styles.identityCode}>{booking.bookingCode}</Text>
                            <Text style={styles.identityMeta}>
                                Created {booking.createdDate} · {booking.expectedDate},{" "}
                                {booking.expectedTime}
                            </Text>
                            <View style={styles.badgeWrap}>
                                <BookingStatusBadge status={booking.status} />
                            </View>
                            <Pressable
                                accessibilityRole="button"
                                onPress={
                                    isPendingCheckout
                                        ? handleProceedToCheckOut
                                        : handleViewReceipt
                                }
                                style={({ pressed }) => [
                                    styles.heroButton,
                                    pressed && styles.pressed,
                                ]}
                            >
                                <Ionicons
                                    name={
                                        isPendingCheckout
                                            ? "arrow-forward"
                                            : "receipt-outline"
                                    }
                                    size={18}
                                    color={Colors.onPrimary}
                                />
                                <Text style={styles.heroButtonText}>
                                    {isPendingCheckout
                                        ? "Proceed to checkout"
                                        : "View receipt"}
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                ) : (
                    <BookingDetailsHeader
                        bookingCode={booking.bookingCode}
                        status={booking.status}
                        createdDate={booking.createdDate}
                        expectedDate={booking.expectedDate}
                        expectedTime={booking.expectedTime}
                        onPressBack={handleBack}
                    />
                )}

                <BookingSummaryCard booking={booking} />

                <AssignedFacilityCard
                    facilityName={booking.facilityName}
                    facilityLocation={booking.facilityLocation}
                    chillerSlot={booking.chillerSlot}
                />

                <BookingNotesCard notes={booking.notes} />

                <ContactCustomerCard
                    phoneNumber={booking.phoneNumber}
                    showPrimaryPhone={showActionHeroCard}
                    showStorageActions={isInStorage || isPendingCheckout}
                    onRequestEarlyCheckout={handleEarlyCheckoutRequest}
                    onManageExtension={handleManageExtension}
                />
            </ScrollView>

            {isPendingCheckIn ? (
                <BookingDetailsFooter onProceedToCheckIn={handleProceedToCheckIn} />
            ) : null}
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