



import { Colors } from "@/constants/theme";
import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface ReviewSectionCardProps {
    title: string;
    onPressEdit: () => void;
    children: ReactNode;
}

const ReviewSectionCard = ({
    title,
    onPressEdit,
    children,
}: ReviewSectionCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.headerRow}>
                <Text style={styles.title}>{title}</Text>

                <Pressable
                    accessibilityLabel={`Edit ${title}`}
                    accessibilityRole="button"
                    hitSlop={8}
                    onPress={onPressEdit}
                    style={({ pressed }) => [pressed && styles.pressed]}
                >
                    <Text style={styles.editText}>Edit</Text>
                </Pressable>
            </View>

            {children}
        </View>
    );
};

export default ReviewSectionCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 16,
        gap: 14,
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    title: {
        fontSize: 15,
        lineHeight: 20,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    editText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.75,
    },
});