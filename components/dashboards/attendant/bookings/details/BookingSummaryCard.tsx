



import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";
import { BookingRecord } from "../types";

interface BookingSummaryCardProps {
    booking: BookingRecord;
}

const BookingSummaryCard = ({ booking }: BookingSummaryCardProps) => {
    return (
        <View style={styles.card}>
            {/* Customer Info */}
            <View style={styles.customerSection}>
                <Text style={styles.farmerName}>{booking.farmerName}</Text>
                <Text style={styles.phoneNumber}>{booking.phoneNumber}</Text>
            </View>

            <View style={styles.divider} />

            {/* Produce & Reserved Quantity */}
            <View style={styles.twoColRow}>
                <View style={styles.col}>
                    <Text style={styles.fieldLabel}>Produce</Text>
                    <Text style={styles.fieldValue}>{booking.produce}</Text>
                    <Text style={styles.fieldSubtext}>{booking.produceCategory}</Text>
                </View>

                <View style={styles.col}>
                    <Text style={styles.fieldLabel}>Reserved quantity</Text>
                    <Text style={styles.fieldValue}>{booking.crates} crates</Text>
                    <Text style={styles.fieldSubtext}>
                        {booking.crates} storage units
                    </Text>
                </View>
            </View>

            <View style={styles.divider} />

            {/* Storage Dates & Rate */}
            <View style={styles.bottomRow}>
                <View style={styles.col}>
                    <Text style={styles.fieldLabel}>Storage dates</Text>
                    <Text style={styles.dateValue}>{booking.storageDates}</Text>
                    <Text style={styles.fieldSubtext}>{booking.durationLabel}</Text>
                </View>

                <View style={styles.rateBlock}>
                    <Text style={styles.rateValue}>{booking.dailyRate}</Text>
                    <Text style={styles.fieldSubtext}>Per crate / day</Text>
                </View>
            </View>
        </View>
    );
};

export default BookingSummaryCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 16,
    },
    customerSection: {
        gap: 4,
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
    divider: {
        height: 1,
        backgroundColor: Colors.surfaceLow,
    },
    twoColRow: {
        flexDirection: "row",
        gap: 16,
    },
    bottomRow: {
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 12,
    },
    col: {
        flex: 1,
        gap: 3,
    },
    fieldLabel: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    fieldValue: {
        fontSize: 15,
        lineHeight: 20,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    dateValue: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    fieldSubtext: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    rateBlock: {
        alignItems: "flex-start",
        gap: 3,
    },
    rateValue: {
        fontSize: 19,
        lineHeight: 24,
        fontWeight: "700",
        color: Colors.primary,
    },
});