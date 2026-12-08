


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface MoreMenuCardProps {
    role?: "attendant" | "farmer";
    unreadNotificationsCount?: number;
    onPressProfile: () => void;
    onPressNotifications: () => void;
    onPressLogout: () => void;
}

const MoreMenuCard = ({
    role = "attendant",
    unreadNotificationsCount = 3,
    onPressProfile,
    onPressNotifications,
    onPressLogout,
}: MoreMenuCardProps) => {
    const isAttendant = role === "attendant";

    const profileSubtitle = isAttendant
        ? "View your attendant details and facility assignment"
        : "View your account details and saved preferences";

    const notificationsSubtitle = isAttendant
        ? "Review booking updates and release reminders"
        : "Review booking updates and storage reminders";

    const logoutSubtitle = isAttendant
        ? "End this attendant session on this device"
        : "End this session on this device";

    return (
        <View style={styles.card}>
            {/* Card Header */}
            <View style={styles.headerBlock}>
                <Text style={styles.title}>More</Text>
                <Text style={styles.subtitle}>Account and workspace shortcuts</Text>
            </View>

            <View style={styles.divider} />

            {/* Profile Shortcut */}
            <Pressable
                accessibilityRole="button"
                onPress={onPressProfile}
                style={({ pressed }) => [styles.menuRow, pressed && styles.pressed]}
            >
                <View style={[styles.iconBox, styles.iconBoxPrimary]}>
                    <Ionicons name="person-outline" size={20} color={Colors.primary} />
                </View>

                <View style={styles.menuTextCol}>
                    <Text style={styles.menuTitle}>Profile</Text>
                    <Text style={styles.menuSubtitle}>{profileSubtitle}</Text>
                </View>

                <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={Colors.onSurfaceVariant}
                />
            </Pressable>

            <View style={styles.divider} />

            {/* Notifications Shortcut */}
            <Pressable
                accessibilityRole="button"
                onPress={onPressNotifications}
                style={({ pressed }) => [styles.menuRow, pressed && styles.pressed]}
            >
                <View style={[styles.iconBox, styles.iconBoxPrimary]}>
                    <Ionicons name="notifications" size={20} color={Colors.primary} />
                </View>

                <View style={styles.menuTextCol}>
                    <Text style={styles.menuTitle}>Notifications</Text>
                    <Text style={styles.menuSubtitle}>{notificationsSubtitle}</Text>
                </View>

                {unreadNotificationsCount > 0 ? (
                    <View style={styles.unreadBadge}>
                        <Text style={styles.unreadBadgeText}>
                            {unreadNotificationsCount} new
                        </Text>
                    </View>
                ) : (
                    <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={Colors.onSurfaceVariant}
                    />
                )}
            </Pressable>

            <View style={styles.divider} />

            {/* Log Out Shortcut */}
            <Pressable
                accessibilityRole="button"
                onPress={onPressLogout}
                style={({ pressed }) => [styles.menuRow, pressed && styles.pressed]}
            >
                <View style={[styles.iconBox, styles.iconBoxDanger]}>
                    <Ionicons name="log-out-outline" size={20} color="#8b2c1d" />
                </View>

                <View style={styles.menuTextCol}>
                    <Text style={[styles.menuTitle, styles.logoutTitle]}>Log out</Text>
                    <Text style={styles.menuSubtitle}>{logoutSubtitle}</Text>
                </View>

                <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={Colors.onSurfaceVariant}
                />
            </Pressable>
        </View>
    );
};

export default MoreMenuCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 20,
        paddingTop: 22,
        paddingBottom: 10,
    },
    headerBlock: {
        gap: 4,
        paddingBottom: 18,
    },
    title: {
        fontSize: 22,
        lineHeight: 28,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.surfaceLow,
    },
    menuRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 18,
        gap: 14,
    },
    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    iconBoxPrimary: {
        backgroundColor: "#dcfce7",
    },
    iconBoxDanger: {
        backgroundColor: "#f5e6dc",
    },
    menuTextCol: {
        flex: 1,
        gap: 3,
    },
    menuTitle: {
        fontSize: 16,
        lineHeight: 21,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    logoutTitle: {
        color: "#8b2c1d",
    },
    menuSubtitle: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
    unreadBadge: {
        backgroundColor: "#dcfce7",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
    },
    unreadBadgeText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.78,
    },
});