


import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

interface QuantityMismatchBannerProps {
    reservedQuantity: number;
    actualReceived: number;
    unit: string;
}

const QuantityMismatchBanner = ({
    reservedQuantity,
    actualReceived,
    unit,
}: QuantityMismatchBannerProps) => {
    if (reservedQuantity === actualReceived) {
        return null;
    }

    const unitLabel = unit.toLowerCase();

    return (
        <View style={styles.banner}>
            <Ionicons
                name="information-circle-outline"
                size={20}
                color="#92400e"
                style={styles.icon}
            />

            <View style={styles.textBlock}>
                <Text style={styles.title}>Review quantity mismatch</Text>
                <Text style={styles.description}>
                    Reserved {reservedQuantity} {unitLabel}, but {actualReceived}{" "}
                    {unitLabel} were received.
                </Text>
            </View>
        </View>
    );
};

export default QuantityMismatchBanner;

const styles = StyleSheet.create({
    banner: {
        backgroundColor: "#fdf2e9",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#d97706",
        paddingHorizontal: 14,
        paddingVertical: 12,
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 10,
    },
    icon: {
        marginTop: 1,
    },
    textBlock: {
        flex: 1,
        gap: 2,
    },
    title: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: "#78350f",
    },
    description: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: "#92400e",
    },
});