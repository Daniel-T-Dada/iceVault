


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import type { StorageOverviewStat } from "./types";

interface StorageStatsGridProps {
    stats: StorageOverviewStat[];
}

const StorageStatsGrid = ({ stats }: StorageStatsGridProps) => {
    return (
        <View style={styles.list}>
            {stats.map((stat) => (
                <View key={stat.id} style={styles.card}>
                    <View style={styles.iconBox}>
                        <Ionicons name={stat.icon} size={20} color={Colors.primary} />
                    </View>

                    <View style={styles.infoBlock}>
                        <Text style={styles.label}>{stat.label}</Text>
                        <Text style={styles.value}>{stat.value}</Text>
                        <Text style={styles.caption}>{stat.caption}</Text>
                    </View>
                </View>
            ))}
        </View>
    );
};

export default StorageStatsGrid;

const styles = StyleSheet.create({
    list: {
        gap: 12,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 16,
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 14,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: "#dcfce7",
        alignItems: "center",
        justifyContent: "center",
    },
    infoBlock: {
        flex: 1,
        gap: 3,
    },
    label: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    value: {
        fontSize: 19,
        lineHeight: 24,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    caption: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "600",
        color: Colors.primary,
        marginTop: 1,
    },
});