import BookingStatusBadge from "@/components/dashboards/attendant/bookings/BookingStatusBadge";
import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_BOOKINGS,
    ATTENDANT_HUB_NAME,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { USE_MOCK_AUTH } from "@/services/api/config";
import { storageService } from "@/services/storage/storageService";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CheckoutProduceScreen = () => {
    const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();
    const { user } = useAuth();

    const booking = useMemo(() => {
        return (
            ATTENDANT_BOOKINGS.find((item) => item.id === bookingId) ??
            ATTENDANT_BOOKINGS.find((item) => item.status === "pending_checkout") ??
            ATTENDANT_BOOKINGS[0]
        );
    }, [bookingId]);

    const attendantName = user?.fullName || "Kabiru Adamu";

    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/(root)/(tabs)/storage");
        }
    };

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleConfirmRelease = async () => {
        if (isSubmitting) return;
        setIsSubmitting(true);
        try {
            if (!USE_MOCK_AUTH) {
                await storageService.confirmCheckout(booking.id);
            }
            router.push({
                pathname: "/(root)/check-out/receipt",
                params: { bookingId: booking.id },
            } as unknown as Href);
        } catch (error) {
            Alert.alert(
                "Checkout failed",
                error instanceof Error
                    ? error.message
                    : "Unable to confirm checkout. Please try again.",
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <AttendantHeader
                hubName={ATTENDANT_HUB_NAME}
                fullName={attendantName}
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
                    <Text style={styles.eyebrow}>
                        RECEIVING WORKFLOW · {booking.bookingCode}
                    </Text>
                    <Text style={styles.title}>Checkout produce</Text>
                    <Text style={styles.subtitle}>
                        Verify the produce and any other outstanding fees before confirming
                        its release.
                    </Text>
                    <View style={styles.badgeWrap}>
                        <BookingStatusBadge status="pending_checkout" />
                    </View>
                </View>

                {/* Final release check warning card */}
                <View style={styles.warningCard}>
                    <Ionicons name="warning-outline" size={20} color="#2d1502" />
                    <View style={styles.warningTextBlock}>
                        <Text style={styles.warningTitle}>Final release check</Text>
                        <Text style={styles.warningBody}>
                            Confirm the customer, quantity and payment status before handing
                            over the produce
                        </Text>
                    </View>
                </View>

                {/* Verified customer and release summary */}
                <View style={styles.summaryCard}>
                    <View style={styles.customerBlock}>
                        <Text style={styles.customerName}>{booking.farmerName}</Text>
                        <Text style={styles.customerPhone}>{booking.phoneNumber}</Text>
                    </View>

                    <View style={styles.badgeWrap}>
                        <BookingStatusBadge status="pending_checkout" />
                    </View>

                    <Text style={styles.helperNote}>
                        Confirm produce and quantity before release.
                    </Text>

                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Attendant</Text>
                        <Text style={styles.detailValue}>{attendantName}</Text>
                    </View>

                    <Text style={styles.sectionLabel}>PRODUCE TO RELEASE</Text>

                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Booking code</Text>
                        <Text style={styles.detailValue}>{booking.bookingCode}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Produce type</Text>
                        <Text style={styles.detailValue}>{booking.produce}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Actual received</Text>
                        <Text style={styles.detailValue}>{booking.crates} crates</Text>
                    </View>

                    <Text style={styles.sectionLabel}>STORAGE AND FEES</Text>

                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Outstanding fees</Text>
                        <Text style={styles.detailValue}>None recorded</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Facility</Text>
                        <Text style={styles.detailValue}>{booking.facilityName}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Assigned zone</Text>
                        <Text style={styles.detailValue}>{booking.chillerSlot}</Text>
                    </View>
                </View>

                <View style={styles.actionsBlock}>
                    <Pressable
                        accessibilityRole="button"
                        onPress={handleConfirmRelease}
                        style={({ pressed }) => [
                            styles.primaryButton,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Ionicons name="arrow-forward" size={18} color={Colors.onPrimary} />
                        <Text style={styles.primaryButtonText}>
                            Confirm produce release
                        </Text>
                    </Pressable>

                    <Pressable
                        accessibilityRole="button"
                        onPress={() => router.replace("/(root)/(tabs)/storage")}
                        style={({ pressed }) => [
                            styles.secondaryButton,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Ionicons name="arrow-back" size={18} color={Colors.primary} />
                        <Text style={styles.secondaryButtonText}>Back to operations</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default CheckoutProduceScreen;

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
        gap: 8,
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
    badgeWrap: {
        alignSelf: "flex-start",
        marginTop: 2,
    },
    warningCard: {
        backgroundColor: "#f3e2d5",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
    },
    warningTextBlock: {
        flex: 1,
        gap: 6,
    },
    warningTitle: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "600",
        color: "#2d1502",
    },
    warningBody: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: "#2d1502",
    },
    summaryCard: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 20,
        gap: 12,
    },
    customerBlock: {
        gap: 4,
    },
    customerName: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    customerPhone: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    helperNote: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    sectionLabel: {
        fontSize: 11,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.outline,
        marginTop: 4,
    },
    detailRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
    },
    detailLabel: {
        width: 120,
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    detailValue: {
        flex: 1,
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    actionsBlock: {
        gap: 12,
        marginTop: 4,
    },
    primaryButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    primaryButtonText: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    secondaryButton: {
        height: 48,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: Colors.outline,
        backgroundColor: Colors.surface,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    secondaryButtonText: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "600",
        color: Colors.primary,
    },
});
