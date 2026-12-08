


import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";
import BookingStatusBadge from "../bookings/BookingStatusBadge";
import type { BookingRecord } from "../bookings/types";

interface CheckoutReleaseSummaryCardProps {
    booking: BookingRecord;
    attendantName: string;
}

const CheckoutReleaseSummaryCard = ({
    booking,
    attendantName,
}: CheckoutReleaseSummaryCardProps) => {
    const produceRows = [
        { label: "Booking code", value: booking.bookingCode },
        { label: "Produce type", value: booking.produce },
        { label: "Actual received", value: `${booking.crates} crates` },
    ];

    const storageRows = [
        {
            label: "Outstanding fees",
            value: booking.outstandingFees ?? "None recorded",
        },
        { label: "Facility", value: booking.facilityName },
        { label: "Assigned zone", value: booking.chillerSlot },
    ];

    return (
        <View style={styles.card}>
            {/* Customer Header */}
            <View style={styles.customerBlock}>
                <Text style={styles.farmerName}>{booking.farmerName}</Text>
                <Text style={styles.phoneNumber}>{booking.phoneNumber}</Text>
                <View style={styles.badgeWrap}>
                    <BookingStatusBadge status={booking.status} />
                </View>
            </View>

            <Text style={styles.helperText}>
                Confirm produce and quantity before release.
            </Text>

            {/* Attendant */}
            <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Attendant</Text>
                <Text style={styles.detailValue}>{attendantName}</Text>
            </View>

            {/* Produce to Release */}
            <View style={styles.sectionBlock}>
                <Text style={styles.sectionEyebrow}>PRODUCE TO RELEASE</Text>
                {produceRows.map((row) => (
                    <View key={row.label} style={styles.detailRow}>
                        <Text style={styles.detailLabel}>{row.label}</Text>
                        <Text style={styles.detailValue}>{row.value}</Text>
                    </View>
                ))}
            </View>

            {/* Storage and Fees */}
            <View style={styles.sectionBlock}>
                <Text style={styles.sectionEyebrow}>STORAGE AND FEES</Text>
                {storageRows.map((row) => (
                    <View key={row.label} style={styles.detailRow}>
                        <Text style={styles.detailLabel}>{row.label}</Text>
                        <Text style={styles.detailValue}>{row.value}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
};

export default CheckoutReleaseSummaryCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 14,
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
    helperText: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
        marginTop: 2,
    },
    sectionBlock: {
        gap: 12,
        marginTop: 4,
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
});