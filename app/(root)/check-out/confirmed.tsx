



import CheckoutReceiptCard from "@/components/dashboards/attendant/check-out/CheckoutReceiptCard";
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
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Share, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const formatReceiptTimestamp = (): string => {
    const now = new Date();
    const day = now.getDate();
    const month = now.toLocaleString("en-US", { month: "long" });
    const year = now.getFullYear();
    const time = now.toLocaleString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    });
    return `${day} ${month}, ${year} ${time}`;
};

const CheckoutReceiptScreen = () => {
    const { user } = useAuth();
    const bookings = useIceVaultStore((state) => state.attendantBookings);
    const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();
    const [pdfSavedFeedback, setPdfSavedFeedback] = useState<string | null>(null);

    const booking = useMemo(() => {
        const source = bookings.length > 0 ? bookings : ATTENDANT_BOOKINGS;
        return (
            source.find((item) => item.id === bookingId) ??
            source.find((item) => item.status === "checked_out") ??
            source.find((item) => item.status === "pending_checkout") ??
            source[0]
        );
    }, [bookingId, bookings]);

    const attendantName = user?.fullName || "Kabiru Adamu";
    const checkedOutTimestamp = useMemo(() => formatReceiptTimestamp(), []);

    useEffect(() => {
        if (!pdfSavedFeedback) return;
        const timer = setTimeout(() => setPdfSavedFeedback(null), 3000);
        return () => clearTimeout(timer);
    }, [pdfSavedFeedback]);

    const handleShareReceipt = async () => {
        const receiptText = [
            "ICE VAULT — CHECK-OUT RECEIPT",
            `Status: Checked Out (${checkedOutTimestamp})`,
            `Customer: ${booking.farmerName} (${booking.phoneNumber})`,
            `Booking Code: ${booking.bookingCode}`,
            `Produce: ${booking.produce} (${booking.crates} crates)`,
            `Storage Dates: ${booking.storageDates}`,
            `Facility: ${booking.facilityName} · ${booking.chillerSlot}`,
            `Attendant: ${attendantName}`,
        ].join("\n");

        try {
            await Share.share({
                title: `IceVault Receipt · ${booking.bookingCode}`,
                message: receiptText,
            });
        } catch {
            // User dismissed share sheet
        }
    };

    const handleSaveAsPdf = () => {
        setPdfSavedFeedback(`Receipt ${booking.bookingCode}.pdf saved`);
    };

    const handleReturnToOperations = () => {
        router.replace("/(root)/(tabs)/storage");
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <AttendantHeader
                hubName={ATTENDANT_HUB_NAME}
                fullName={attendantName}
                onPressProfile={() => router.push("/(root)/(tabs)/more")}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <CheckoutReceiptCard
                    booking={booking}
                    attendantName={attendantName}
                    checkedOutTimestamp={checkedOutTimestamp}
                    pdfSavedFeedback={pdfSavedFeedback}
                    onShareReceipt={handleShareReceipt}
                    onSaveAsPdf={handleSaveAsPdf}
                />

                <Pressable
                    accessibilityRole="button"
                    onPress={handleReturnToOperations}
                    style={({ pressed }) => [
                        styles.returnButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.returnButtonText}>Return to operations</Text>
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
};

export default CheckoutReceiptScreen;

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
        gap: 18,
    },
    returnButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    returnButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.85,
    },
});