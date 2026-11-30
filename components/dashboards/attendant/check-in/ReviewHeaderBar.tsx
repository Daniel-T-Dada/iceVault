


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface ReviewHeaderBarProps {
    bookingCode: string;
    onPressBack: () => void;
}

const ReviewHeaderBar = ({
    bookingCode,
    onPressBack,
}: ReviewHeaderBarProps) => {
    return (
        <View style={styles.container}>
            <Pressable
                accessibilityLabel="Go back"
                accessibilityRole="button"
                onPress={onPressBack}
                style={({ pressed }) => [
                    styles.backCircle,
                    pressed && styles.pressed,
                ]}
            >
                <Ionicons name="arrow-back" size={18} color={Colors.onSurface} />
            </Pressable>

            <View style={styles.titleBlock}>
                <Text style={styles.eyebrow}>RECEIVING · {bookingCode}</Text>
                <Text style={styles.title}>Review check-in</Text>
            </View>

            <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>Verified</Text>
            </View>
        </View>
    );
};

export default ReviewHeaderBar;

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.borderLight,
        paddingHorizontal: 18,
        paddingVertical: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    backCircle: {
        width: 38,
        height: 38,
        borderRadius: 19,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        alignItems: "center",
        justifyContent: "center",
    },
    titleBlock: {
        flex: 1,
        gap: 2,
    },
    eyebrow: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.6,
    },
    title: {
        fontSize: 17,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    verifiedBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: "#dcfce7",
    },
    verifiedText: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.75,
    },
});