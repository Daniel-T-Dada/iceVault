


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import BookingStatusBadge from "../bookings/BookingStatusBadge";
import type { BookingRecord } from "../bookings/types";

interface OperationsBookingCardProps {
    booking: BookingRecord;
    onPress: (booking: BookingRecord) => void;
}

const OperationsBookingCard = ({
    booking,
    onPress,
}: OperationsBookingCardProps) => {
    return (
        <Pressable
            accessibilityRole="button"
            onPress={() => onPress(booking)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
            {/* Top Row: Farmer Name & Chevron */}
            <View style={styles.topRow}>
                <Text style={styles.farmerName} numberOfLines={1}>
                    {booking.farmerName}
                </Text>
                <Ionicons name="chevron-forward" size={16} color={Colors.outline} />
            </View>

            {/* Code & Phone */}
            <Text style={styles.codeAndPhone} numberOfLines={1}>
                {booking.bookingCode} · {booking.phoneNumber}
            </Text>

            {/* Produce & Crates Row */}
            <View style={styles.produceRow}>
                <Text style={styles.produceText}>{booking.produce}</Text>
                <Text style={styles.cratesText}>{booking.crates} crates</Text>
            </View>

            {/* Expected Date & Time */}
            <Text style={styles.scheduleText}>
                {booking.expectedDate}, {booking.expectedTime}
            </Text>

            {/* Status Pill */}
            <View style={styles.badgeWrap}>
                <BookingStatusBadge status={booking.status} />
            </View>
        </Pressable>
    );
};

export default OperationsBookingCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 16,
        gap: 8,
    },
    topRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
    },
    farmerName: {
        flex: 1,
        fontSize: 15,
        lineHeight: 20,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    codeAndPhone: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    produceRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 2,
    },
    produceText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "500",
        color: Colors.onSurface,
    },
    cratesText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    scheduleText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    badgeWrap: {
        alignSelf: "flex-start",
        marginTop: 4,
    },
    pressed: {
        opacity: 0.85,
    },
});