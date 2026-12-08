

import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

interface FacilityAssignmentCardProps {
    facilityName: string;
    location: string;
    capacityCrates: number;
    occupiedCrates: number;
}

const FacilityAssignmentCard = ({
    facilityName,
    location,
    capacityCrates,
    occupiedCrates,
}: FacilityAssignmentCardProps) => {
    const occupancyPercent =
        capacityCrates > 0
            ? Math.round((occupiedCrates / capacityCrates) * 100)
            : 0;

    return (
        <View style={styles.card}>
            <View style={styles.headerBlock}>
                <Text style={styles.title}>Facility assignment</Text>
                <Text style={styles.subtitle}>
                    Your current facility and working area.
                </Text>
            </View>

            {/* Row 1: Facility & Location */}
            <View style={styles.gridRow}>
                <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>Facility</Text>
                    <Text style={styles.fieldValue}>{facilityName}</Text>
                </View>

                <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>Location</Text>
                    <Text style={styles.fieldValue}>{location}</Text>
                </View>
            </View>

            {/* Row 2: Capacity & Current Occupancy */}
            <View style={styles.gridRow}>
                <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>Capacity</Text>
                    <Text style={styles.fieldValue}>
                        {capacityCrates.toLocaleString()} crates
                    </Text>
                </View>

                <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>Current occupancy</Text>
                    <Text style={styles.fieldValue}>
                        {occupancyPercent}% · {occupiedCrates.toLocaleString()} crates
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default FacilityAssignmentCard;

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
    gridRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 14,
    },
    gridCol: {
        flex: 1,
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
});