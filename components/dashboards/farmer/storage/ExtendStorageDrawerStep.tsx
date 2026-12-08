


import { FARMER_COLD_ROOMS } from "@/constants/farmer";
import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { FarmerStorageRecord } from "./types";

interface ExtendStorageDrawerStepProps {
    record: FarmerStorageRecord;
    onConfirmExtension: (extraDays: number, additionalFee: number) => void;
    onCancel: () => void;
}

const ExtendStorageDrawerStep = ({
    record,
    onConfirmExtension,
    onCancel,
}: ExtendStorageDrawerStepProps) => {
    const maxExtensionDays = Math.max(record.availableExtensionDays ?? 5, 1);
    const [extraDays, setExtraDays] = useState<number>(
        Math.min(2, maxExtensionDays),
    );

    const dailyRatePerCrate = useMemo(() => {
        if (record.dailyRate && record.dailyRate > 0) {
            return record.dailyRate;
        }
        const matchingRoom = FARMER_COLD_ROOMS.find(
            (room) => room.id === record.coldRoomId,
        );
        return matchingRoom?.pricePerCratePerDay ?? 320;
    }, [record.coldRoomId, record.dailyRate]);

    const additionalFees = record.crates * extraDays * dailyRatePerCrate;

    const handleDecrement = () => {
        setExtraDays((prev) => Math.max(1, prev - 1));
    };

    const handleIncrement = () => {
        setExtraDays((prev) => Math.min(maxExtensionDays, prev + 1));
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerBlock}>
                <Text style={styles.eyebrow}>EXTEND STORAGE</Text>
                <Text style={styles.title}>Keep your produce longer</Text>
                <Text style={styles.subtitle}>
                    Additional capacity is available after your current checkout date.
                </Text>
            </View>

            {/* Extra days stepper */}
            <View style={styles.fieldGroup}>
                <Text style={styles.label}>Extra days</Text>
                <View style={styles.stepperBox}>
                    <Pressable
                        accessibilityLabel="Decrease extra days"
                        accessibilityRole="button"
                        disabled={extraDays <= 1}
                        hitSlop={10}
                        onPress={handleDecrement}
                        style={({ pressed }) => [
                            styles.stepperBtn,
                            extraDays <= 1 && styles.stepperDisabled,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Ionicons name="remove" size={18} color={Colors.primary} />
                    </Pressable>

                    <Text style={styles.stepperValue}>{extraDays}</Text>

                    <Pressable
                        accessibilityLabel="Increase extra days"
                        accessibilityRole="button"
                        disabled={extraDays >= maxExtensionDays}
                        hitSlop={10}
                        onPress={handleIncrement}
                        style={({ pressed }) => [
                            styles.stepperBtn,
                            extraDays >= maxExtensionDays && styles.stepperDisabled,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Ionicons name="add" size={18} color={Colors.primary} />
                    </Pressable>
                </View>
            </View>

            {/* Capacity availability notice */}
            <View style={styles.availabilityBanner}>
                <Ionicons name="checkmark" size={16} color={Colors.primary} />
                <Text style={styles.availabilityText}>
                    <Text style={styles.availabilityBold}>Space available</Text>
                    {"\n"}for {record.crates} crates
                </Text>
            </View>

            {/* Additional fees summary */}
            <View style={styles.feeCard}>
                <Text style={styles.feeLabel}>Additional fees</Text>
                <Text style={styles.feeAmount}>
                    ₦{additionalFees.toLocaleString()}
                </Text>
            </View>

            {/* Actions */}
            <View style={styles.actionsBlock}>
                <Pressable
                    accessibilityRole="button"
                    onPress={() => onConfirmExtension(extraDays, additionalFees)}
                    style={({ pressed }) => [
                        styles.confirmButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.confirmButtonText}>Confirm extension</Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={onCancel}
                    style={({ pressed }) => [
                        styles.cancelButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                </Pressable>
            </View>
        </View>
    );
};

export default ExtendStorageDrawerStep;

const styles = StyleSheet.create({
    container: {
        gap: 16,
    },
    headerBlock: {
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
        fontSize: 22,
        lineHeight: 28,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
    fieldGroup: {
        gap: 8,
    },
    label: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    stepperBox: {
        height: 48,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        paddingHorizontal: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    stepperBtn: {
        width: 32,
        height: 32,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },
    stepperDisabled: {
        opacity: 0.35,
    },
    stepperValue: {
        fontSize: 15,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    availabilityBanner: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    availabilityText: {
        flex: 1,
        fontSize: 12,
        lineHeight: 17,
        color: Colors.primary,
    },
    availabilityBold: {
        fontWeight: "700",
        color: Colors.primary,
    },
    feeCard: {
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        paddingHorizontal: 16,
        paddingVertical: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    feeLabel: {
        fontSize: 13,
        fontWeight: "500",
        color: Colors.outline,
    },
    feeAmount: {
        fontSize: 20,
        fontWeight: "700",
        color: Colors.primary,
    },
    actionsBlock: {
        gap: 10,
        marginTop: 2,
    },
    confirmButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    confirmButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    cancelButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: "#d1fae5",
        alignItems: "center",
        justifyContent: "center",
    },
    cancelButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    pressed: {
        opacity: 0.85,
    },
});