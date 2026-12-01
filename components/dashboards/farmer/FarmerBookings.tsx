


import FilterPickerModal from "@/components/dashboards/attendant/bookings/FilterPickerModal";
import {
    FARMER_PRODUCE_OPTIONS,
    FARMER_SORT_OPTIONS,
} from "@/constants/farmer";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { useFarmer } from "@/contexts/FarmerContext";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ColdRoomCard from "./bookings/ColdRoomCard";
import ColdRoomCompactCard from "./bookings/ColdRoomCompactCard";
import ColdRoomMapPreview from "./bookings/ColdRoomMapPreview";
import ColdRoomSearchCard from "./bookings/ColdRoomSearchCard";
import FarmerHeader from "./bookings/FarmerHeader";
import SearchResultsToolbar from "./bookings/SearchResultsToolbar";
import type { ColdRoomFacility, ColdRoomSortKey } from "./bookings/types";

const FarmerBookings = () => {
    const { user } = useAuth();
    const {
        draftFilters,
        appliedFilters,
        dateRangeLabel,
        sortBy,
        viewMode,
        filteredRooms,
        updateDraftFilter,
        applyFilters,
        setSortBy,
        setViewMode,
        selectColdRoom,
        resetFilters,
    } = useFarmer();

    const [activeModal, setActiveModal] = useState<"produce" | "sort" | null>(
        null,
    );

    const produceLabel =
        FARMER_PRODUCE_OPTIONS.find((opt) => opt.value === draftFilters.produceType)
            ?.label ?? "All produce";

    const sortLabel =
        FARMER_SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label ??
        "Recommended";

    const handleViewDetails = (room: ColdRoomFacility) => {
        selectColdRoom(room);
        router.push({
            pathname: "/(root)/bookings/[id]",
            params: { id: room.id },
        });
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <FarmerHeader
                fullName={user?.fullName || "John Doe"}
                onPressProfile={() => router.push("/(root)/(tabs)/more")}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <ColdRoomSearchCard
                    filters={draftFilters}
                    produceLabel={produceLabel}
                    onUpdateFilter={updateDraftFilter}
                    onPressProduceType={() => setActiveModal("produce")}
                    onApplyFilters={applyFilters}
                />

                <SearchResultsToolbar
                    resultCount={filteredRooms.length}
                    crates={appliedFilters.crates}
                    dateRangeLabel={dateRangeLabel}
                    sortLabel={sortLabel}
                    viewMode={viewMode}
                    onPressSort={() => setActiveModal("sort")}
                    onChangeViewMode={setViewMode}
                />

                <ColdRoomMapPreview
                    rooms={filteredRooms}
                    areaLabel={
                        appliedFilters.location.trim()
                            ? `${appliedFilters.location.trim()} Lagoon`
                            : "Lagos Lagoon"
                    }
                    expanded={viewMode === "map"}
                    onSelectPin={handleViewDetails}
                />

                {filteredRooms.length > 0 ? (
                    <View
                        style={
                            viewMode === "map" ? styles.compactCardsList : styles.cardsList
                        }
                    >
                        {filteredRooms.map((room) =>
                            viewMode === "map" ? (
                                <ColdRoomCompactCard
                                    key={room.id}
                                    room={room}
                                    onPress={handleViewDetails}
                                />
                            ) : (
                                <ColdRoomCard
                                    key={room.id}
                                    room={room}
                                    onPressDetails={handleViewDetails}
                                />
                            ),
                        )}
                    </View>
                ) : (
                    <View style={styles.emptyCard}>
                        <Text style={styles.emptyTitle}>No matching cold rooms</Text>
                        <Text style={styles.emptySubtitle}>
                            Try lowering your crate count, increasing the maximum daily rate,
                            or clearing your location filter.
                        </Text>
                        <Pressable
                            accessibilityRole="button"
                            onPress={resetFilters}
                            style={styles.resetButton}
                        >
                            <Text style={styles.resetButtonText}>Reset filters</Text>
                        </Pressable>
                    </View>
                )}
            </ScrollView>

            <FilterPickerModal
                visible={activeModal === "produce"}
                title="Select Produce Type"
                options={FARMER_PRODUCE_OPTIONS}
                selectedValue={draftFilters.produceType}
                onSelect={(val) => updateDraftFilter("produceType", val)}
                onClose={() => setActiveModal(null)}
            />

            <FilterPickerModal
                visible={activeModal === "sort"}
                title="Sort Cold Rooms"
                options={FARMER_SORT_OPTIONS}
                selectedValue={sortBy}
                onSelect={(val) => setSortBy(val as ColdRoomSortKey)}
                onClose={() => setActiveModal(null)}
            />
        </SafeAreaView>
    );
};

export default FarmerBookings;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    scrollContent: {
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 28,
        gap: 18,
    },
    cardsList: {
        gap: 16,
    },
    compactCardsList: {
        gap: 10,
    },
    emptyCard: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 24,
        alignItems: "center",
        gap: 8,
    },
    emptyTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    emptySubtitle: {
        fontSize: 13,
        lineHeight: 19,
        color: Colors.outline,
        textAlign: "center",
    },
    resetButton: {
        marginTop: 6,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 999,
        backgroundColor: "#dcfce7",
    },
    resetButtonText: {
        fontSize: 13,
        fontWeight: "600",
        color: Colors.primary,
    },
});