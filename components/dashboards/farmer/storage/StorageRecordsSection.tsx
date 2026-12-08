


import { Colors } from "@/constants/theme";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import StorageBookingCard from "./StorageBookingCard";
import type { FarmerStorageRecord, StorageRecordTab } from "./types";

interface StorageRecordsSectionProps {
    records: FarmerStorageRecord[];
    onPressManage: (record: FarmerStorageRecord) => void;
}

const TABS: { label: string; value: StorageRecordTab }[] = [
    { label: "Active", value: "active" },
    { label: "Upcoming", value: "upcoming" },
    { label: "Completed", value: "completed" },
];

const StorageRecordsSection = ({
    records,
    onPressManage,
}: StorageRecordsSectionProps) => {
    const [selectedTab, setSelectedTab] = useState<StorageRecordTab>("active");

    const filteredRecords = useMemo(
        () => records.filter((item) => item.category === selectedTab),
        [records, selectedTab],
    );

    return (
        <View style={styles.section}>
            <View style={styles.headerBlock}>
                <Text style={styles.eyebrow}>STORAGE RECORDS</Text>
                <Text style={styles.title}>Bookings and produce</Text>
            </View>

            {/* Segmented Control */}
            <View style={styles.segmentedContainer}>
                {TABS.map((tab) => {
                    const isActive = tab.value === selectedTab;
                    return (
                        <Pressable
                            key={tab.value}
                            accessibilityRole="tab"
                            accessibilityState={{ selected: isActive }}
                            onPress={() => setSelectedTab(tab.value)}
                            style={[styles.tabButton, isActive && styles.tabButtonActive]}
                        >
                            <Text
                                style={[styles.tabText, isActive && styles.tabTextActive]}
                            >
                                {tab.label}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>

            {/* Filtered Cards */}
            {filteredRecords.length > 0 ? (
                <View style={styles.cardsList}>
                    {filteredRecords.map((record) => (
                        <StorageBookingCard
                            key={record.id}
                            record={record}
                            onPressManage={onPressManage}
                        />
                    ))}
                </View>
            ) : (
                <View style={styles.emptyBox}>
                    <Text style={styles.emptyTitle}>No {selectedTab} storage</Text>
                    <Text style={styles.emptySubtitle}>
                        Reservations in this category will appear here automatically.
                    </Text>
                </View>
            )}
        </View>
    );
};

export default StorageRecordsSection;

const styles = StyleSheet.create({
    section: {
        gap: 14,
    },
    headerBlock: {
        gap: 3,
    },
    eyebrow: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
    },
    title: {
        fontSize: 20,
        lineHeight: 26,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    segmentedContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#e6ece8",
        borderRadius: 12,
        padding: 4,
    },
    tabButton: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 9,
        alignItems: "center",
        justifyContent: "center",
    },
    tabButtonActive: {
        backgroundColor: Colors.surface,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 3,
        shadowOffset: { width: 0, height: 1 },
        elevation: 1,
    },
    tabText: {
        fontSize: 12,
        fontWeight: "600",
        color: Colors.outline,
    },
    tabTextActive: {
        fontWeight: "700",
        color: Colors.primary,
    },
    cardsList: {
        gap: 14,
    },
    emptyBox: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 20,
        alignItems: "center",
        gap: 4,
    },
    emptyTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    emptySubtitle: {
        fontSize: 12,
        lineHeight: 17,
        color: Colors.outline,
        textAlign: "center",
    },
});