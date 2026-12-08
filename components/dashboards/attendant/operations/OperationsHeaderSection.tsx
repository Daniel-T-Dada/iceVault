


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface OperationsHeaderSectionProps {
    onPressFindBooking: () => void;
}

const OperationsHeaderSection = ({
    onPressFindBooking,
}: OperationsHeaderSectionProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.textBlock}>
                <Text style={styles.title}>Today&apos;s Operations</Text>
                <Text style={styles.subtitle}>
                    Verify arrivals, monitor stored produce and release bookings when
                    customers collect.
                </Text>
            </View>

            <Pressable
                accessibilityRole="button"
                onPress={onPressFindBooking}
                style={({ pressed }) => [styles.ctaButton, pressed && styles.pressed]}
            >
                <Ionicons name="search-outline" size={18} color={Colors.onPrimary} />
                <Text style={styles.ctaButtonText}>Find a booking</Text>
            </Pressable>
        </View>
    );
};

export default OperationsHeaderSection;

const styles = StyleSheet.create({
    container: {
        gap: 16,
    },
    textBlock: {
        gap: 6,
    },
    title: {
        fontSize: 24,
        lineHeight: 30,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 13,
        lineHeight: 19,
        fontWeight: "400",
        color: Colors.outline,
    },
    ctaButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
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