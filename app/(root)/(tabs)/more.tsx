


import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import FarmerHeader from "@/components/dashboards/farmer/bookings/FarmerHeader";
import OperatorHeader from "@/components/dashboards/operator/OperatorHeader";
import LogoutConfirmModal from "@/components/more/LogoutConfirmModal";
import MoreMenuCard from "@/components/more/MoreMenuCard";
import { ATTENDANT_HUB_NAME } from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { UserRole } from "@/types/auth";
import { Ionicons } from "@expo/vector-icons";
import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MoreScreen = () => {
    const auth = useAuth();
    const user = auth.user;
    const isAttendant = user?.role === "attendant";
    const isOperator = user?.role === "operator";
    const [logoutModalVisible, setLogoutModalVisible] = useState(false);

    const handleOpenProfile = () => {
        router.push("/(root)/profile" as unknown as Href);
    };

    const handleOpenNotifications = () => {
        router.push("/(root)/notifications" as unknown as Href);
    };

    const handleConfirmLogout = async () => {
        setLogoutModalVisible(false);

        if ("logout" in auth && typeof auth.logout === "function") {
            await auth.logout();
        } else if ("signOut" in auth && typeof auth.signOut === "function") {
            await auth.signOut();
        }

    const menuItems: MenuItem[] = [
        {
            id: "account",
            label: "Account Information",
            subtitle: user?.phoneNumber || "Manage your personal details",
            icon: "person-outline",
            onPress: () => router.push("/(root)/profile" as unknown as Href),
        },
        {
            id: "notifications",
            label: "Notifications",
            subtitle: "Booking alerts and storage updates",
            icon: "notifications-outline",
            onPress: () => router.push("/(root)/notifications" as unknown as Href),
        },
        {
            id: "support",
            label: "Help & Support",
            subtitle: "Contact hub support or view guides",
            icon: "help-circle-outline",
        },
        {
            id: "privacy",
            label: "Terms & Privacy Policy",
            subtitle: "Review platform terms and data usage",
            icon: "shield-checkmark-outline",
        },
    ];

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />

            {isOperator ? (
                <OperatorHeader
                    onPressNotifications={handleOpenNotifications}
                    onPressProfile={handleOpenProfile}
                />
            ) : isAttendant ? (
                <AttendantHeader
                    hubName={ATTENDANT_HUB_NAME}
                    fullName={user?.fullName || "Kabiru Adamu"}
                    onPressProfile={handleOpenProfile}
                />
            ) : (
                <FarmerHeader
                    fullName={user?.fullName || "Amina Okafor"}
                    onPressProfile={handleOpenProfile}
                />
            )}

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <MoreMenuCard
                    role={isAttendant ? "attendant" : "farmer"}
                    unreadNotificationsCount={3}
                    onPressProfile={handleOpenProfile}
                    onPressNotifications={handleOpenNotifications}
                    onPressLogout={() => setLogoutModalVisible(true)}
                />
            </ScrollView>

            <LogoutConfirmModal
                visible={logoutModalVisible}
                role={isAttendant ? "attendant" : "farmer"}
                onCancel={() => setLogoutModalVisible(false)}
                onConfirmLogout={handleConfirmLogout}
            />
        </SafeAreaView>
    );
};

export default MoreScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    scrollContent: {
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 28,
    },
});