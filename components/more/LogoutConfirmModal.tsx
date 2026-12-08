


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

interface LogoutConfirmModalProps {
    visible: boolean;
    role?: "attendant" | "farmer";
    onCancel: () => void;
    onConfirmLogout: () => void;
}

const LogoutConfirmModal = ({
    visible,
    role = "attendant",
    onCancel,
    onConfirmLogout,
}: LogoutConfirmModalProps) => {
    const isAttendant = role === "attendant";

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
            onRequestClose={onCancel}
        >
            <View style={styles.overlay}>
                <Pressable style={StyleSheet.absoluteFill} onPress={onCancel} />

                <View style={styles.dialog}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="log-out-outline" size={24} color="#8b2c1d" />
                    </View>

                    <Text style={styles.title}>Log out of Ice Vault?</Text>
                    <Text style={styles.subtitle}>
                        {isAttendant
                            ? "This will end your attendant session on this device. You will need to sign in again to manage facility operations."
                            : "This will end your session on this device. You can sign back in anytime to view your stored produce."}
                    </Text>

                    <View style={styles.actionsRow}>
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

                        <Pressable
                            accessibilityRole="button"
                            onPress={onConfirmLogout}
                            style={({ pressed }) => [
                                styles.confirmButton,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Text style={styles.confirmButtonText}>Log out</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default LogoutConfirmModal;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(15, 23, 42, 0.48)",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    dialog: {
        width: "100%",
        backgroundColor: Colors.surface,
        borderRadius: 22,
        padding: 22,
        alignItems: "center",
        gap: 10,
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: "#f5e6dc",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 4,
    },
    title: {
        fontSize: 18,
        lineHeight: 24,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 13,
        lineHeight: 19,
        fontWeight: "400",
        color: Colors.outline,
        textAlign: "center",
    },
    actionsRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginTop: 10,
        width: "100%",
    },
    cancelButton: {
        flex: 1,
        height: 46,
        borderRadius: 999,
        backgroundColor: Colors.surfaceLow,
        alignItems: "center",
        justifyContent: "center",
    },
    cancelButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    confirmButton: {
        flex: 1,
        height: 46,
        borderRadius: 999,
        backgroundColor: "#8b2c1d",
        alignItems: "center",
        justifyContent: "center",
    },
    confirmButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.85,
    },
});