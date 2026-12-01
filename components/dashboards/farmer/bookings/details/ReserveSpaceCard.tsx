


import { Colors } from "@/constants/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface ReserveSpaceCardProps {
    dateRangeDisplay: string;
    crates: number;
    availableCrates: number;
    pricePerCratePerDay: number;
    onContinueToBooking: () => void;
}

const ReserveSpaceCard = ({
    dateRangeDisplay,
    crates,
    availableCrates,
    pricePerCratePerDay,
    onContinueToBooking,
}: ReserveSpaceCardProps) => {
    const effectiveCrates = Math.max(crates, 1);
    const dailyTotal = effectiveCrates * pricePerCratePerDay;

    return (
        <View style={styles.card}>
            <View style={styles.headerBlock}>
                <Text style={styles.eyebrow}>YOUR SEARCH</Text>
                <Text style={styles.title}>Reserve cold space</Text>
            </View>

            <View style={styles.summaryBox}>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Dates</Text>
                    <Text style={styles.summaryValue}>{dateRangeDisplay}</Text>
                </View>

                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Quantity</Text>
                    <Text style={styles.summaryValue}>{effectiveCrates} crates</Text>
                </View>

                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Available</Text>
                    <Text style={styles.summaryValueHighlight}>
                        {availableCrates} crates
                    </Text>
                </View>
            </View>

            <View style={styles.priceBlock}>
                <Text style={styles.fromLabel}>From</Text>
                <Text style={styles.priceRow}>
                    <Text style={styles.priceAmount}>
                        ₦{dailyTotal.toLocaleString()}
                    </Text>{" "}
                    <Text style={styles.priceSuffix}>/ day</Text>
                </Text>
            </View>

            <Pressable
                accessibilityRole="button"
                onPress={onContinueToBooking}
                style={({ pressed }) => [
                    styles.ctaButton,
                    pressed && styles.pressed,
                ]}
            >
                <Text style={styles.ctaButtonText}>Continue to booking</Text>
            </Pressable>
        </View>
    );
};

export default ReserveSpaceCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 16,
    },
    headerBlock: {
        gap: 3,
    },
    eyebrow: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.7,
    },
    title: {
        fontSize: 18,
        lineHeight: 24,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    summaryBox: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 12,
        padding: 14,
        gap: 10,
    },
    summaryRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    summaryLabel: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    summaryValue: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    summaryValueHighlight: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.primary,
    },
    priceBlock: {
        gap: 2,
    },
    fromLabel: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
    priceRow: {
        lineHeight: 28,
    },
    priceAmount: {
        fontSize: 22,
        fontWeight: "700",
        color: Colors.primary,
    },
    priceSuffix: {
        fontSize: 12,
        fontWeight: "400",
        color: Colors.outline,
    },
    ctaButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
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