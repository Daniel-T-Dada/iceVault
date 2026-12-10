


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import BookingStatusBadge from "../BookingStatusBadge";
import type { BookingStatus } from "../types";

interface PendingCheckoutHeaderCardProps {
    bookingCode: string;
    status?: BookingStatus;
    createdDate: string;
    expectedDate: string;
    expectedTime: string;
    onPressBack: () => void;
    onProceedToCheckout: () => void;
    onViewReceipt?: () => void;
}

const PendingCheckoutHeaderCard = ({
    bookingCode,
    status = "pending_checkout",
    createdDate,
    expectedDate,
    expectedTime,
    onPressBack,
    onProceedToCheckout,
    onViewReceipt,
}: PendingCheckoutHeaderCardProps) => {
    const isCompletedOrCheckedOut =
        status === "checked_out" || status === "completed";

    return (
        <View style={styles.wrapper}>
            <Pressable
                accessibilityRole="button"
                hitSlop={8}
                onPress={onPressBack}
                style={({ pressed }) => [styles.backRow, pressed && styles.pressed]}
            >
                <Ionicons name="arrow-back" size={16} color={Colors.primary} />
                <Text style={styles.backText}>Back to bookings</Text>
            </Pressable>

            <View style={styles.card}>
                <Text style={styles.bookingCode}>{bookingCode}</Text>

                <Text style={styles.metaText}>
                    Created {createdDate} · {expectedDate}, {expectedTime}
                </Text>

                <View style={styles.badgeWrap}>
                    <BookingStatusBadge status={status} />
                </View>

                {isCompletedOrCheckedOut ? (
                    <Pressable
                        accessibilityRole="button"
                        onPress={onViewReceipt}
                        style={({ pressed }) => [
                            styles.ctaButton,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Text style={styles.ctaButtonText}>View receipt</Text>
                    </Pressable>
                ) : (
                    <Pressable
                        accessibilityRole="button"
                        onPress={onProceedToCheckout}
                        style={({ pressed }) => [
                            styles.ctaButton,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Ionicons
                            name="arrow-forward"
                            size={18}
                            color={Colors.onPrimary}
                        />
                        <Text style={styles.ctaButtonText}>Proceed to checkout</Text>
                    </Pressable>
                )}
            </View>
        </View>
    );
};

export default PendingCheckoutHeaderCard;

const styles = StyleSheet.create({
    wrapper: {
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
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 12,
    },
    bookingCode: {
        fontSize: 24,
        lineHeight: 30,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    metaText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
        marginTop: -4,
    },
    badgeWrap: {
        alignSelf: "flex-start",
    },
    ctaButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        marginTop: 4,
    },
    ctaButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.85,
    },
});