import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export type EditableContactField = "phone" | "email" | null;

interface EditContactFieldModalProps {
    field: EditableContactField;
    initialValue: string;
    onClose: () => void;
    onSave: (field: Exclude<EditableContactField, null>, value: string) => void;
}

const EditContactFieldModal = ({
    field,
    initialValue,
    onClose,
    onSave,
}: EditContactFieldModalProps) => {
    const [value, setValue] = useState(initialValue);

    if (!field) return null;

    const isPhone = field === "phone";
    const trimmed = value.trim();

    const handleSave = () => {
        if (!trimmed) return;
        onSave(field, trimmed);
        onClose();
    };

    return (
        <Modal
            visible={Boolean(field)}
            transparent
            animationType="fade"
            statusBarTranslucent
            onRequestClose={onClose}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : undefined}
                style={styles.overlay}
            >
                <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />

                <View style={styles.dialog}>
                    <View style={styles.headerRow}>
                        <Text style={styles.title}>
                            {isPhone ? "Edit phone number" : "Edit email address"}
                        </Text>
                        <Pressable
                            accessibilityLabel="Close edit dialog"
                            accessibilityRole="button"
                            hitSlop={8}
                            onPress={onClose}
                        >
                            <Ionicons name="close" size={20} color={Colors.outline} />
                        </Pressable>
                    </View>

                    <Text style={styles.subtitle}>
                        {isPhone
                            ? "Update the contact number used for shift and release alerts."
                            : "Update the email address linked to your attendant account."}
                    </Text>

                    <TextInput
                        value={value}
                        onChangeText={setValue}
                        placeholder={
                            isPhone ? "e.g. 0806 441 2089" : "e.g. kabiru.adamu@icevault.ng"
                        }
                        placeholderTextColor={Colors.outline}
                        keyboardType={isPhone ? "phone-pad" : "email-address"}
                        autoCapitalize="none"
                        autoCorrect={false}
                        autoFocus
                        style={styles.input}
                    />

                    <View style={styles.actionsRow}>
                        <Pressable
                            accessibilityRole="button"
                            onPress={onClose}
                            style={({ pressed }) => [
                                styles.cancelButton,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </Pressable>

                        <Pressable
                            accessibilityRole="button"
                            disabled={!trimmed}
                            onPress={handleSave}
                            style={({ pressed }) => [
                                styles.saveButton,
                                !trimmed && styles.disabledButton,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Text style={styles.saveButtonText}>Save changes</Text>
                        </Pressable>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

export default EditContactFieldModal;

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
        borderRadius: 20,
        padding: 20,
        gap: 12,
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    title: {
        fontSize: 17,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 12,
        lineHeight: 17,
        color: Colors.outline,
    },
    input: {
        height: 46,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surfaceLow,
        paddingHorizontal: 14,
        fontSize: 14,
        color: Colors.onSurface,
    },
    actionsRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginTop: 4,
    },
    cancelButton: {
        flex: 1,
        height: 44,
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
    saveButton: {
        flex: 1,
        height: 44,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    saveButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    disabledButton: {
        opacity: 0.45,
    },
    pressed: {
        opacity: 0.85,
    },
});