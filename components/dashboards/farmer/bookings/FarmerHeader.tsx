



import IceVaultLogo from "@/components/UI/IceVaultLogo";
import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface FarmerHeaderProps {
    fullName: string;
    onPressNotifications?: () => void;
    onPressProfile?: () => void;
}

const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/);
    if (!parts[0]) return "JD";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const FarmerHeader = ({
    fullName,
    onPressNotifications,
    onPressProfile,
}: FarmerHeaderProps) => {
    const initials = getInitials(fullName);

    return (
        <View style={styles.container}>
            <IceVaultLogo variant="header" />

            <View style={styles.rightActions}>
                <Pressable
                    accessibilityLabel="Notifications"
                    accessibilityRole="button"
                    onPress={onPressNotifications}
                    style={({ pressed }) => [
                        styles.bellCircle,
                        pressed && styles.pressed,
                    ]}
                >
                    <Ionicons
                        name="notifications-outline"
                        size={18}
                        color={Colors.onSurface}
                    />
                </Pressable>

                <Pressable
                    accessibilityLabel="Profile"
                    accessibilityRole="button"
                    onPress={onPressProfile}
                    style={({ pressed }) => [
                        styles.avatarCircle,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.avatarText}>{initials}</Text>
                </Pressable>
            </View>
        </View>
    );
};

export default FarmerHeader;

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
    rightActions: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    bellCircle: {
        width: 38,
        height: 38,
        borderRadius: 19,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        alignItems: "center",
        justifyContent: "center",
    },
    avatarCircle: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: Colors.secondary,
        alignItems: "center",
        justifyContent: "center",
    },
    avatarText: {
        fontSize: 13,
        fontWeight: "700",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.8,
    },
});