


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

interface FacilityVerificationViewProps {
    onBackToDashboard: () => void;
}

const FacilityVerificationView = ({
    onBackToDashboard,
}: FacilityVerificationViewProps) => {
    return (
        <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
        >
            {/* Onboarding Header */}
            <View style={styles.pageHeader}>
                <Text style={styles.eyebrow}>FACILITY ONBOARDING</Text>
                <Text style={styles.title}>Facility verification</Text>
            </View>

            {/* Main Verification Card */}
            <View style={styles.card}>
                {/* Hero Status Badge & Heading */}
                <View style={styles.heroBlock}>
                    <View style={styles.heroIconCircle}>
                        <Ionicons name="information" size={26} color={Colors.onPrimary} />
                    </View>

                    <Text style={styles.heroTitle}>Verification in progress</Text>
                    <Text style={styles.heroSubtitle}>
                        Your facility details have been submitted and are under review.
                    </Text>
                </View>

                {/* 3 Verification Steps */}
                <View style={styles.stepsList}>
                    {/* Step 1: Submitted */}
                    <View style={styles.stepCard}>
                        <Ionicons
                            name="checkmark-circle"
                            size={22}
                            color={Colors.primary}
                        />
                        <View style={styles.stepTextCol}>
                            <Text style={styles.stepTitleActive}>Submitted</Text>
                            <Text style={styles.stepSubtitle}>Facility details received</Text>
                        </View>
                    </View>

                    {/* Step 2: Under review */}
                    <View style={styles.stepCard}>
                        <Ionicons
                            name="information-circle"
                            size={22}
                            color={Colors.primary}
                        />
                        <View style={styles.stepTextCol}>
                            <Text style={styles.stepTitleActive}>Under review</Text>
                            <Text style={styles.stepSubtitle}>Verification in progress</Text>
                        </View>
                    </View>

                    {/* Step 3: Ready to operate */}
                    <View style={styles.stepCard}>
                        <Ionicons name="snow-outline" size={22} color="#94a3b8" />
                        <View style={styles.stepTextCol}>
                            <Text style={styles.stepTitleMuted}>Ready to operate</Text>
                            <Text style={styles.stepSubtitle}>
                                After verification is complete
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Notification Notice Banner */}
                <View style={styles.noticeBanner}>
                    <Text style={styles.noticeText}>
                        You&apos;ll be notified once verification is complete.
                    </Text>
                </View>

                {/* Back to Dashboard Button */}
                <Pressable
                    accessibilityRole="button"
                    onPress={onBackToDashboard}
                    style={({ pressed }) => [
                        styles.backButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Ionicons name="arrow-back" size={18} color={Colors.onPrimary} />
                    <Text style={styles.backButtonText}>Back to dashboard</Text>
                </Pressable>
            </View>
        </ScrollView>
    );
};

export default FacilityVerificationView;

const styles = StyleSheet.create({
    scrollContent: {
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 28,
        gap: 16,
    },
    pageHeader: {
        gap: 6,
    },
    eyebrow: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
    },
    title: {
        fontSize: 24,
        lineHeight: 30,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 20,
        gap: 18,
    },
    heroBlock: {
        alignItems: "center",
        gap: 8,
        paddingTop: 4,
    },
    heroIconCircle: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 4,
    },
    heroTitle: {
        fontSize: 19,
        lineHeight: 25,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "center",
    },
    heroSubtitle: {
        fontSize: 13,
        lineHeight: 19,
        fontWeight: "400",
        color: Colors.outline,
        textAlign: "center",
        paddingHorizontal: 10,
    },
    stepsList: {
        gap: 12,
    },
    stepCard: {
        borderRadius: 14,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        paddingHorizontal: 14,
        paddingVertical: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    stepTextCol: {
        flex: 1,
        gap: 2,
    },
    stepTitleActive: {
        fontSize: 14,
        lineHeight: 19,
        fontWeight: "700",
        color: Colors.primary,
    },
    stepTitleMuted: {
        fontSize: 14,
        lineHeight: 19,
        fontWeight: "700",
        color: "#64748b",
    },
    stepSubtitle: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    noticeBanner: {
        backgroundColor: "#d9ede1",
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    noticeText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "500",
        color: Colors.onSurfaceVariant,
    },
    backButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    backButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.85,
    },
});