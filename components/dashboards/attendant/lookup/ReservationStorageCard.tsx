



import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";
import { BookingRecord } from "../bookings/types";

interface ReservationStorageCardProps {
    booking: BookingRecord;
}

const ReservationStorageCard = ({ booking }: ReservationStorageCardProps) => {
    const storageDates =
        booking.storageDates ?? `${booking.expectedDate} – 29 Nov 2026`;

    const rows = [
        { label: "Booking code", value: booking.bookingCode },
        { label: "Produce", value: booking.produce },
        { label: "Reserved quantity", value: `${booking.crates} crates` },
        { label: "Storage dates", value: storageDates },
    ];

    return (
        <View style={styles.card}>
            <Text style={styles.title}>Reservation &amp; storage</Text>

            <View style={styles.rowsContainer}>
                {rows.map((row) => (
                    <View key={row.label} style={styles.row}>
                        <Text style={styles.rowLabel}>{row.label}</Text>
                        <Text style={styles.rowValue}>{row.value}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
};

export default ReservationStorageCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 16,
    },
    title: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    rowsContainer: {
        gap: 14,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    rowLabel: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
    rowValue: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "right",
    },
});