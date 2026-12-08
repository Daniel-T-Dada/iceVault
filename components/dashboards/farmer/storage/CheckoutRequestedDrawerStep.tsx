


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface CheckoutRequestedDrawerStepProps {
    onDone: () => void;
}

const CheckoutRequestedDrawerStep = ({
    onDone,
}: CheckoutRequestedDrawerStepProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.heroSection}>
                <View style={styles.checkCircle}>
                    <Ionicons name="checkmark" size={30} color={Colors.onPrimary} />
                </View>

                <Text style={styles.eyebrow}>REQUEST RECEIVED</Text>
                <Text style={styles.title}>We notified the facility</Text>
                <Text style={styles.subtitle}>
                    An attendant will prepare your produce and confirm the final condition
                    and fee.
                </Text>
            </View>

            <Pressable
                accessibilityRole="button"
                onPress={onDone}
                style={({ pressed }) => [
                    styles.primaryButton,
                    pressed && styles.pressed,
                ]}
            >
                <Text style={styles.primaryButtonText}>Done</Text>
            </Pressable>
        </View>
    );
};

export default CheckoutRequestedDrawerStep;

const styles = StyleSheet.create({
    container: {
        gap: 20,
        paddingTop: 4,
    },
    heroSection: {
        alignItems: "center",
        gap: 8,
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
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
        textAlign: "center",
    },
    title: {
        fontSize: 21,
        lineHeight: 27,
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