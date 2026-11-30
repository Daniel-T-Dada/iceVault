


import { Colors } from "@/constants/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ConditionFooterProps {
    onPressBack: () => void;
    onPressContinue: () => void;
    continueLabel?: string;
    disabled?: boolean;
}

const ConditionFooter = ({
    onPressBack,
    onPressContinue,
    continueLabel = "Continue to review",
    disabled = false,
}: ConditionFooterProps) => {
    const insets = useSafeAreaInsets();
    const bottomPadding = Math.max(insets.bottom, 16);

    return (
        <View style={[styles.container, { paddingBottom: bottomPadding }]}>
            <Pressable
                accessibilityRole="button"
                onPress={onPressBack}
                style={({ pressed }) => [
                    styles.backButton,
                    pressed && styles.pressed,
                ]}
            >
                <Text style={styles.backButtonText}>Back</Text>
            </Pressable>

            <Pressable
                accessibilityRole="button"
                disabled={disabled}
                onPress={onPressContinue}
                style={({ pressed }) => [
                    styles.continueButton,
                    disabled && styles.disabled,
                    pressed && !disabled && styles.pressed,
                ]}
            >
                <Text style={styles.continueButtonText}>{continueLabel}</Text>
            </Pressable>
        </View>
    );
};

export default ConditionFooter;

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.surface,
        borderTopWidth: 1,
        borderTopColor: Colors.borderLight,
        paddingHorizontal: 18,
        paddingTop: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    backButton: {
        flex: 1,
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.outlineVariant,
        alignItems: "center",
        justifyContent: "center",
    },
    backButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.primary,
    },
    continueButton: {
        flex: 2,
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    continueButtonText: {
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