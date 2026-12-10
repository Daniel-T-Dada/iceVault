


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface AttendantIdentityCardProps {
    fullName: string;
    roleTitle: string;
    staffId: string;
    phoneNumber: string;
    email: string;
    currentShift: string;
    onPressEditPhone: () => void;
    onPressEditEmail: () => void;
}

const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 0 || !parts[0]) return "KA";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const AttendantIdentityCard = ({
    fullName,
    roleTitle,
    staffId,
    phoneNumber,
    email,
    currentShift,
    onPressEditPhone,
    onPressEditEmail,
}: AttendantIdentityCardProps) => {
    const initials = getInitials(fullName);

    const profileFields = [
        { label: "Staff ID", value: staffId },
        { label: "Phone number", value: phoneNumber },
        { label: "Email", value: email },
        { label: "Current shift", value: currentShift },
    ];

    return (
        <View style={styles.card}>
            {/* Top Identity Header */}
            <View style={styles.identityRow}>
                <View style={styles.avatarBox}>
                    <Text style={styles.avatarText}>{initials}</Text>
                </View>

                <View style={styles.identityInfo}>
                    <Text style={styles.nameText}>{fullName}</Text>
                    <Text style={styles.roleText}>{roleTitle}</Text>

                    <View style={styles.verifiedPill}>
                        <Text style={styles.verifiedPillText}>Verified account</Text>
                    </View>
                </View>
            </View>

            <View style={styles.divider} />

            {/* Account Fields */}
            <View style={styles.fieldsList}>
                {profileFields.map((field) => (
                    <View key={field.label} style={styles.fieldItem}>
                        <Text style={styles.fieldLabel}>{field.label}</Text>
                        <Text selectable style={styles.fieldValue}>
                            {field.value}
                        </Text>
                    </View>
                ))}
            </View>

            {/* Inline Edit Actions */}
            <View style={styles.actionsRow}>
                <Pressable
                    accessibilityRole="button"
                    hitSlop={6}
                    onPress={onPressEditPhone}
                    style={({ pressed }) => [styles.editLink, pressed && styles.pressed]}
                >
                    <Ionicons name="pencil" size={14} color={Colors.primary} />
                    <Text style={styles.editLinkText}>Edit phone</Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    hitSlop={6}
                    onPress={onPressEditEmail}
                    style={({ pressed }) => [styles.editLink, pressed && styles.pressed]}
                >
                    <Ionicons name="pencil" size={14} color={Colors.primary} />
                    <Text style={styles.editLinkText}>Edit email</Text>
                </Pressable>
            </View>
        </View>
    );
};

export default AttendantIdentityCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 16,
    },
    identityRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 14,
    },
    avatarBox: {
        width: 54,
        height: 54,
        borderRadius: 14,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    avatarText: {
        fontSize: 17,
        fontWeight: "700",
        color: Colors.onPrimary,
        letterSpacing: 0.4,
    },
    identityInfo: {
        flex: 1,
        gap: 3,
    },
    nameText: {
        fontSize: 17,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    roleText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    verifiedPill: {
        alignSelf: "flex-start",
        backgroundColor: "#dcfce7",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        marginTop: 4,
    },
    verifiedPillText: {
        fontSize: 11,
        lineHeight: 14,
        fontWeight: "600",
        color: Colors.primary,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.surfaceLow,
    },
    fieldsList: {
        gap: 14,
    },
    fieldItem: {
        gap: 3,
    },
    fieldLabel: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
    fieldValue: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    actionsRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 28,
        paddingTop: 2,
    },
    editLink: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        paddingVertical: 4,
    },
    editLinkText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.75,
    },
});