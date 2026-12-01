


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";
import type { ReservationDrawerStep } from "../types";

interface DrawerStepIndicatorProps {
    currentStep: ReservationDrawerStep;
    onClose: () => void;
}

const STEPS: ReservationDrawerStep[] = [1, 2, 3];

const DrawerStepIndicator = ({
    currentStep,
    onClose,
}: DrawerStepIndicatorProps) => {
    return (
        <View style={styles.row}>
            <View style={styles.barsGroup}>
                {STEPS.map((step) => {
                    const isCompletedOrActive = step <= currentStep;
                    return (
                        <View
                            key={step}
                            style={[
                                styles.bar,
                                isCompletedOrActive ? styles.barActive : styles.barInactive,
                            ]}
                        />
                    );
                })}
            </View>

            <Pressable
                accessibilityLabel="Close booking drawer"
                accessibilityRole="button"
                hitSlop={8}
                onPress={onClose}
                style={({ pressed }) => [styles.closeBtn, pressed && styles.pressed]}
            >
                <Ionicons name="close" size={18} color={Colors.onSurfaceVariant} />
            </Pressable>
        </View>
    );
};

export default DrawerStepIndicator;

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
    },
    barsGroup: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    bar: {
        flex: 1,
        height: 3.5,
        borderRadius: 999,
    },
    barActive: {
        backgroundColor: Colors.primary,
    },
    barInactive: {
        backgroundColor: Colors.borderLight,
    },
    closeBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.surfaceLow,
        alignItems: "center",
        justifyContent: "center",
    },
    pressed: {
        opacity: 0.75,
    },
});