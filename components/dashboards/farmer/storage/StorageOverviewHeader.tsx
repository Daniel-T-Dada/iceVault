


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface StorageOverviewHeaderProps {
    onPressFindStorage: () => void;
}

const StorageOverviewHeader = ({
    onPressFindStorage,
}: StorageOverviewHeaderProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.textBlock}>
                <Text style={styles.eyebrow}>MY STORAGE</Text>
                <Text style={styles.title}>Your produce at a glance</Text>
                <Text style={styles.subtitle}>
                    Track every crate, storage day and outstanding fee from one place.
                </Text>
            </View>

            <Pressable
                accessibilityRole="button"
                onPress={onPressFindStorage}
                style={({ pressed }) => [styles.ctaButton, pressed && styles.pressed]}
            >
                <Ionicons name="search-outline" size={18} color={Colors.onPrimary} />
                <Text style={styles.ctaButtonText}>Find more storage</Text>
            </Pressable>
        </View>
    );
};

export default StorageOverviewHeader;

const styles = StyleSheet.create({
    container: {
        gap: 16,
    },
    textBlock: {
        gap: 6,
    },
    eyebrow: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
    },
    title: {
        fontSize: 24,
        lineHeight: 30,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 13,
        lineHeight: 19,
        fontWeight: "400",
        color: Colors.outline,
    },
    ctaButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    ctaButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.85,
    },
});