


import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";
import type { BookingRecord } from "../types";

interface PendingBookingInfoCardProps {
    booking: BookingRecord;
}

const PendingBookingInfoCard = ({ booking }: PendingBookingInfoCardProps) => {
    const storageUnits = booking.storageUnits ?? booking.crates;
    const daysReserved = booking.daysReserved ?? 8;
    const rawRate = booking.dailyRate?.trim();
    const formattedDailyRate = rawRate
        ? rawRate.startsWith("₦")
            ? rawRate
            : `₦${rawRate}`
        : "₦1,800";

    return (
        <View style={styles.card}>
            <Text style={styles.sectionTitle}>Booking information</Text>

            {/* Row 1: Customer & Produce type */}
            <View style={styles.gridRow}>
                <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>Customer</Text>
                    <Text style={styles.fieldValue}>{booking.farmerName}</Text>
                    <Text style={styles.fieldSubtext}>{booking.phoneNumber}</Text>
                </View>

                <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>Produce type</Text>
                    <Text style={styles.fieldValue}>{booking.produce}</Text>
                    <Text style={styles.fieldSubtext}>Fresh produce</Text>
                </View>
            </View>

            {/* Row 2: Reserved quantity & Storage date range */}
            <View style={styles.gridRow}>
                <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>Reserved quantity</Text>
                    <Text style={styles.fieldValue}>{booking.crates} crates</Text>
                    <Text style={styles.fieldSubtext}>{storageUnits} storage units</Text>
                </View>

                <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>Storage date range</Text>
                    <Text style={styles.fieldValue}>{booking.storageDates}</Text>
                    <Text style={styles.fieldSubtext}>{daysReserved} days reserved</Text>
                </View>
            </View>

            {/* Row 3: Daily rate & Booking reference */}
            <View style={styles.gridRow}>
                <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>Daily rate</Text>
                    <Text style={styles.fieldValue}>{formattedDailyRate}</Text>
                    <Text style={styles.fieldSubtext}>Per crate / day</Text>
                </View>

                <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>Booking reference</Text>
                    <Text style={styles.fieldValue}>{booking.bookingCode}</Text>
                    <Text style={styles.fieldSubtext}>Use this code at check-in</Text>
                </View>
            </View>

            {/* Embedded Booking Notes */}
            {booking.notes ? (
                <View style={styles.notesSection}>
                    <Text style={styles.notesHeading}>Booking notes</Text>
                    <View style={styles.notesBox}>
                        <Text style={styles.notesText}>{booking.notes}</Text>
                    </View>
                </View>
            ) : null}
        </View>
    );
};

export default PendingBookingInfoCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 16,
    },
    sectionTitle: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    gridRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 14,
    },
    gridCol: {
        flex: 1,
        gap: 3,
    },
    fieldLabel: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
    fieldValue: {
        fontSize: 14,
        lineHeight: 19,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    fieldSubtext: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
    notesSection: {
        gap: 8,
        marginTop: 2,
    },
    notesHeading: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    notesBox: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 12,
        padding: 14,
    },
    notesText: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.onSurfaceVariant,
    },
});