

import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { StorageExtensionReceipt } from "./types";

interface StorageExtendedDrawerStepProps {
    receipt: StorageExtensionReceipt;
    onViewUpdatedStorage: () => void;
    onDone: () => void;
}

const StorageExtendedDrawerStep = ({
    receipt,
    onViewUpdatedStorage,
    onDone,
}: StorageExtendedDrawerStepProps) => {
    const daysLabel = receipt.extraDays === 1 ? "day" : "days";

    const summaryRows = [
        { label: "Booking code", value: receipt.bookingCode },
        { label: "Facility", value: receipt.facilityName },
        { label: "Quantity", value: `${receipt.crates} crates` },
        {
            label: "Additional fee",
            value: `₦${receipt.additionalFee.toLocaleString()}`,
        },
    ];

    return (
        <View style={styles.container}>
            {/* Hero Checkmark & Heading */}
            <View style={styles.heroSection}>
                <View style={styles.checkCircle}>
                    <Ionicons name="checkmark" size={30} color={Colors.onPrimary} />
                </View>

                <Text style={styles.eyebrow}>STORAGE EXTENDED</Text>
                <Text style={styles.title}>Your new checkout date is confirmed</Text>
                <Text style={styles.subtitle}>
                    We added {receipt.extraDays} {daysLabel} to your storage at{" "}
                    {receipt.facilityName}.
                </Text>
            </View>

            {/* Previous vs New Checkout Banner */}
            <View style={styles.datesBanner}>
                <View style={styles.dateCol}>
                    <Text style={styles.dateEyebrow}>PREVIOUS CHECKOUT</Text>
                    <Text style={styles.dateValue}>{receipt.previousCheckout}</Text>
                </View>

                <View style={[styles.dateCol, styles.dateColRight]}>
                    <Text style={styles.dateEyebrow}>NEW CHECKOUT</Text>
                    <Text style={styles.dateValue}>{receipt.newCheckout}</Text>
                </View>
            </View>

            {/* Extension Confirmed Pill */}
            <View style={styles.confirmedPill}>
                <Text style={styles.confirmedLabel}>Extension confirmed</Text>
                <Text style={styles.confirmedDays}>
                    +{receipt.extraDays} {daysLabel}
                </Text>
            </View>

            {/* Booking Summary Card */}
            <View style={styles.summaryCard}>
                {summaryRows.map((row) => (
                    <View key={row.label} style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>{row.label}</Text>
                        <Text style={styles.summaryValue}>{row.value}</Text>
                    </View>
                ))}
            </View>

            {/* SMS Confirmation Card */}
            <View style={styles.smsCard}>
                <Ionicons
                    name="checkmark"
                    size={16}
                    color={Colors.primary}
                    style={styles.smsIcon}
                />
                <View style={styles.smsTextBlock}>
                    <Text style={styles.smsTitle}>Confirmation sent by SMS</Text>
                    <Text style={styles.smsSubtitle}>
                        Your updated checkout details are on their way.
                    </Text>
                </View>
            </View>

            {/* Actions */}
            <View style={styles.actionsBlock}>
                <Pressable
                    accessibilityRole="button"
                    onPress={onViewUpdatedStorage}
                    style={({ pressed }) => [
                        styles.primaryButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.primaryButtonText}>View updated storage</Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    hitSlop={8}
                    onPress={onDone}
                    style={({ pressed }) => [styles.doneLink, pressed && styles.pressed]}
                >
                    <Text style={styles.doneLinkText}>Done</Text>
                </Pressable>
            </View>
        </View>
    );
};

export default StorageExtendedDrawerStep;

const styles = StyleSheet.create({
    container: {
        gap: 14,
    },
    heroSection: {
        alignItems: "center",
        gap: 6,
    },
    checkCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 4,
    },
    eyebrow: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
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
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
        textAlign: "center",
        paddingHorizontal: 10,
    },
    datesBanner: {
        backgroundColor: Colors.primary,
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    dateCol: {
        flex: 1,
        gap: 4,
    },
    dateColRight: {
        alignItems: "flex-end",
    },
    dateEyebrow: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "600",
        color: "rgba(255, 255, 255, 0.85)",
        letterSpacing: 0.6,
    },
    dateValue: {
        fontSize: 14,
        lineHeight: 19,
        fontWeight: "700",
        color: Colors.onPrimary,
    },
    confirmedPill: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    confirmedLabel: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "600",
        color: Colors.primary,
    },
    confirmedDays: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.primary,
    },
    summaryCard: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 14,
        padding: 16,
        gap: 12,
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
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "right",
    },
    smsCard: {
        backgroundColor: Colors.surface,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 14,
        paddingVertical: 13,
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 10,
    },
    smsIcon: {
        marginTop: 2,
    },
    smsTextBlock: {
        flex: 1,
        gap: 2,
    },
    smsTitle: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    smsSubtitle: {
        fontSize: 11,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    actionsBlock: {
        gap: 8,
        marginTop: 2,
    },
    primaryButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    primaryButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    doneLink: {
        alignSelf: "center",
        paddingVertical: 8,
        paddingHorizontal: 16,
    },
    doneLinkText: {
        fontSize: 14,
        lineHeight: 19,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.85,
    },
});