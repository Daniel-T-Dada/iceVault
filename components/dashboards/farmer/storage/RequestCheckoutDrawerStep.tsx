


import { Colors } from "@/constants/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { FarmerStorageRecord } from "./types";

interface RequestCheckoutDrawerStepProps {
    record: FarmerStorageRecord;
    onBack: () => void;
    onSubmitRequest: () => void;
}

const RequestCheckoutDrawerStep = ({
    record,
    onBack,
    onSubmitRequest,
}: RequestCheckoutDrawerStepProps) => {
    const summaryRows = [
        { label: "Booking", value: record.bookingCode },
        { label: "Produce", value: record.produceType },
        { label: "Quantity", value: `${record.crates} crates` },
        { label: "Estimated fee", value: `₦${record.totalFee.toLocaleString()}` },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.headerBlock}>
                <Text style={styles.title}>Review your estimated fee</Text>
                <Text style={styles.subtitle}>
                    The attendant will record the final produce condition before release.
                </Text>
            </View>

            {/* Summary Details Card */}
            <View style={styles.detailsCard}>
                {summaryRows.map((row) => (
                    <View key={row.label} style={styles.detailRow}>
                        <Text style={styles.detailLabel}>{row.label}</Text>
                        <Text style={styles.detailValue}>{row.value}</Text>
                    </View>
                ))}
            </View>

            {/* Stacked Actions */}
            <View style={styles.actionsBlock}>
                <Pressable
                    accessibilityRole="button"
                    onPress={onBack}
                    style={({ pressed }) => [
                        styles.backButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.backButtonText}>Back</Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={onSubmitRequest}
                    style={({ pressed }) => [
                        styles.primaryButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.primaryButtonText}>Request check-out</Text>
                </Pressable>
            </View>
        </View>
    );
};

export default RequestCheckoutDrawerStep;

const styles = StyleSheet.create({
    container: {
        gap: 16,
    },
    headerBlock: {
        gap: 6,
    },
    title: {
        fontSize: 21,
        lineHeight: 27,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
    detailsCard: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 14,
        padding: 16,
        gap: 12,
    },
    detailRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    detailLabel: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    detailValue: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "right",
    },
    actionsBlock: {
        gap: 10,
        marginTop: 2,
    },
    backButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: "#d1fae5",
        alignItems: "center",
        justifyContent: "center",
    },
    backButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onSurface,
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
    pressed: {
        opacity: 0.85,
    },
});