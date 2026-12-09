import BookingStatusBadge from "@/components/dashboards/attendant/bookings/BookingStatusBadge";
import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_BOOKINGS,
    ATTENDANT_HUB_NAME,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";
import { Alert, Pressable, ScrollView, Share, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CheckoutReceiptScreen = () => {
    const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();
    const { user } = useAuth();

    const booking = useMemo(() => {
        return (
            ATTENDANT_BOOKINGS.find((item) => item.id === bookingId) ??
            ATTENDANT_BOOKINGS.find((item) => item.status === "checked_out") ??
            ATTENDANT_BOOKINGS[0]
        );
    }, [bookingId]);

    const attendantName = user?.fullName || "Kabiru Adamu";

    const handleShareReceipt = async () => {
        try {
            await Share.share({
                title: `IceVault Checkout Receipt - ${booking.bookingCode}`,
                message: `IceVault Checkout Receipt\nBooking: ${booking.bookingCode}\nCustomer: ${booking.farmerName} (${booking.phoneNumber})\nProduce: ${booking.produce} (${booking.crates} crates)\nFacility: ${booking.facilityName} · ${booking.chillerSlot}\nStorage dates: ${booking.storageDates}\nChecked out by: ${attendantName}`,
            });
        } catch (error) {
            console.warn("Unable to share receipt:", error);
        }
    };

    const handleSavePdf = () => {
        Alert.alert(
            "Save Receipt as PDF",
            `Receipt for ${booking.bookingCode} is ready to save or print.`,
            [{ text: "OK" }]
        );
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <AttendantHeader
                hubName={ATTENDANT_HUB_NAME}
                fullName={attendantName}
                onPressProfile={() => router.push("/(root)/profile" as unknown as Href)}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.receiptCard}>
                    <View style={styles.successHeader}>
                        <View style={styles.successIconCircle}>
                            <Ionicons
                                name="checkmark-circle"
                                size={44}
                                color={Colors.primary}
                            />
                        </View>
                        <Text style={styles.successTitle}>
                            Produce checked out successfully
                        </Text>
                        <Text style={styles.timestampText}>
                            21 November, 2026 12:20 PM
                        </Text>
                    </View>

                    <View style={styles.customerBlock}>
                        <Text style={styles.customerName}>{booking.farmerName}</Text>
                        <Text style={styles.customerPhone}>{booking.phoneNumber}</Text>
                    </View>

                    <View style={styles.badgeWrap}>
                        <BookingStatusBadge status="checked_out" />
                    </View>

                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Attendant</Text>
                        <Text style={styles.detailValue}>{attendantName}</Text>
                    </View>

                    <Text style={styles.sectionLabel}>RESERVATION</Text>

                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Booking code</Text>
                        <Text style={styles.detailValue}>{booking.bookingCode}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Produce type</Text>
                        <Text style={styles.detailValue}>{booking.produce}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Actual received</Text>
                        <Text style={styles.detailValue}>{booking.crates} crates</Text>
                    </View>

                    <Text style={styles.sectionLabel}>STORAGE PLAN</Text>

                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Storage dates</Text>
                        <Text style={styles.detailValue}>{booking.storageDates}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Facility</Text>
                        <Text style={styles.detailValue}>{booking.facilityName}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Assigned zone</Text>
                        <Text style={styles.detailValue}>{booking.chillerSlot}</Text>
                    </View>

                    <View style={styles.cardActions}>
                        <Pressable
                            accessibilityRole="button"
                            onPress={handleShareReceipt}
                            style={({ pressed }) => [
                                styles.shareButton,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Ionicons
                                name="share-social-outline"
                                size={18}
                                color={Colors.onPrimary}
                            />
                            <Text style={styles.shareButtonText}>Share receipt</Text>
                        </Pressable>

                        <Pressable
                            accessibilityRole="button"
                            onPress={handleSavePdf}
                            style={({ pressed }) => [
                                styles.pdfButton,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Ionicons
                                name="print-outline"
                                size={18}
                                color={Colors.onSurface}
                            />
                            <Text style={styles.pdfButtonText}>Save as PDF</Text>
                        </Pressable>
                    </View>
                </View>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => router.replace("/(root)/(tabs)/storage")}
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
        gap: 16,
    },
    receiptCard: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 20,
        gap: 12,
    },
    successHeader: {
        alignItems: "center",
        gap: 8,
        paddingBottom: 4,
    },
    successIconCircle: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: Colors.primaryContainer,
        alignItems: "center",
        justifyContent: "center",
    },
    successTitle: {
        fontSize: 20,
        lineHeight: 28,
        fontWeight: "600",
        color: Colors.onSurface,
        textAlign: "center",
    },
    timestampText: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
        textAlign: "center",
    },
    customerBlock: {
        gap: 4,
    },
    customerName: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    customerPhone: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    badgeWrap: {
        alignSelf: "flex-start",
    },
    sectionLabel: {
        fontSize: 11,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.outline,
        marginTop: 4,
    },
    detailRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
    },
    detailLabel: {
        width: 120,
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    detailValue: {
        flex: 1,
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    cardActions: {
        gap: 10,
        marginTop: 6,
    },
    shareButton: {
        height: 48,
        borderRadius: 8,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    shareButtonText: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pdfButton: {
        height: 48,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.outline,
        backgroundColor: Colors.surface,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    pdfButtonText: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    returnButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    returnButtonText: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.78,
    },
});
