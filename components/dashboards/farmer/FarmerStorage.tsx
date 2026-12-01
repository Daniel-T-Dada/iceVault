

import FarmerHeader from "@/components/dashboards/farmer/bookings/FarmerHeader";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { useFarmer } from "@/contexts/FarmerContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FarmerStorage = () => {
    const { user } = useAuth();
    const { confirmedBookings, latestConfirmedBooking } = useFarmer();

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <FarmerHeader
                fullName={user?.fullName || "John Doe"}
                onPressProfile={() => router.push("/(root)/(tabs)/more")}
            />

            <View style={styles.centerContainer}>
                <View style={styles.card}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="cube-outline" size={30} color={Colors.primary} />
                    </View>

                    <Text style={styles.eyebrow}>MY STORAGE</Text>
                    <Text style={styles.title}>Storage view coming soon</Text>
                    <Text style={styles.subtitle}>
                        You will soon be able to monitor live crate temperatures, active
                        check-out countdowns, and past reservations here.
                    </Text>

                    {latestConfirmedBooking ? (
                        <View style={styles.savedBadge}>
                            <Ionicons
                                name="checkmark-circle"
                                size={16}
                                color={Colors.primary}
                            />
                            <Text style={styles.savedBadgeText}>
                                {confirmedBookings.length}{" "}
                                {confirmedBookings.length === 1
                                    ? "reservation"
                                    : "reservations"}{" "}
                                queued · Latest: {latestConfirmedBooking.bookingCode}
                            </Text>
                        </View>
                    ) : null}

                    <Pressable
                        accessibilityRole="button"
                        onPress={() => router.push("/(root)/(tabs)/bookings")}
                        style={({ pressed }) => [
                            styles.ctaButton,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Text style={styles.ctaButtonText}>Find a Cold Room</Text>
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default FarmerStorage;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    centerContainer: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 20,
        paddingBottom: 24,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 24,
        alignItems: "center",
        gap: 10,
    },
    iconCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: "#dcfce7",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 4,
    },
    eyebrow: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
    },
    title: {
        fontSize: 20,
        lineHeight: 26,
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
        marginBottom: 4,
    },
    savedBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: "#f0fdf4",
        borderWidth: 1,
        borderStyle: "dashed",
        borderColor: "#86efac",
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginBottom: 4,
    },
    savedBadgeText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "600",
        color: Colors.primary,
    },
    ctaButton: {
        width: "100%",
        height: 46,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 4,
    },
    ctaButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.85,
    },
});