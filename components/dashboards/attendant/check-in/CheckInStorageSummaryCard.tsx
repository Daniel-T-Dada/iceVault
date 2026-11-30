



import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

interface CheckInStorageSummaryCardProps {
    bookingCode: string;
    produceType: string;
    actualReceived: number;
    unit: string;
    storageDates: string;
    facilityName: string;
    assignedZone: string;
}

const CheckInStorageSummaryCard = ({
    bookingCode,
    produceType,
    actualReceived,
    unit,
    storageDates,
    facilityName,
    assignedZone,
}: CheckInStorageSummaryCardProps) => {
    const rows = [
        { label: "Booking code", value: bookingCode },
        { label: "Produce type", value: produceType },
        {
            label: "Actual received",
            value: `${actualReceived} ${unit.toLowerCase()}`,
        },
        { label: "Storage dates", value: storageDates },
        { label: "Facility", value: facilityName },
        { label: "Assigned zone", value: assignedZone },
    ];

    return (
        <View style={styles.card}>
            <Text style={styles.title}>Reservation &amp; storage</Text>

            <View style={styles.rowsList}>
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

export default CheckInStorageSummaryCard;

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
    rowsList: {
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