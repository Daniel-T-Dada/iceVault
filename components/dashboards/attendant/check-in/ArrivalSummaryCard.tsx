


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { BookingRecord } from "../bookings/types";

interface ArrivalSummaryCardProps {
    booking: BookingRecord;
}

const ArrivalSummaryCard = ({ booking }: ArrivalSummaryCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.topRow}>
                <View style={styles.eyebrowRow}>
                    <Ionicons name="archive-outline" size={14} color={Colors.primary} />
                    <Text style={styles.eyebrow}>ARRIVAL SUMMARY</Text>
                </View>
                <Text style={styles.slotText}>{booking.chillerSlot}</Text>
            </View>

            <View style={styles.bottomRow}>
                <View style={styles.leftCol}>
                    <Text style={styles.label}>Facility</Text>
                    <Text style={styles.value}>{booking.facilityName}</Text>
                </View>

                <View style={styles.rightCol}>
                    <Text style={styles.label}>Reserved</Text>
                    <Text style={styles.value}>{booking.crates} crates</Text>
                </View>
            </View>
        </View>
    );
};

export default ArrivalSummaryCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 16,
        paddingVertical: 14,
        gap: 12,
    },
    topRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    eyebrowRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    eyebrow: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.6,
    },
    slotText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "500",
        color: Colors.outline,
    },
    bottomRow: {
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 12,
    },
    leftCol: {
        gap: 2,
    },
    rightCol: {
        alignItems: "flex-end",
        gap: 2,
    },
    label: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    value: {
        fontSize: 15,
        lineHeight: 20,
        fontWeight: "700",
        color: Colors.onSurface,
    },
});