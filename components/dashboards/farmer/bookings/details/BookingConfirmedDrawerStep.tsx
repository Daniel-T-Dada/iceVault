


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { ConfirmedFarmerBooking } from "../types";

interface BookingConfirmedDrawerStepProps {
    booking: ConfirmedFarmerBooking;
    onViewInStorage: () => void;
}

const BookingConfirmedDrawerStep = ({
    booking,
    onViewInStorage,
}: BookingConfirmedDrawerStepProps) => {
    const detailCards = [
        { label: "Facility", value: booking.facilityName },
        { label: "Quantity", value: `${booking.crates} crates` },
        { label: "Amount", value: `₦${booking.totalAmount.toLocaleString()}` },
    ];

    return (
        <View style={styles.container}>
            {/* Checkmark Hero Badge */}
            <View style={styles.heroSection}>
                <View style={styles.checkCircle}>
                    <Ionicons name="checkmark" size={30} color={Colors.onPrimary} />
                </View>

                <Text style={styles.eyebrow}>BOOKING CONFIRMED</Text>
                <Text style={styles.title}>Your cold space is ready</Text>
                <Text style={styles.subtitle}>
                    Show this code when you arrive. We have also sent it to your phone by
                    SMS.
                </Text>
            </View>

            {/* Dashed Booking Code Card */}
            <View style={styles.codeCard}>
                <Text style={styles.codeLabel}>BOOKING CODE</Text>
                <Text selectable style={styles.codeValue}>
                    {booking.bookingCode}
                </Text>
            </View>

            {/* Summary Pills */}
            <View style={styles.summaryList}>
                {detailCards.map((item) => (
                    <View key={item.label} style={styles.summaryPill}>
                        <Text style={styles.summaryLabel}>{item.label}</Text>
                        <Text style={styles.summaryValue}>{item.value}</Text>
                    </View>
                ))}
            </View>

            {/* Primary Action */}
            <Pressable
                accessibilityRole="button"
                onPress={onViewInStorage}
                style={({ pressed }) => [
                    styles.primaryButton,
                    pressed && styles.pressed,
                ]}
            >
                <Text style={styles.primaryButtonText}>
                    View booking in My Storage
                </Text>
            </Pressable>
        </View>
    );
};

export default BookingConfirmedDrawerStep;

const styles = StyleSheet.create({
    container: {
        gap: 16,
    },
    heroSection: {
        alignItems: "center",
        gap: 6,
        paddingTop: 4,
    },
    checkCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 6,
    },
    eyebrow: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.9,
        textAlign: "center",
    },
    title: {
        fontSize: 20,
        lineHeight: 26,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
        textAlign: "center",
        paddingHorizontal: 14,
    },
    codeCard: {
        backgroundColor: "#f0fdf4",
        borderRadius: 14,
        borderWidth: 1.5,
        borderStyle: "dashed",
        borderColor: "#86efac",
        paddingVertical: 16,
        paddingHorizontal: 16,
        alignItems: "center",
        gap: 4,
    },
    codeLabel: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "600",
        color: Colors.outline,
        letterSpacing: 0.8,
    },
    codeValue: {
        fontSize: 22,
        lineHeight: 28,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.6,
    },
    summaryList: {
        gap: 8,
    },
    summaryPill: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 12,
        paddingVertical: 10,
        paddingHorizontal: 14,
        alignItems: "center",
        gap: 2,
    },
    summaryLabel: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
    summaryValue: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    primaryButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 2,
    },
    primaryButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.85,
    },
});