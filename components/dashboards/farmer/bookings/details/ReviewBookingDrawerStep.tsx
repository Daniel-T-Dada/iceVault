


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { ColdRoomFacility, FarmerBookingDraft } from "../types";

interface ReviewBookingDrawerStepProps {
    room: ColdRoomFacility;
    draft: FarmerBookingDraft;
    onEditDetails: () => void;
    onProceedToPayment: () => void;
}

const toIsoDisplayDate = (mmDdYyyy: string): string => {
    const parts = mmDdYyyy.trim().split("/");
    if (parts.length !== 3) return mmDdYyyy.trim();
    const [month, day, year] = parts;
    if (year.length !== 4) return mmDdYyyy.trim();
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};

const ReviewBookingDrawerStep = ({
    room,
    draft,
    onEditDetails,
    onProceedToPayment,
}: ReviewBookingDrawerStepProps) => {
    const summaryRows = [
        { label: "Produce", value: draft.produceType },
        { label: "Quantity", value: `${draft.crates} crates` },
        { label: "Check-in", value: toIsoDisplayDate(draft.checkInDate) },
        { label: "Check-out", value: toIsoDisplayDate(draft.checkOutDate) },
        {
            label: "Daily rate",
            value: `₦${room.pricePerCratePerDay.toLocaleString()}/crate`,
        },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.headerBlock}>
                <Text style={styles.eyebrow}>REVIEW BOOKING</Text>
                <Text style={styles.title}>Confirm your storage details</Text>
                <Text style={styles.subtitle}>
                    Check everything before proceeding to payment.
                </Text>
            </View>

            {/* Facility Summary Card */}
            <View style={styles.facilityCard}>
                <View style={styles.facilityIconBox}>
                    <Ionicons name="snow-outline" size={22} color={Colors.onPrimary} />
                </View>

                <View style={styles.facilityInfo}>
                    <Text style={styles.facilityName} numberOfLines={1}>
                        {room.name}
                    </Text>
                    <Text style={styles.facilityLocation} numberOfLines={1}>
                        {room.location}
                    </Text>
                </View>
            </View>

            {/* Reservation Details Breakdown */}
            <View style={styles.detailsCard}>
                {summaryRows.map((row) => (
                    <View key={row.label} style={styles.detailRow}>
                        <Text style={styles.detailLabel}>{row.label}</Text>
                        <Text style={styles.detailValue}>{row.value}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.divider} />

            {/* Total Storage Fee */}
            <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total storage fee</Text>
                <Text style={styles.totalAmount}>
                    ₦{draft.estimatedTotal.toLocaleString()}
                </Text>
            </View>

            <View style={styles.divider} />

            {/* Actions */}
            <View style={styles.actionsBlock}>
                <Pressable
                    accessibilityRole="button"
                    onPress={onEditDetails}
                    style={({ pressed }) => [
                        styles.editButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.editButtonText}>Edit details</Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={onProceedToPayment}
                    style={({ pressed }) => [
                        styles.primaryButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.primaryButtonText}>Proceed to payment</Text>
                </Pressable>
            </View>
        </View>
    );
};

export default ReviewBookingDrawerStep;

const styles = StyleSheet.create({
    container: {
        gap: 14,
    },
    headerBlock: {
        gap: 4,
    },
    eyebrow: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
    },
    title: {
        fontSize: 19,
        lineHeight: 25,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    facilityCard: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 14,
        padding: 12,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    facilityIconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    facilityInfo: {
        flex: 1,
        gap: 2,
    },
    facilityName: {
        fontSize: 14,
        lineHeight: 19,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    facilityLocation: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    detailsCard: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 14,
        padding: 14,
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
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "right",
    },
    divider: {
        height: 1,
        backgroundColor: Colors.borderLight,
    },
    totalRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 2,
    },
    totalLabel: {
        fontSize: 13,
        fontWeight: "500",
        color: Colors.onSurfaceVariant,
    },
    totalAmount: {
        fontSize: 20,
        fontWeight: "700",
        color: Colors.primary,
    },
    actionsBlock: {
        gap: 10,
        marginTop: 2,
    },
    editButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: "#dcfce7",
        alignItems: "center",
        justifyContent: "center",
    },
    editButtonText: {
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