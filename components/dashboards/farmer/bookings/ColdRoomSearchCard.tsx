


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import type { FarmerSearchFilters } from "./types";

interface ColdRoomSearchCardProps {
    filters: FarmerSearchFilters;
    produceLabel: string;
    onUpdateFilter: <K extends keyof FarmerSearchFilters>(
        key: K,
        value: FarmerSearchFilters[K],
    ) => void;
    onPressProduceType: () => void;
    onApplyFilters: () => void;
}

const ColdRoomSearchCard = ({
    filters,
    produceLabel,
    onUpdateFilter,
    onPressProduceType,
    onApplyFilters,
}: ColdRoomSearchCardProps) => {
    const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);

    const handleCratesChange = (raw: string) => {
        const digitsOnly = raw.replace(/[^0-9]/g, "");
        onUpdateFilter("crates", digitsOnly ? parseInt(digitsOnly, 10) : 0);
    };

    const handleMaxPriceChange = (raw: string) => {
        const digitsOnly = raw.replace(/[^0-9]/g, "");
        onUpdateFilter(
            "maxPricePerDay",
            digitsOnly ? parseInt(digitsOnly, 10) : null,
        );
    };

    const handleApplyAndClose = () => {
        onApplyFilters();
        setIsFiltersExpanded(false);
    };

    return (
        <View style={styles.wrapper}>
            <View style={styles.heroBlock}>
                <Text style={styles.eyebrow}>FIND COLD ROOMS</Text>
                <Text style={styles.title}>Store fresh. Sell at the right time.</Text>
                <Text style={styles.subtitle}>
                    Compare verified cold storage by live capacity, dates, produce type
                    and price.
                </Text>
            </View>

            <View style={styles.card}>
                {/* Location */}
                <View style={styles.fieldBox}>
                    <Text style={styles.fieldLabel}>Location</Text>
                    <TextInput
                        value={filters.location}
                        onChangeText={(val) => onUpdateFilter("location", val)}
                        placeholder="Enter city or market"
                        placeholderTextColor={Colors.gray}
                        returnKeyType="search"
                        onSubmitEditing={onApplyFilters}
                        style={styles.fieldInput}
                    />
                </View>

                {/* Produce type */}
                <Pressable
                    accessibilityRole="button"
                    onPress={onPressProduceType}
                    style={({ pressed }) => [
                        styles.selectBox,
                        pressed && styles.pressed,
                    ]}
                >
                    <View style={styles.selectTextCol}>
                        <Text style={styles.fieldLabel}>Produce type</Text>
                        <Text style={styles.fieldValue}>{produceLabel}</Text>
                    </View>
                    <Ionicons name="chevron-down" size={18} color={Colors.outline} />
                </Pressable>

                {/* Crates */}
                <View style={styles.fieldBox}>
                    <Text style={styles.fieldLabel}>Crates</Text>
                    <TextInput
                        value={filters.crates > 0 ? String(filters.crates) : ""}
                        onChangeText={handleCratesChange}
                        placeholder="e.g. 20"
                        placeholderTextColor={Colors.gray}
                        keyboardType="number-pad"
                        style={styles.fieldInput}
                    />
                </View>

                {/* Search CTA */}
                <Pressable
                    accessibilityRole="button"
                    onPress={onApplyFilters}
                    style={({ pressed }) => [
                        styles.searchButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Ionicons name="search-outline" size={18} color={Colors.onPrimary} />
                    <Text style={styles.searchButtonText}>Search</Text>
                </Pressable>

                {/* Expandable Filters Toggle */}
                <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ expanded: isFiltersExpanded }}
                    onPress={() => setIsFiltersExpanded((prev) => !prev)}
                    style={({ pressed }) => [
                        styles.filtersButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.filtersButtonText}>Filters</Text>
                </Pressable>

                {/* Inline Expanded Filter Drawer */}
                {isFiltersExpanded ? (
                    <View style={styles.filterDrawer}>
                        {/* Check-in */}
                        <View style={styles.dateFieldBox}>
                            <View style={styles.dateTextCol}>
                                <Text style={styles.fieldLabel}>Check-in</Text>
                                <TextInput
                                    value={filters.checkInDate}
                                    onChangeText={(val) => onUpdateFilter("checkInDate", val)}
                                    placeholder="MM/DD/YYYY"
                                    placeholderTextColor={Colors.gray}
                                    keyboardType="numbers-and-punctuation"
                                    style={styles.fieldInput}
                                />
                            </View>
                            <Ionicons
                                name="calendar-outline"
                                size={18}
                                color={Colors.onSurfaceVariant}
                            />
                        </View>

                        {/* Check-out */}
                        <View style={styles.dateFieldBox}>
                            <View style={styles.dateTextCol}>
                                <Text style={styles.fieldLabel}>Check-out</Text>
                                <TextInput
                                    value={filters.checkOutDate}
                                    onChangeText={(val) => onUpdateFilter("checkOutDate", val)}
                                    placeholder="MM/DD/YYYY"
                                    placeholderTextColor={Colors.gray}
                                    keyboardType="numbers-and-punctuation"
                                    style={styles.fieldInput}
                                />
                            </View>
                            <Ionicons
                                name="calendar-outline"
                                size={18}
                                color={Colors.onSurfaceVariant}
                            />
                        </View>

                        {/* Maximum price */}
                        <View style={styles.fieldBox}>
                            <View style={styles.priceLabelRow}>
                                <Text style={styles.fieldLabel}>Maximum price</Text>
                                <Text style={styles.priceBadge}>
                                    ₦{filters.maxPricePerDay ?? 0} / day
                                </Text>
                            </View>
                            <TextInput
                                value={
                                    filters.maxPricePerDay !== null
                                        ? String(filters.maxPricePerDay)
                                        : ""
                                }
                                onChangeText={handleMaxPriceChange}
                                placeholder="e.g. 350"
                                placeholderTextColor={Colors.gray}
                                keyboardType="number-pad"
                                style={styles.fieldInput}
                            />
                        </View>

                        {/* Verified facilities only checkbox */}
                        <Pressable
                            accessibilityRole="checkbox"
                            accessibilityState={{ checked: filters.verifiedOnly }}
                            onPress={() =>
                                onUpdateFilter("verifiedOnly", !filters.verifiedOnly)
                            }
                            style={styles.checkboxRow}
                        >
                            <View
                                style={[
                                    styles.checkboxBox,
                                    filters.verifiedOnly && styles.checkboxBoxChecked,
                                ]}
                            >
                                {filters.verifiedOnly ? (
                                    <Ionicons
                                        name="checkmark"
                                        size={13}
                                        color={Colors.onPrimary}
                                    />
                                ) : null}
                            </View>
                            <Text style={styles.checkboxLabel}>
                                Verified facilities only
                            </Text>
                        </Pressable>

                        {/* Apply filters CTA */}
                        <Pressable
                            accessibilityRole="button"
                            onPress={handleApplyAndClose}
                            style={({ pressed }) => [
                                styles.applyButton,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Text style={styles.applyButtonText}>Apply filters</Text>
                        </Pressable>
                    </View>
                ) : null}
            </View>
        </View>
    );
};

export default ColdRoomSearchCard;

const styles = StyleSheet.create({
    wrapper: {
        gap: 16,
    },
    heroBlock: {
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
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 16,
        gap: 12,
    },
    fieldBox: {
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        paddingHorizontal: 14,
        paddingVertical: 10,
        gap: 3,
    },
    dateFieldBox: {
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        paddingHorizontal: 14,
        paddingVertical: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    dateTextCol: {
        flex: 1,
        gap: 3,
    },
    selectBox: {
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        paddingHorizontal: 14,
        paddingVertical: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    selectTextCol: {
        flex: 1,
        gap: 3,
    },
    fieldLabel: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "500",
        color: Colors.outline,
    },
    priceLabelRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    priceBadge: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: Colors.primary,
    },
    fieldInput: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "600",
        color: Colors.onSurface,
        padding: 0,
    },
    fieldValue: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    searchButton: {
        height: 46,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        marginTop: 2,
    },
    searchButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    filtersButton: {
        height: 44,
        borderRadius: 999,
        backgroundColor: Colors.surfaceLow,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 14,
    },
    filtersButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.onSurfaceVariant,
    },
    filterDrawer: {
        borderRadius: 14,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        padding: 14,
        gap: 12,
        marginTop: 2,
    },
    checkboxRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingVertical: 2,
    },
    checkboxBox: {
        width: 18,
        height: 18,
        borderRadius: 4,
        borderWidth: 1.5,
        borderColor: Colors.outlineVariant,
        backgroundColor: Colors.surface,
        alignItems: "center",
        justifyContent: "center",
    },
    checkboxBoxChecked: {
        borderColor: Colors.primary,
        backgroundColor: Colors.primary,
    },
    checkboxLabel: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "500",
        color: Colors.onSurface,
    },
    applyButton: {
        height: 44,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 2,
    },
    applyButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.85,
    },
});