



import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

interface CheckInSuccessCardProps {
    title?: string;
}

const CheckInSuccessCard = ({
    title = "Produce checked in successful",
}: CheckInSuccessCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.iconCircle}>
                <Ionicons name="checkmark-circle" size={32} color={Colors.primary} />
            </View>

            <Text style={styles.title}>{title}</Text>
        </View>
    );
};

export default CheckInSuccessCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 20,
        paddingVertical: 26,
        alignItems: "center",
        gap: 12,
    },
    iconCircle: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#dcfce7",
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        fontSize: 21,
        lineHeight: 28,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "center",
    },
});