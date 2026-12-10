

import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_HUB_NAME,
    ATTENDANT_NOTIFICATION_PREFERENCES,
    ATTENDANT_PROFILE_DATA,
    ATTENDANT_STORAGE_CAPACITY,
    ATTENDANT_WORKSPACE_PERMISSIONS,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AttendantIdentityCard from "./profile/AttendantIdentityCard";
import EditContactFieldModal, {
    type EditableContactField,
} from "./profile/EditContactFieldModal";
import FacilityAssignmentCard from "./profile/FacilityAssignmentCard";
import NotificationPreferencesCard from "./profile/NotificationPreferencesCard";
import WorkspaceAccessCard from "./profile/WorkspaceAccessCard";

const AttendantProfile = () => {
    const { user } = useAuth();
    const [phoneNumber, setPhoneNumber] = useState<string>(
        ATTENDANT_PROFILE_DATA.phoneNumber,
    );
    const [email, setEmail] = useState<string>(
        user?.email || ATTENDANT_PROFILE_DATA.email,
    );
    const [editingField, setEditingField] =
        useState<EditableContactField>(null);

    const fullName = user?.fullName || "Kabiru Adamu";

    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/(root)/(tabs)/more");
        }
    };

    const handleSaveField = (
        field: Exclude<EditableContactField, null>,
        updatedValue: string,
    ) => {
        if (field === "phone") {
            setPhoneNumber(updatedValue);
        } else {
            setEmail(updatedValue);
        }
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <AttendantHeader
                hubName={ATTENDANT_HUB_NAME}
                fullName={fullName}
                onPressProfile={() => { }}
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

                {/* Page Header */}
                <View style={styles.pageHeader}>
                    <Text style={styles.eyebrow}>ATTENDANT ACCOUNT</Text>
                    <Text style={styles.title}>Profile</Text>
                    <Text style={styles.subtitle}>
                        Your attendant details and active facility assignment.
                    </Text>
                </View>

                <AttendantIdentityCard
                    fullName={fullName}
                    roleTitle={ATTENDANT_PROFILE_DATA.roleTitle}
                    staffId={ATTENDANT_PROFILE_DATA.staffId}
                    phoneNumber={phoneNumber}
                    email={email}
                    currentShift={ATTENDANT_PROFILE_DATA.currentShift}
                    onPressEditPhone={() => setEditingField("phone")}
                    onPressEditEmail={() => setEditingField("email")}
                />

                <FacilityAssignmentCard
                    facilityName={ATTENDANT_HUB_NAME}
                    location={ATTENDANT_PROFILE_DATA.facilityLocation}
                    capacityCrates={ATTENDANT_STORAGE_CAPACITY.total}
                    occupiedCrates={ATTENDANT_STORAGE_CAPACITY.occupied}
                />

                <WorkspaceAccessCard permissions={ATTENDANT_WORKSPACE_PERMISSIONS} />

                <NotificationPreferencesCard
                    preferences={ATTENDANT_NOTIFICATION_PREFERENCES}
                />
            </ScrollView>

            <EditContactFieldModal
                key={editingField ?? "closed"}
                field={editingField}
                initialValue={editingField === "phone" ? phoneNumber : email}
                onClose={() => setEditingField(null)}
                onSave={handleSaveField}
            />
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
    pageHeader: {
        gap: 4,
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
    subtitle: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
    pressed: {
        opacity: 0.75,
    },
});
