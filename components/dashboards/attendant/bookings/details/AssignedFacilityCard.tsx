



import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

interface AssignedFacilityCardProps {
    facilityName: string;
    facilityLocation: string;
    chillerSlot: string;
}

const FACILITY_BG = "#0f766e";

const AssignedFacilityCard = ({
    facilityName,
    facilityLocation,
    chillerSlot,
}: AssignedFacilityCardProps) => {
    return (
        <View style={styles.card}>
            <Text style={styles.eyebrow}>ASSIGNED FACILITY</Text>
            <Text style={styles.facilityName}>{facilityName}</Text>
            <Text style={styles.locationText}>{facilityLocation}</Text>

            <View style={styles.slotRow}>
                <Ionicons name="location" size={16} color={Colors.onPrimary} />
                <Text style={styles.slotText}>{chillerSlot}</Text>
            </View>
        </View>
    );
};

export default AssignedFacilityCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: FACILITY_BG,
        borderRadius: 16,
        padding: 18,
        gap: 6,
    },
    eyebrow: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: "rgba(255, 255, 255, 0.85)",
        letterSpacing: 0.8,
    },
    facilityName: {
        fontSize: 20,
        lineHeight: 26,
        fontWeight: "700",
        color: Colors.onPrimary,
        marginTop: 2,
    },
    locationText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "400",
        color: "rgba(255, 255, 255, 0.9)",
    },
    slotRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginTop: 6,
    },
    slotText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
});