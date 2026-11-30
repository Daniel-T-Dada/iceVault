


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface LookupFooterProps {
    primaryLabel?: string;
    primaryIcon?: React.ComponentProps<typeof Ionicons>["name"];
    backLabel?: string;
    onPrimaryPress?: () => void;
    onBackPress?: () => void;
    onSearch?: () => void;
    onBack?: () => void;
    disabled?: boolean;
}

const LookupFooter = ({
    primaryLabel = "Search booking",
    primaryIcon = "search-outline",
    backLabel = "Back to bookings",
    onPrimaryPress,
    onBackPress,
    onSearch,
    onBack,
    disabled = false,
}: LookupFooterProps) => {
    const insets = useSafeAreaInsets();
    const bottomPadding = Math.max(insets.bottom, 16);

    const handlePrimary = onPrimaryPress ?? onSearch;
    const handleBack = onBackPress ?? onBack;

    return (
        <View style={[styles.container, { paddingBottom: bottomPadding }]}>
            <Pressable
                accessibilityRole="button"
                disabled={disabled}
                onPress={handlePrimary}
                style={({ pressed }) => [
                    styles.primaryButton,
                    disabled && styles.primaryButtonDisabled,
                    pressed && !disabled && styles.pressed,
                ]}
            >
                <Ionicons name={primaryIcon} size={20} color={Colors.onPrimary} />
                <Text style={styles.primaryButtonText}>{primaryLabel}</Text>
            </Pressable>

            <Pressable
                accessibilityRole="button"
                hitSlop={8}
                onPress={handleBack}
                style={({ pressed }) => [
                    styles.backButton,
                    pressed && styles.pressed,
                ]}
            >
                <Ionicons name="arrow-back" size={18} color={Colors.primary} />
                <Text style={styles.backButtonText}>{backLabel}</Text>
            </Pressable>
        </View>
    );
};

export default LookupFooter;

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.surface,
        borderTopWidth: 1,
        borderTopColor: Colors.borderLight,
        paddingHorizontal: 18,
        paddingTop: 14,
        gap: 14,
    },
    primaryButton: {
        height: 48,
        borderRadius: 12,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    primaryButtonDisabled: {
        opacity: 0.6,
    },
    primaryButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    backButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 4,
        gap: 6,
    },
    backButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.85,
    },
});