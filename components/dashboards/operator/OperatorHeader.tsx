


import { OPERATOR_WORKSPACE_SUBTITLE } from "@/constants/operator";
import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface OperatorHeaderProps {
    onPressNotifications: () => void;
    onPressProfile: () => void;
}

const OperatorHeader = ({
    onPressNotifications,
    onPressProfile,
}: OperatorHeaderProps) => {
    return (
        <View style={styles.container}>
            {/* Left Brand & Workspace Subtitle */}
            <View style={styles.brandRow}>
                <Image
                    source={require("@/assets/images/iceVault-logo.png")}
                    style={styles.logo}
                    contentFit="contain"
                />
                <View style={styles.brandTextCol}>
                    <Text style={styles.brandTitle}>
                        <Text style={styles.brandDark}>ICE </Text>
                        <Text style={styles.brandGreen}>VAULT</Text>
                    </Text>
                    <Text style={styles.workspaceSubtitle}>
                        {OPERATOR_WORKSPACE_SUBTITLE}
                    </Text>
                </View>
            </View>

            {/* Right Action Icons */}
            <View style={styles.actionsRow}>
                <Pressable
                    accessibilityLabel="Notifications"
                    accessibilityRole="button"
                    hitSlop={8}
                    onPress={onPressNotifications}
                    style={({ pressed }) => [
                        styles.iconButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Ionicons
                        name="notifications"
                        size={20}
                        color={Colors.onSurfaceVariant}
                    />
                </Pressable>

                <Pressable
                    accessibilityLabel="Operator profile"
                    accessibilityRole="button"
                    hitSlop={8}
                    onPress={onPressProfile}
                    style={({ pressed }) => [
                        styles.iconButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Ionicons name="person" size={20} color={Colors.primary} />
                </Pressable>
            </View>
        </View>
    );
};

export default OperatorHeader;

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.borderLight,
        paddingHorizontal: 18,
        paddingVertical: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    brandRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    logo: {
        width: 32,
        height: 32,
    },
    brandTextCol: {
        gap: 1,
    },
    brandTitle: {
        fontSize: 15,
        lineHeight: 19,
        fontWeight: "800",
        letterSpacing: 0.4,
    },
    brandDark: {
        color: Colors.onSurface,
    },
    brandGreen: {
        color: Colors.primary,
    },
    workspaceSubtitle: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
    actionsRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: "center",
        justifyContent: "center",
    },
    pressed: {
        opacity: 0.75,
    },
});