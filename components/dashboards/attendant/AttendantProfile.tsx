import {
    ATTENDANT_HUB_NAME,
    ATTENDANT_PROFILE_INFO,
    ATTENDANT_STORAGE_CAPACITY,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AttendantHeader from "./home/AttendantHeader";

const getInitials = (name?: string): string => {
    if (!name?.trim()) return "KA";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) {
        return parts[0].slice(0, 2).toUpperCase();
    }
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const AttendantProfile = () => {
    const { user, signOut } = useAuth();
    const displayName = user?.fullName || "Kabiru Adamu";
    const initials = getInitials(displayName);
    const occupancyPct = Math.round(
        (ATTENDANT_STORAGE_CAPACITY.occupied / ATTENDANT_STORAGE_CAPACITY.total) *
            100
    );

    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/(root)/(tabs)/more");
        }
    };

    const handleEditContact = () => {
        Alert.alert(
            "Edit Contact Details",
            "Contact detail updates are synced with your facility supervisor.",
            [{ text: "OK" }]
        );
    };

    const handleSignOut = async () => {
        await signOut();
        router.replace("/(auth)/sign-in");
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <AttendantHeader
                hubName={ATTENDANT_HUB_NAME}
                fullName={displayName}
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
                    <Text style={styles.eyebrow}>ATTENDANT ACCOUNT</Text>
                    <Text style={styles.title}>Profile</Text>
                    <Text style={styles.subtitle}>
                        Your attendant details and active facility assignment.
                    </Text>
                </View>

                {/* Attendant account card */}
                <View style={styles.card}>
                    <View style={styles.identityRow}>
                        <View style={styles.avatarCircle}>
                            <Text style={styles.avatarText}>{initials}</Text>
                        </View>
                        <View style={styles.identityText}>
                            <Text style={styles.name}>{displayName}</Text>
                            <Text style={styles.roleTitle}>
                                {ATTENDANT_PROFILE_INFO.roleTitle}
                            </Text>
                            <View style={styles.verifiedBadge}>
                                <Text style={styles.verifiedBadgeText}>
                                    Verified account
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>Staff ID</Text>
                        <Text style={styles.fieldValue}>
                            {ATTENDANT_PROFILE_INFO.staffId}
                        </Text>
                    </View>
                    <View style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>Phone number</Text>
                        <Text style={styles.fieldValue}>
                            {user?.phoneNumber || ATTENDANT_PROFILE_INFO.defaultPhone}
                        </Text>
                    </View>
                    <View style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>Email</Text>
                        <Text style={styles.fieldValue}>
                            {user?.email || ATTENDANT_PROFILE_INFO.defaultEmail}
                        </Text>
                    </View>
                    <View style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>Current shift</Text>
                        <Text style={styles.fieldValue}>
                            {ATTENDANT_PROFILE_INFO.shift}
                        </Text>
                    </View>

                    <View style={styles.cardButtonsRow}>
                        <Pressable
                            accessibilityRole="button"
                            onPress={handleEditContact}
                            style={({ pressed }) => [
                                styles.outlineActionBtn,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Text style={styles.outlineActionText}>Edit contact</Text>
                        </Pressable>

                        <Pressable
                            accessibilityRole="button"
                            onPress={handleSignOut}
                            style={({ pressed }) => [
                                styles.signOutActionBtn,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Text style={styles.signOutActionText}>Sign out</Text>
                        </Pressable>
                    </View>
                </View>

                {/* Facility assignment card */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardTitle}>Facility assignment</Text>
                        <Text style={styles.cardSubtitle}>
                            Your current facility and working area.
                        </Text>
                    </View>

                    <View style={styles.twoColRow}>
                        <View style={styles.col}>
                            <Text style={styles.fieldLabel}>Facility</Text>
                            <Text style={styles.fieldValue}>{ATTENDANT_HUB_NAME}</Text>
                        </View>
                        <View style={styles.col}>
                            <Text style={styles.fieldLabel}>Location</Text>
                            <Text style={styles.fieldValue}>Kano, Nigeria</Text>
                        </View>
                    </View>

                    <View style={styles.twoColRow}>
                        <View style={styles.col}>
                            <Text style={styles.fieldLabel}>Capacity</Text>
                            <Text style={styles.fieldValue}>
                                {ATTENDANT_STORAGE_CAPACITY.total.toLocaleString()} crates
                            </Text>
                        </View>
                        <View style={styles.col}>
                            <Text style={styles.fieldLabel}>Current occupancy</Text>
                            <Text style={styles.fieldValue}>
                                {occupancyPct}% · {ATTENDANT_STORAGE_CAPACITY.occupied} crates
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Workspace access card */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardTitle}>Workspace access</Text>
                        <Text style={styles.cardSubtitle}>
                            Your role includes the on-site work needed to receive, monitor
                            and release stored produce.
                        </Text>
                    </View>

                    <View style={styles.listGap}>
                        {ATTENDANT_PROFILE_INFO.capabilities.map((cap) => (
                            <View key={cap} style={styles.checkRow}>
                                <Ionicons
                                    name="checkmark-circle"
                                    size={18}
                                    color={Colors.primary}
                                />
                                <Text style={styles.checkRowText}>{cap}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Notification preferences card */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardTitle}>Notification preferences</Text>
                        <Text style={styles.cardSubtitle}>
                            Important facility alerts remain enabled for your shift.
                        </Text>
                    </View>

                    <Pressable
                        accessibilityRole="button"
                        onPress={() =>
                            router.push("/(root)/notifications" as unknown as Href)
                        }
                        style={({ pressed }) => [
                            styles.prefRow,
                            pressed && styles.pressed,
                        ]}
                    >
                        <View style={styles.prefLeft}>
                            <Ionicons
                                name="notifications-outline"
                                size={18}
                                color={Colors.primary}
                            />
                            <Text style={styles.prefLabel}>
                                Check-in and release updates
                            </Text>
                        </View>
                        <Text style={styles.prefStatus}>Enabled</Text>
                    </Pressable>

                    <Pressable
                        accessibilityRole="button"
                        onPress={() =>
                            router.push("/(root)/notifications" as unknown as Href)
                        }
                        style={({ pressed }) => [
                            styles.prefRow,
                            pressed && styles.pressed,
                        ]}
                    >
                        <View style={styles.prefLeft}>
                            <Ionicons
                                name="notifications-outline"
                                size={18}
                                color={Colors.primary}
                            />
                            <Text style={styles.prefLabel}>Operator decisions</Text>
                        </View>
                        <Text style={styles.prefStatus}>Enabled</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default AttendantProfile;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 32,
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
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 20,
        gap: 14,
    },
    identityRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
    },
    avatarCircle: {
        width: 58,
        height: 58,
        borderRadius: 29,
        backgroundColor: Colors.primaryContainer,
        alignItems: "center",
        justifyContent: "center",
    },
    avatarText: {
        fontSize: 20,
        fontWeight: "700",
        color: Colors.primary,
    },
    identityText: {
        flex: 1,
        gap: 4,
    },
    name: {
        fontSize: 18,
        lineHeight: 24,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    roleTitle: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
    verifiedBadge: {
        alignSelf: "flex-start",
        backgroundColor: Colors.primaryContainer,
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
        marginTop: 2,
    },
    verifiedBadgeText: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "600",
        color: Colors.primary,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.surfaceLow,
    },
    fieldGroup: {
        gap: 2,
    },
    fieldLabel: {
        fontSize: 11,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    fieldValue: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    cardButtonsRow: {
        flexDirection: "row",
        gap: 12,
        marginTop: 4,
    },
    outlineActionBtn: {
        flex: 1,
        height: 44,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: Colors.outline,
        alignItems: "center",
        justifyContent: "center",
    },
    outlineActionText: {
        fontSize: 13,
        fontWeight: "600",
        color: Colors.primary,
    },
    signOutActionBtn: {
        flex: 1,
        height: 44,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: "#fecaca",
        backgroundColor: "#fef2f2",
        alignItems: "center",
        justifyContent: "center",
    },
    signOutActionText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#dc2626",
    },
    cardHeader: {
        gap: 4,
    },
    cardTitle: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    cardSubtitle: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    twoColRow: {
        flexDirection: "row",
        gap: 14,
    },
    col: {
        flex: 1,
        gap: 3,
    },
    listGap: {
        gap: 10,
    },
    checkRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    checkRowText: {
        flex: 1,
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "500",
        color: Colors.onSurface,
    },
    prefRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        paddingVertical: 4,
    },
    prefLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        flex: 1,
    },
    prefLabel: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "500",
        color: Colors.onSurface,
    },
    prefStatus: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "600",
        color: Colors.primary,
    },
});
