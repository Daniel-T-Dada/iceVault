


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface CheckoutActionsSectionProps {
    onConfirmRelease: () => void;
    onBackToOperations: () => void;
}

const CheckoutActionsSection = ({
    onConfirmRelease,
    onBackToOperations,
}: CheckoutActionsSectionProps) => {
    return (
        <View style={styles.container}>
            <Pressable
                accessibilityRole="button"
                onPress={onConfirmRelease}
                style={({ pressed }) => [
                    styles.primaryButton,
                    pressed && styles.pressed,
                ]}
            >
                <Ionicons name="arrow-forward" size={18} color={Colors.onPrimary} />
                <Text style={styles.primaryButtonText}>Confirm produce release</Text>
            </Pressable>

            <Pressable
                accessibilityRole="button"
                onPress={onBackToOperations}
                style={({ pressed }) => [
                    styles.secondaryButton,
                    pressed && styles.pressed,
                ]}
            >
                <Ionicons name="arrow-back" size={18} color={Colors.primary} />
                <Text style={styles.secondaryButtonText}>Back to operations</Text>
            </Pressable>
        </View>
    );
};

export default CheckoutActionsSection;

const styles = StyleSheet.create({
    container: {
        gap: 12,
        marginTop: 4,
    },
    primaryButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    primaryButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    secondaryButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    secondaryButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.85,
    },
});