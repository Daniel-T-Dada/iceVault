


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import BookingStatusBadge from "../bookings/BookingStatusBadge";
import type { BookingRecord } from "../bookings/types";

interface CheckoutReceiptCardProps {
    booking: BookingRecord;
    attendantName: string;
    checkedOutTimestamp: string;
    pdfSavedFeedback?: string | null;
    onShareReceipt: () => void;
    onSaveAsPdf: () => void;
}

const CheckoutReceiptCard = ({
    booking,
    attendantName,
    checkedOutTimestamp,
    pdfSavedFeedback,
    onShareReceipt,
    onSaveAsPdf,
}: CheckoutReceiptCardProps) => {
    const reservationRows = [
        { label: "Booking code", value: booking.bookingCode },
        { label: "Produce type", value: booking.produce },
        { label: "Actual received", value: `${booking.crates} crates` },
    ];

    const storagePlanRows = [
        { label: "Storage dates", value: booking.storageDates },
        { label: "Facility", value: booking.facilityName },
        { label: "Assigned zone", value: booking.chillerSlot },
    ];

    return (
        <View style={styles.card}>
            {/* Hero Confirmation Header */}
            <View style={styles.heroBlock}>
                <View style={styles.checkCircle}>
                    <Ionicons name="checkmark" size={26} color={Colors.onPrimary} />
                </View>

                <Text style={styles.title}>Produce checked out{"\n"}successfully</Text>
                <Text style={styles.timestamp}>{checkedOutTimestamp}</Text>
            </View>

            {/* Customer & Status */}
            <View style={styles.customerBlock}>
                <Text style={styles.farmerName}>{booking.farmerName}</Text>
                <Text style={styles.phoneNumber}>{booking.phoneNumber}</Text>
                <View style={styles.badgeWrap}>
                    <BookingStatusBadge status="checked_out" />
                </View>
            </View>

            {/* Attendant */}
            <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Attendant</Text>
                <Text style={styles.detailValue}>{attendantName}</Text>
            </View>

            {/* Reservation Section */}
            <View style={styles.sectionBlock}>
                <Text style={styles.sectionEyebrow}>RESERVATION</Text>
                {reservationRows.map((row) => (
                    <View key={row.label} style={styles.detailRow}>
                        <Text style={styles.detailLabel}>{row.label}</Text>
                        <Text style={styles.detailValue}>{row.value}</Text>
                    </View>
                ))}
            </View>

            {/* Storage Plan Section */}
            <View style={styles.sectionBlock}>
                <Text style={styles.sectionEyebrow}>STORAGE PLAN</Text>
                {storagePlanRows.map((row) => (
                    <View key={row.label} style={styles.detailRow}>
                        <Text style={styles.detailLabel}>{row.label}</Text>
                        <Text style={styles.detailValue}>{row.value}</Text>
                    </View>
                ))}
            </View>

            {/* Receipt Actions */}
            <View style={styles.actionsBlock}>
                <Pressable
                    accessibilityRole="button"
                    onPress={onShareReceipt}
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
                    onPress={onSaveAsPdf}
                    style={({ pressed }) => [
                        styles.pdfButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Ionicons name="print-outline" size={18} color={Colors.onSurface} />
                    <Text style={styles.pdfButtonText}>Save as PDF</Text>
                </Pressable>

                {pdfSavedFeedback ? (
                    <View style={styles.feedbackBanner}>
                        <Ionicons
                            name="checkmark-circle"
                            size={15}
                            color={Colors.primary}
                        />
                        <Text style={styles.feedbackText}>{pdfSavedFeedback}</Text>
                    </View>
                ) : null}
            </View>
        </View>
    );
};

export default CheckoutReceiptCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 20,
        gap: 16,
    },
    heroBlock: {
        alignItems: "center",
        gap: 8,
        paddingTop: 4,
        paddingBottom: 4,
    },
    checkCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 4,
    },
    title: {
        fontSize: 20,
        lineHeight: 26,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "center",
    },
    timestamp: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
        textAlign: "center",
    },
    customerBlock: {
        gap: 6,
    },
    farmerName: {
        fontSize: 17,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    phoneNumber: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
    badgeWrap: {
        alignSelf: "flex-start",
        marginTop: 2,
    },
    sectionBlock: {
        gap: 12,
        marginTop: 2,
    },
    sectionEyebrow: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "700",
        color: Colors.outline,
        letterSpacing: 0.7,
    },
    detailRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    detailLabel: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    detailValue: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "right",
    },
    actionsBlock: {
        gap: 10,
        marginTop: 4,
    },
    shareButton: {
        height: 46,
        borderRadius: 12,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    shareButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pdfButton: {
        height: 46,
        borderRadius: 12,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    pdfButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    feedbackBanner: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        backgroundColor: "#f0fdf4",
        borderRadius: 10,
        paddingVertical: 8,
        paddingHorizontal: 12,
    },
    feedbackText: {
        fontSize: 12,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.85,
    },
});