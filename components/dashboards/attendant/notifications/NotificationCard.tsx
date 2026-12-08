


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { AttendantNotification, NotificationCategory } from "./types";

interface NotificationCardProps {
    notification: AttendantNotification;
    onPress: (notification: AttendantNotification) => void;
}

type IoniconName = ComponentProps<typeof Ionicons>["name"];

const CATEGORY_ICON_MAP: Record<NotificationCategory, IoniconName> = {
    booking_received: "calendar-outline",
    checkin_request: "archive",
    checked_in: "checkmark-circle",
    checkout_completed: "arrow-forward",
    early_checkout_submitted: "information-circle",
    extension_requested: "calendar-outline",
    extension_granted: "calendar-outline",
};

const NotificationCard = ({
    notification,
    onPress,
}: NotificationCardProps) => {
    const isUnread = !notification.isRead;
    const iconName = CATEGORY_ICON_MAP[notification.category];
    const iconColor = isUnread ? "#a8281c" : Colors.primary;

    return (
        <Pressable
            accessibilityRole="button"
            onPress={() => onPress(notification)}
            style={({ pressed }) => [
                styles.card,
                isUnread ? styles.cardUnread : styles.cardRead,
                pressed && styles.pressed,
            ]}
        >
            <View style={styles.iconWrap}>
                <Ionicons name={iconName} size={20} color={iconColor} />
            </View>

            <View style={styles.contentCol}>
                <Text style={styles.title}>{notification.title}</Text>
                <Text style={styles.message}>{notification.message}</Text>

                <View style={styles.timestampRow}>
                    {isUnread ? <View style={styles.unreadDot} /> : null}
                    <Text
                        style={[
                            styles.timestampText,
                            isUnread && styles.timestampTextUnread,
                        ]}
                    >
                        {notification.timestamp}
                    </Text>
                </View>
            </View>
        </Pressable>
    );
};

export default NotificationCard;

const styles = StyleSheet.create({
    card: {
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 16,
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
    },
    cardUnread: {
        backgroundColor: "#f3f5f4",
    },
    cardRead: {
        backgroundColor: Colors.surface,
    },
    iconWrap: {
        width: 24,
        paddingTop: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    contentCol: {
        flex: 1,
        gap: 5,
    },
    title: {
        fontSize: 14,
        lineHeight: 19,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    message: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
    timestampRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginTop: 3,
    },
    unreadDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: "#b91c1c",
    },
    timestampText: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "500",
        color: Colors.outline,
    },
    timestampTextUnread: {
        color: "#b91c1c",
    },
    pressed: {
        opacity: 0.82,
    },
});