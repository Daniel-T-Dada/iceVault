


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import BookingStatusBadge from "../BookingStatusBadge";
import { BookingStatus } from "../types";

interface BookingDetailsHeaderProps {
    bookingCode: string;
    status: BookingStatus;
    createdDate: string;
    expectedDate: string;
    expectedTime: string;
    onPressBack: () => void;
}

const BookingDetailsHeader = ({
    bookingCode,
    status,
    createdDate,
    expectedDate,
    expectedTime,
    onPressBack,
}: BookingDetailsHeaderProps) => {
    return (
        <View style={styles.container}>
            <Pressable
                accessibilityRole="button"
                hitSlop={8}
                onPress={onPressBack}
                style={({ pressed }) => [styles.backRow, pressed && styles.pressed]}
            >
                <Ionicons name="arrow-back" size={16} color={Colors.primary} />
                <Text style={styles.backText}>Back to bookings</Text>
            </Pressable>

            <View style={styles.titleRow}>
                <Text style={styles.bookingCode}>{bookingCode}</Text>
                <BookingStatusBadge status={status} />
            </View>

            <View style={styles.metaBlock}>
                <Text style={styles.createdText}>Created {createdDate}</Text>
                <Text style={styles.expectedText}>
                    Expected arrival {expectedDate}, {expectedTime}
                </Text>
            </View>
        </View>
    );
};

export default BookingDetailsHeader;

const styles = StyleSheet.create({
    container: {
        gap: 8,
    },
    backRow: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
        marginBottom: 4,
    },
    backText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.75,
    },
    titleRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    bookingCode: {
        fontSize: 26,
        lineHeight: 32,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    metaBlock: {
        gap: 4,
    },
    createdText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
    expectedText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "500",
        color: Colors.onSurfaceVariant,
    },
});