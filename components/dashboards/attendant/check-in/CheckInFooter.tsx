



import { Colors } from "@/constants/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface CheckInFooterProps {
    primaryLabel?: string;
    onPrimaryPress: () => void;
    disabled?: boolean;
}

const CheckInFooter = ({
    primaryLabel = "Continue to condition",
    onPrimaryPress,
    disabled = false,
}: CheckInFooterProps) => {
    const insets = useSafeAreaInsets();
    const bottomPadding = Math.max(insets.bottom, 16);

    return (
        <View style={[styles.container, { paddingBottom: bottomPadding }]}>
            <Pressable
                accessibilityRole="button"
                disabled={disabled}
                onPress={onPrimaryPress}
                style={({ pressed }) => [
                    styles.primaryButton,
                    disabled && styles.disabled,
                    pressed && !disabled && styles.pressed,
                ]}
            >
                <Text style={styles.primaryButtonText}>{primaryLabel}</Text>
            </Pressable>
        </View>
    );
};

export default CheckInFooter;

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.surface,
        borderTopWidth: 1,
        borderTopColor: Colors.borderLight,
        paddingHorizontal: 18,
        paddingTop: 14,
    },
    primaryButton: {
        height: 48,
        borderRadius: 12,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    primaryButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    disabled: {
        opacity: 0.6,
    },
    pressed: {
        opacity: 0.85,
    },
});