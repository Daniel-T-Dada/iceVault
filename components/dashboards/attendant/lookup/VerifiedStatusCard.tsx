



import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

interface VerifiedStatusCardProps {
    title?: string;
    subtitle?: string;
}

const VerifiedStatusCard = ({
    title = "Booking verified",
    subtitle = "The details match the ICE VAULT booking register.",
}: VerifiedStatusCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.iconCircle}>
                <Ionicons name="checkmark-circle" size={32} color={Colors.primary} />
            </View>

            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
    );
};

export default VerifiedStatusCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 20,
        paddingVertical: 28,
        alignItems: "center",
        gap: 10,
    },
    iconCircle: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#dcfce7",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 4,
    },
    title: {
        fontSize: 22,
        lineHeight: 28,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 13,
        lineHeight: 19,
        fontWeight: "400",
        color: Colors.outline,
        textAlign: "center",
    },
});