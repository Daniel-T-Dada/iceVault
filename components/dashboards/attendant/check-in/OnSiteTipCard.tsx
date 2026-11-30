


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

interface OnSiteTipCardProps {
    title?: string;
    description?: string;
}

const OnSiteTipCard = ({
    title = "On-site tip",
    description = "Take photos in good light and capture any bruising, damaged packaging or visible spoilage.",
}: OnSiteTipCardProps) => {
    return (
        <View style={styles.card}>
            <Ionicons
                name="camera-outline"
                size={20}
                color={Colors.primary}
                style={styles.icon}
            />
            <View style={styles.textBlock}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.description}>{description}</Text>
            </View>
        </View>
    );
};

export default OnSiteTipCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#f0fdf4",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#bbf7d0",
        padding: 14,
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 10,
    },
    icon: {
        marginTop: 1,
    },
    textBlock: {
        flex: 1,
        gap: 3,
    },
    title: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    description: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
});