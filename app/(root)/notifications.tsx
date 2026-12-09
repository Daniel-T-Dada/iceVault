import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_HUB_NAME,
    ATTENDANT_NOTIFICATIONS,
    type AttendantNotificationItem,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ICON_MAP: Record<
    AttendantNotificationItem["type"],
    React.ComponentProps<typeof Ionicons>["name"]
> = {
    booking: "calendar-outline",
    checkin_request: "cube-outline",
    checked_in: "checkmark-circle-outline",
    checkout: "arrow-forward-circle-outline",
    early_checkout: "information-circle-outline",
    extension_request: "calendar-outline",
    extension_granted: "calendar-outline",
};

const NotificationsScreen = () => {
    const { user } = useAuth();
    const [items, setItems] = useState<AttendantNotificationItem[]>(
        ATTENDANT_NOTIFICATIONS
    );

    const unreadCount = items.filter((item) => item.unread).length;

    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/(root)/(tabs)/more");
        }
    };

    const handlePressNotification = (notification: AttendantNotificationItem) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === notification.id ? { ...item, unread: false } : item
            )
        );
        if (notification.bookingId) {
            router.push({
                pathname: "/(root)/bookings/[id]",
                params: { id: notification.bookingId },
            } as unknown as Href);
        }
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <AttendantHeader
                hubName={ATTENDANT_HUB_NAME}
                fullName={user?.fullName || "Kabiru Adamu"}
                onPressProfile={() => router.push("/(root)/profile" as unknown as Href)}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Pressable
                    accessibilityRole="button"
                    hitSlop={8}
                    onPress={handleBack}
                    style={({ pressed }) => [styles.backRow, pressed && styles.pressed]}
                >
                    <Ionicons name="arrow-back" size={16} color={Colors.primary} />
                    <Text style={styles.backText}>Back</Text>
                </Pressable>

                <View style={styles.headingBlock}>
                    <Text style={styles.eyebrow}>WORKSPACE UPDATES</Text>
                    <Text style={styles.title}>Notifications</Text>
                    <Text style={styles.subtitle}>
                        Stay informed about arrivals, check-ins, releases and operator
                        approvals.
                    </Text>
                </View>

                <View style={styles.unreadPill}>
                    <Text style={styles.unreadPillText}>
                        {unreadCount} unread
                    </Text>
                </View>

                <View style={styles.listStack}>
                    {items.map((item) => (
                        <Pressable
                            key={item.id}
                            accessibilityRole="button"
                            onPress={() => handlePressNotification(item)}
                            style={({ pressed }) => [
                                styles.notifCard,
                                item.unread && styles.notifCardUnread,
                                pressed && styles.pressed,
                            ]}
                        >
                            <View style={styles.iconWrap}>
                                <Ionicons
                                    name={ICON_MAP[item.type]}
                                    size={22}
                                    color={Colors.primary}
                                />
                            </View>
                            <View style={styles.notifBody}>
                                <Text style={styles.notifTitle}>{item.title}</Text>
                                <Text style={styles.notifMessage}>{item.message}</Text>
                                <Text
                                    style={[
                                        styles.notifTime,
                                        item.unread && styles.notifTimeUnread,
                                    ]}
                                >
                                    {item.unread ? `●  ${item.timestamp}` : item.timestamp}
                                </Text>
                            </View>
                        </Pressable>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default NotificationsScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 28,
        gap: 16,
    },
    backRow: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
    },
    backText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.78,
    },
    headingBlock: {
        gap: 6,
    },
    eyebrow: {
        fontSize: 10,
        lineHeight: 15,
        fontWeight: "700",
        letterSpacing: 1.1,
        color: Colors.primary,
    },
    title: {
        fontSize: 24,
        lineHeight: 32,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "400",
        color: Colors.onSurfaceVariant,
    },
    unreadPill: {
        alignSelf: "flex-start",
        backgroundColor: Colors.primaryContainer,
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    unreadPillText: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "600",
        color: Colors.primary,
    },
    listStack: {
        gap: 12,
    },
    notifCard: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 16,
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
    },
    notifCardUnread: {
        borderColor: Colors.primaryContainer,
    },
    iconWrap: {
        width: 28,
        height: 28,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 2,
    },
    notifBody: {
        flex: 1,
        gap: 6,
    },
    notifTitle: {
        fontSize: 15,
        lineHeight: 20,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    notifMessage: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
    notifTime: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    notifTimeUnread: {
        fontWeight: "600",
        color: Colors.primary,
    },
});
