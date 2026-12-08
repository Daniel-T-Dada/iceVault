


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import type { ComponentRef, RefObject } from "react";
import { useState } from "react";
import {
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import type { FilterOption } from "../bookings/types";

interface OperationsFilterCardProps {
    searchInputRef: RefObject<ComponentRef<typeof TextInput> | null>;
    searchQuery: string;
    selectedDate: string;
    selectedStatus: string;
    dateOptions: FilterOption[];
    statusOptions: FilterOption[];
    onChangeSearch: (value: string) => void;
    onSelectDate: (value: string) => void;
    onSelectStatus: (value: string) => void;
    onReset: () => void;
}

type ActivePicker = "date" | "status" | null;

const OperationsFilterCard = ({
    searchInputRef,
    searchQuery,
    selectedDate,
    selectedStatus,
    dateOptions,
    statusOptions,
    onChangeSearch,
    onSelectDate,
    onSelectStatus,
    onReset,
}: OperationsFilterCardProps) => {
    const [activePicker, setActivePicker] = useState<ActivePicker>(null);

    const selectedDateLabel =
        dateOptions.find((item) => item.value === selectedDate)?.label ??
        "All dates";

    const selectedStatusLabel =
        statusOptions.find((item) => item.value === selectedStatus)?.label ??
        "All statuses";

    const activeOptions =
        activePicker === "date" ? dateOptions : statusOptions;
    const activeValue =
        activePicker === "date" ? selectedDate : selectedStatus;

    const handleChooseOption = (value: string) => {
        if (activePicker === "date") {
            onSelectDate(value);
        } else if (activePicker === "status") {
            onSelectStatus(value);
        }
        setActivePicker(null);
    };

    return (
        <View style={styles.card}>
            {/* Search Input */}
            <View style={styles.searchBox}>
                <Ionicons name="search-outline" size={17} color={Colors.outline} />
                <TextInput
                    ref={searchInputRef}
                    value={searchQuery}
                    onChangeText={onChangeSearch}
                    placeholder="Search code, name, phone or produce"
                    placeholderTextColor={Colors.outline}
                    autoCapitalize="none"
                    autoCorrect={false}
                    returnKeyType="search"
                    style={styles.searchInput}
                />
                {searchQuery.length > 0 ? (
                    <Pressable
                        accessibilityLabel="Clear search"
                        accessibilityRole="button"
                        hitSlop={8}
                        onPress={() => onChangeSearch("")}
                    >
                        <Ionicons name="close-circle" size={17} color={Colors.outline} />
                    </Pressable>
                ) : null}
            </View>

            {/* Date & Status Filter Pills */}
            <View style={styles.pillsRow}>
                <Pressable
                    accessibilityRole="button"
                    onPress={() => setActivePicker("date")}
                    style={({ pressed }) => [
                        styles.filterPill,
                        selectedDate !== "all" && styles.filterPillActive,
                        pressed && styles.pressed,
                    ]}
                >
                    <Ionicons
                        name="calendar-outline"
                        size={16}
                        color={Colors.primary}
                    />
                    <Text style={styles.filterPillText} numberOfLines={1}>
                        {selectedDateLabel}
                    </Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => setActivePicker("status")}
                    style={({ pressed }) => [
                        styles.filterPill,
                        selectedStatus !== "all" && styles.filterPillActive,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.filterPillText} numberOfLines={1}>
                        {selectedStatusLabel}
                    </Text>
                </Pressable>
            </View>

            {/* Reset Link */}
            <Pressable
                accessibilityRole="button"
                hitSlop={8}
                onPress={onReset}
                style={({ pressed }) => [styles.resetButton, pressed && styles.pressed]}
            >
                <Text style={styles.resetText}>Reset</Text>
            </Pressable>

            {/* Option Selector Modal */}
            <Modal
                visible={activePicker !== null}
                transparent
                animationType="fade"
                statusBarTranslucent
                onRequestClose={() => setActivePicker(null)}
            >
                <View style={styles.modalOverlay}>
                    <Pressable
                        style={StyleSheet.absoluteFill}
                        onPress={() => setActivePicker(null)}
                    />
                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>
                            {activePicker === "date" ? "Filter by date" : "Filter by status"}
                        </Text>

                        <View style={styles.optionsList}>
                            {activeOptions.map((option) => {
                                const isSelected = option.value === activeValue;
                                return (
                                    <Pressable
                                        key={option.value}
                                        accessibilityRole="button"
                                        onPress={() => handleChooseOption(option.value)}
                                        style={({ pressed }) => [
                                            styles.optionRow,
                                            isSelected && styles.optionRowSelected,
                                            pressed && styles.pressed,
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.optionText,
                                                isSelected && styles.optionTextSelected,
                                            ]}
                                        >
                                            {option.label}
                                        </Text>
                                        {isSelected ? (
                                            <Ionicons
                                                name="checkmark"
                                                size={18}
                                                color={Colors.primary}
                                            />
                                        ) : null}
                                    </Pressable>
                                );
                            })}
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default OperationsFilterCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 16,
        gap: 12,
    },
    searchBox: {
        height: 44,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        paddingHorizontal: 12,
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 13,
        color: Colors.onSurface,
        paddingVertical: 0,
    },
    pillsRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    filterPill: {
        flex: 1,
        height: 40,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        paddingHorizontal: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
    },
    filterPillActive: {
        borderColor: Colors.primary,
        backgroundColor: "#f0fdf4",
    },
    filterPillText: {
        fontSize: 13,
        fontWeight: "600",
        color: Colors.primary,
    },
    resetButton: {
        alignSelf: "center",
        paddingVertical: 4,
        paddingHorizontal: 12,
    },
    resetText: {
        fontSize: 13,
        fontWeight: "600",
        color: Colors.primary,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(15, 23, 42, 0.45)",
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    modalCard: {
        backgroundColor: Colors.surface,
        borderRadius: 18,
        padding: 18,
        gap: 12,
    },
    modalTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    optionsList: {
        gap: 6,
    },
    optionRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 11,
        paddingHorizontal: 12,
        borderRadius: 10,
    },
    optionRowSelected: {
        backgroundColor: "#f0fdf4",
    },
    optionText: {
        fontSize: 14,
        fontWeight: "500",
        color: Colors.onSurface,
    },
    optionTextSelected: {
        fontWeight: "700",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.8,
    },
});