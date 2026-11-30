import { Colors } from "@/constants/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface CheckInConfirmedActionsProps {
    onPressBackToDashboard: () => void;
    onPressViewStorageRecord: () => void;
}

const CheckInConfirmedActions = ({
    onPressBackToDashboard,
    onPressViewStorageRecord,
}: CheckInConfirmedActionsProps) => {
    const insets = useSafeAreaInsets();
    const bottomPadding = Math.max(insets.bottom, 20);

    return (
        <View style={[styles.container, { paddingBottom: bottomPadding }]}>
            <Pressable
                accessibilityRole="button"
                onPress={onPressBackToDashboard}
                style={({ pressed }) => [
                    styles.primaryButton,
                    pressed && styles.pressed,
                ]}
            >
                <Text style={styles.primaryButtonText}>Back to dashboard</Text>
            </Pressable>

            <Pressable
                accessibilityRole="button"
                onPress={onPressViewStorageRecord}
                style={({ pressed }) => [
                    styles.secondaryButton,
                    pressed && styles.pressed,
                ]}
            >
                <Text style={styles.secondaryButtonText}>View storage record</Text>
            </Pressable>
        </View>
    );
};

export default CheckInConfirmedActions;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 18,
        paddingTop: 12,
        gap: 12,
    },
    primaryButton: {
        height: 50,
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
    secondaryButton: {
        height: 50,
        borderRadius: 999,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        alignItems: "center",
        justifyContent: "center",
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