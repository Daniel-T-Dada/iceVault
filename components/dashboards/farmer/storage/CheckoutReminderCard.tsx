import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { CheckoutReminderData } from "./types";

interface CheckoutReminderCardProps {
    reminder: CheckoutReminderData;
    onPressViewBooking: () => void;
}

const CheckoutReminderCard = ({
    reminder,
    onPressViewBooking,
}: CheckoutReminderCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.headerBlock}>
                <Text style={styles.eyebrow}>NEXT ACTION</Text>
                <Text style={styles.title}>Checkout reminder</Text>
            </View>

            {/* Date Banner */}
            <View style={styles.dateBanner}>
                <Text style={styles.dayNumber}>{reminder.dayNumber}</Text>
                <View style={styles.dateMetaCol}>
                    <Text style={styles.monthText}>{reminder.monthLabel}</Text>
                    <Text style={styles.weekdayText}>{reminder.weekdayLabel}</Text>
                </View>
            </View>

            <Text style={styles.messageText}>{reminder.message}</Text>

            <Pressable
                accessibilityRole="button"
                onPress={onPressViewBooking}
                style={({ pressed }) => [
                    styles.viewButton,
                    pressed && styles.pressed,
                ]}
            >
                <Text style={styles.viewButtonText}>View booking</Text>
            </Pressable>

            <View style={styles.divider} />

            <View style={styles.conditionRow}>
                <Ionicons name="snow-outline" size={18} color={Colors.primary} />
                <View style={styles.conditionTextCol}>
                    <Text style={styles.conditionTitle}>Produce condition</Text>
                    <Text style={styles.conditionSubtitle}>
                        {reminder.lastCheckedLabel}
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default CheckoutReminderCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 14,
    },
    headerBlock: {
        gap: 3,
    },
    eyebrow: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
    },
    title: {
        fontSize: 18,
        lineHeight: 24,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    dateBanner: {
        backgroundColor: Colors.primary,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
    },
    dayNumber: {
        fontSize: 28,
        lineHeight: 32,
        fontWeight: "700",
        color: Colors.onPrimary,
    },
    dateMetaCol: {
        gap: 2,
    },
    monthText: {
        fontSize: 11,
        lineHeight: 14,
        fontWeight: "700",
        color: Colors.onPrimary,
        letterSpacing: 0.5,
    },
    weekdayText: {
        fontSize: 11,
        lineHeight: 14,
        fontWeight: "500",
        color: "rgba(255, 255, 255, 0.85)",
        letterSpacing: 0.4,
    },
    messageText: {
        fontSize: 13,
        lineHeight: 19,
        fontWeight: "400",
        color: Colors.outline,
    },
    viewButton: {
        height: 46,
        borderRadius: 999,
        backgroundColor: "#dcfce7",
        alignItems: "center",
        justifyContent: "center",
    },
    viewButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.surfaceLow,
    },
    conditionRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    conditionTextCol: {
        flex: 1,
        gap: 2,
    },
    conditionTitle: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    conditionSubtitle: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
    pressed: {
        opacity: 0.85,
    },
});