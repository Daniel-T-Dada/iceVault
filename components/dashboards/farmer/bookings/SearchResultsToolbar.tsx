


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { ColdRoomViewMode } from "./types";

interface SearchResultsToolbarProps {
    resultCount: number;
    crates: number;
    dateRangeLabel: string;
    sortLabel: string;
    viewMode: ColdRoomViewMode;
    onPressSort: () => void;
    onChangeViewMode: (mode: ColdRoomViewMode) => void;
}

const SearchResultsToolbar = ({
    resultCount,
    crates,
    dateRangeLabel,
    sortLabel,
    viewMode,
    onPressSort,
    onChangeViewMode,
}: SearchResultsToolbarProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.headingBlock}>
                <Text style={styles.eyebrow}>SEARCH RESULTS</Text>
                <Text style={styles.countTitle}>
                    {resultCount} {resultCount === 1 ? "cold room" : "cold rooms"}{" "}
                    available
                </Text>
                <Text style={styles.metaSubtitle}>
                    {crates} crates · {dateRangeLabel}
                </Text>
            </View>

            <View style={styles.controlsRow}>
                <Pressable
                    accessibilityRole="button"
                    onPress={onPressSort}
                    style={({ pressed }) => [styles.sortPill, pressed && styles.pressed]}
                >
                    <Text style={styles.sortText}>{sortLabel}</Text>
                    <Ionicons name="chevron-down" size={14} color={Colors.onSurface} />
                </Pressable>

                <View style={styles.segmentedControl}>
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => onChangeViewMode("list")}
                        style={[
                            styles.segmentBtn,
                            viewMode === "list" && styles.segmentBtnActive,
                        ]}
                    >
                        <Text
                            style={[
                                styles.segmentText,
                                viewMode === "list" && styles.segmentTextActive,
                            ]}
                        >
                            List
                        </Text>
                    </Pressable>

                    <Pressable
                        accessibilityRole="button"
                        onPress={() => onChangeViewMode("map")}
                        style={[
                            styles.segmentBtn,
                            viewMode === "map" && styles.segmentBtnActive,
                        ]}
                    >
                        <Text
                            style={[
                                styles.segmentText,
                                viewMode === "map" && styles.segmentTextActive,
                            ]}
                        >
                            Map
                        </Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
};

export default SearchResultsToolbar;

const styles = StyleSheet.create({
    container: {
        gap: 12,
    },
    headingBlock: {
        gap: 3,
    },
    eyebrow: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.7,
    },
    countTitle: {
        fontSize: 17,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    metaSubtitle: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    controlsRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    sortPill: {
        height: 34,
        paddingHorizontal: 12,
        borderRadius: 10,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    sortText: {
        fontSize: 12,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    segmentedControl: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: Colors.surface,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 2,
    },
    segmentBtn: {
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 8,
    },
    segmentBtnActive: {
        backgroundColor: "#dcfce7",
    },
    segmentText: {
        fontSize: 12,
        fontWeight: "500",
        color: Colors.outline,
    },
    segmentTextActive: {
        fontWeight: "700",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.8,
    },
});