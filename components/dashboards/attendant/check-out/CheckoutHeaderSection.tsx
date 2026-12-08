


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import BookingStatusBadge from "../bookings/BookingStatusBadge";
import type { BookingStatus } from "../bookings/types";

interface CheckoutHeaderSectionProps {
    bookingCode: string;
    status: BookingStatus;
    onPressBack: () => void;
}

const CheckoutHeaderSection = ({
    bookingCode,
    status,
    onPressBack,
}: CheckoutHeaderSectionProps) => {
    return (
        <View style={styles.container}>
            <Pressable
                accessibilityRole="button"
                hitSlop={8}
                onPress={onPressBack}
                style={({ pressed }) => [styles.backRow, pressed && styles.pressed]}
            >
                <Ionicons name="arrow-back" size={16} color={Colors.primary} />
                <Text style={styles.backText}>Back</Text>
            </Pressable>

            <View style={styles.titleBlock}>
                <Text style={styles.eyebrow}>RECEIVING WORKFLOW · {bookingCode}</Text>
                <Text style={styles.title}>Checkout produce</Text>
                <Text style={styles.subtitle}>
                    Verify the produce and any other outstanding fees before confirming
                    its release.
                </Text>
            </View>

            <View style={styles.badgeRow}>
                <BookingStatusBadge status={status} />
            </View>

            <View style={styles.warningBanner}>
                <Ionicons name="warning" size={18} color="#4a2c18" />
                <View style={styles.warningTextCol}>
                    <Text style={styles.warningTitle}>Final release check</Text>
                    <Text style={styles.warningSubtitle}>
                        Confirm the customer, quantity and payment status before handing
                        over the produce
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default CheckoutHeaderSection;

const styles = StyleSheet.create({
    container: {
        gap: 14,
    },
    backRow: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
    },
    backText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.primary,
    },
    titleBlock: {
        gap: 6,
    },
    eyebrow: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
    },
    title: {
        fontSize: 24,
        lineHeight: 30,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 13,
        lineHeight: 19,
        fontWeight: "400",
        color: Colors.outline,
    },
    badgeRow: {
        alignSelf: "flex-start",
    },
    warningBanner: {
        backgroundColor: "#f3e7d8",
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 13,
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 10,
    },
    warningTextCol: {
        flex: 1,
        gap: 3,
    },
    warningTitle: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: "#4a2c18",
    },
    warningSubtitle: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: "#5c3a21",
    },
    pressed: {
        opacity: 0.75,
    },
});