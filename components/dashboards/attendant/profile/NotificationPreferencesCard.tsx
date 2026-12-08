


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export interface NotificationPreferenceItem {
    id: string;
    label: string;
    status: string;
}

interface NotificationPreferencesCardProps {
    preferences: readonly NotificationPreferenceItem[];
}

const NotificationPreferencesCard = ({
    preferences,
}: NotificationPreferencesCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.headerBlock}>
                <Text style={styles.title}>Notification preferences</Text>
                <Text style={styles.subtitle}>
                    Important facility alerts remain enabled for your shift.
                </Text>
            </View>

            <View style={styles.list}>
                {preferences.map((pref) => (
                    <View key={pref.id} style={styles.prefRow}>
                        <View style={styles.prefLeft}>
                            <Ionicons
                                name="notifications"
                                size={16}
                                color={Colors.primary}
                            />
                            <Text style={styles.prefLabel}>{pref.label}</Text>
                        </View>

                        <Text style={styles.statusText}>{pref.status}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
};

export default NotificationPreferencesCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 16,
    },
    headerBlock: {
        gap: 4,
    },
    title: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    list: {
        gap: 14,
    },
    prefRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    prefLeft: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    prefLabel: {
        flex: 1,
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "500",
        color: Colors.onSurfaceVariant,
    },
    statusText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.primary,
    },
});