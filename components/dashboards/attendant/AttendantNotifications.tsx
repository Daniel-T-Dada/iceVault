


import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import FarmerHeader from "@/components/dashboards/farmer/bookings/FarmerHeader";
import {
    ATTENDANT_HUB_NAME,
    ATTENDANT_NOTIFICATIONS,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import NotificationCard from "./notifications/NotificationCard";
import NotificationsHeaderSection from "./notifications/NotificationsHeaderSection";
import type { AttendantNotification } from "./notifications/types";

const AttendantNotifications = () => {
    const { user } = useAuth();
    const isFarmer = user?.role === "farmer";
    const [notifications, setNotifications] = useState<AttendantNotification[]>(
        ATTENDANT_NOTIFICATIONS,
    );

    const unreadCount = useMemo(
        () => notifications.filter((item) => !item.isRead).length,
        [notifications],
    );

    const handlePressNotification = (item: AttendantNotification) => {
        if (!item.isRead) {
            setNotifications((prev) =>
                prev.map((entry) =>
                    entry.id === item.id ? { ...entry, isRead: true } : entry,
                ),
            );
        }

        if (item.bookingId && !isFarmer) {
            router.push({
                pathname: "/(root)/bookings/[id]",
                params: { id: item.bookingId },
            } as unknown as Href);
        }
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />

            {isFarmer ? (
                <FarmerHeader
                    fullName={user?.fullName || "Amina Okafor"}
                    onPressProfile={() => router.push("/(root)/(tabs)/more")}
                />
            ) : (
                <AttendantHeader
                    hubName={ATTENDANT_HUB_NAME}
                    fullName={user?.fullName || "Kabiru Adamu"}
                    onPressProfile={() => router.push("/(root)/profile")}
                />
            )}

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <NotificationsHeaderSection unreadCount={unreadCount} />

                <View style={styles.list}>
                    {notifications.map((item) => (
                        <NotificationCard
                            key={item.id}
                            notification={item}
                            onPress={handlePressNotification}
                        />
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default AttendantNotifications;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    scrollContent: {
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 28,
        gap: 16,
    },
    list: {
        gap: 12,
    },
});