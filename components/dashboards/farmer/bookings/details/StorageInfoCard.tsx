


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { StyleSheet, Text, View } from "react-native";
import { ColdRoomFacility } from "../types";


interface StorageInfoCardProps {
    room: ColdRoomFacility;
}

interface SpecRowItem {
    icon: ComponentProps<typeof Ionicons>["name"];
    label: string;
    value: string;
}

const StorageInfoCard = ({ room }: StorageInfoCardProps) => {
    const specs: SpecRowItem[] = [
        {
            icon: "snow-outline",
            label: "Temperature",
            value: room.temperatureRange,
        },
        {
            icon: "cube-outline",
            label: "Capacity unit",
            value: room.capacityUnit,
        },
        {
            icon: "pricetag-outline",
            label: "Daily price",
            value: `₦${room.pricePerCratePerDay.toLocaleString()} / crate`,
        },
    ];

    return (
        <View style={styles.card}>
            <View style={styles.headerBlock}>
                <Text style={styles.eyebrow}>STORAGE INFORMATION</Text>
                <Text style={styles.title}>Built for fresh produce</Text>
            </View>

            <View style={styles.specsList}>
                {specs.map((spec) => (
                    <View key={spec.label} style={styles.specRow}>
                        <View style={styles.iconBox}>
                            <Ionicons name={spec.icon} size={18} color={Colors.primary} />
                        </View>

                        <View style={styles.specTextBlock}>
                            <Text style={styles.specLabel}>{spec.label}</Text>
                            <Text style={styles.specValue}>{spec.value}</Text>
                        </View>
                    </View>
                ))}
            </View>

            <View style={styles.produceSection}>
                <Text style={styles.produceHeading}>Accepted produce</Text>

                <View style={styles.chipsRow}>
                    {room.produceTypes.map((produce) => (
                        <View key={produce} style={styles.produceChip}>
                            <Ionicons name="checkmark" size={12} color={Colors.primary} />
                            <Text style={styles.produceChipText}>{produce}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );
};

export default StorageInfoCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 16,
    },
    headerBlock: {
        gap: 3,
    },
    eyebrow: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.7,
    },
    title: {
        fontSize: 18,
        lineHeight: 24,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    specsList: {
        gap: 10,
    },
    specRow: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 11,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    iconBox: {
        width: 34,
        height: 34,
        borderRadius: 10,
        backgroundColor: "#dcfce7",
        alignItems: "center",
        justifyContent: "center",
    },
    specTextBlock: {
        flex: 1,
        gap: 2,
    },
    specLabel: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
    specValue: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    produceSection: {
        gap: 8,
    },
    produceHeading: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "500",
        color: Colors.outline,
    },
    chipsRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },
    produceChip: {
        backgroundColor: "#dcfce7",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    produceChipText: {
        fontSize: 12,
        fontWeight: "600",
        color: Colors.primary,
    },
});