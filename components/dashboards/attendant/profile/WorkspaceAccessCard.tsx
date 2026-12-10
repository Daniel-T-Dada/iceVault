


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

interface WorkspaceAccessCardProps {
    permissions: string[];
}

const WorkspaceAccessCard = ({ permissions }: WorkspaceAccessCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.headerBlock}>
                <Text style={styles.title}>Workspace access</Text>
                <Text style={styles.subtitle}>
                    Your role includes the on-site work needed to receive, store and
                    release produce.
                </Text>
            </View>

            <View style={styles.list}>
                {permissions.map((permission) => (
                    <View key={permission} style={styles.permissionRow}>
                        <Ionicons
                            name="checkmark-circle"
                            size={18}
                            color={Colors.primary}
                        />
                        <Text style={styles.permissionText}>{permission}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
};

export default WorkspaceAccessCard;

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
        gap: 12,
    },
    permissionRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    permissionText: {
        flex: 1,
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "500",
        color: Colors.onSurfaceVariant,
    },
});