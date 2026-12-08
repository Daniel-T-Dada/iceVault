


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { FarmerStorageRecord } from "./types";

interface StorageBookingCardProps {
    record: FarmerStorageRecord;
    onPressManage: (record: FarmerStorageRecord) => void;
}

const StorageBookingCard = ({
    record,
    onPressManage,
}: StorageBookingCardProps) => {
    const isCheckedIn = record.status === "checked-in";
    const isConfirmed = record.status === "confirmed";
    const isCompleted = record.status === "completed";

    const daysUsed = record.daysUsed ?? 0;
    const totalDays = Math.max(record.totalDays ?? 1, 1);
    const usagePercent = Math.min(Math.round((daysUsed / totalDays) * 100), 100);

    return (
        <View style={styles.card}>
            {/* Header Row */}
            <View style={styles.headerRow}>
                <View style={styles.facilityIconBox}>
                    <Ionicons name="snow-outline" size={18} color={Colors.onPrimary} />
                </View>

                <View style={styles.titleBlock}>
                    <Text style={styles.title} numberOfLines={1}>
                        {record.crates} crates of {record.produceType}
                    </Text>
                    <Text style={styles.facilityName} numberOfLines={1}>
                        {record.facilityName}
                    </Text>
                </View>

                <View
                    style={[
                        styles.statusBadge,
                        isCompleted ? styles.statusBadgeNeutral : styles.statusBadgeMint,
                    ]}
                >
                    <Text
                        style={[
                            styles.statusBadgeText,
                            isCompleted
                                ? styles.statusBadgeTextNeutral
                                : styles.statusBadgeTextMint,
                        ]}
                    >
                        {record.status}
                    </Text>
                </View>
            </View>

            {/* Details Box */}
            <View style={styles.detailsBox}>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Booking code</Text>
                    <Text style={styles.detailValue}>{record.bookingCode}</Text>
                </View>

                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Storage period</Text>
                    <Text style={styles.detailValue}>{record.storagePeriod}</Text>
                </View>

                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Total fee</Text>
                    <Text style={styles.detailValue}>
                        ₦{record.totalFee.toLocaleString()}
                    </Text>
                </View>
            </View>

            {/* Variant A: Confirmed / Awaiting Produce Arrival */}
            {isConfirmed ? (
                <>
                    <View style={styles.amberBanner}>
                        <Ionicons name="calendar-outline" size={16} color="#d97706" />
                        <View style={styles.amberTextCol}>
                            <Text style={styles.amberTitle}>Awaiting produce arrival</Text>
                            <Text style={styles.amberSubtitle}>
                                Check-in scheduled for {record.checkInDateLabel}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.metaRow}>
                        <Ionicons name="snow-outline" size={14} color={Colors.outline} />
                        <Text style={styles.metaText}>
                            Space reserved · arrival pending
                        </Text>
                    </View>
                </>
            ) : null}

            {/* Variant B: Checked-in / Active Storage Progress */}
            {isCheckedIn ? (
                <>
                    <View style={styles.progressSection}>
                        <View style={styles.progressHeader}>
                            <Text style={styles.progressLabel}>
                                {daysUsed} of {totalDays} storage days used
                            </Text>
                            <Text style={styles.progressPercent}>{usagePercent}%</Text>
                        </View>

                        <View style={styles.progressTrack}>
                            <View
                                style={[styles.progressFill, { width: `${usagePercent}%` }]}
                            />
                        </View>
                    </View>

                    <View style={styles.metaRow}>
                        <Ionicons name="snow-outline" size={14} color={Colors.outline} />
                        <Text style={styles.metaText}>
                            {record.temperatureRange ?? "4–10°C"} ·{" "}
                            {record.conditionLabel ?? "Condition good"}
                        </Text>
                    </View>
                </>
            ) : null}

            {/* Variant C: Completed */}
            {isCompleted ? (
                <View style={styles.metaRow}>
                    <Ionicons
                        name="checkmark-circle-outline"
                        size={14}
                        color={Colors.primary}
                    />
                    <Text style={styles.metaText}>
                        {record.completedDateLabel ?? "Storage period completed"}
                    </Text>
                </View>
            ) : null}

            <View style={styles.divider} />

            {/* Manage Storage Link */}
            <Pressable
                accessibilityRole="button"
                hitSlop={6}
                onPress={() => onPressManage(record)}
                style={({ pressed }) => [styles.manageLink, pressed && styles.pressed]}
            >
                <Text style={styles.manageLinkText}>Manage storage</Text>
            </Pressable>
        </View>
    );
};

export default StorageBookingCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 16,
        gap: 12,
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    facilityIconBox: {
        width: 38,
        height: 38,
        borderRadius: 10,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    titleBlock: {
        flex: 1,
        gap: 2,
    },
    title: {
        fontSize: 14,
        lineHeight: 19,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    facilityName: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },
    statusBadgeMint: {
        backgroundColor: "#dcfce7",
    },
    statusBadgeNeutral: {
        backgroundColor: Colors.surfaceLow,
    },
    statusBadgeText: {
        fontSize: 11,
        fontWeight: "700",
    },
    statusBadgeTextMint: {
        color: Colors.primary,
    },
    statusBadgeTextNeutral: {
        color: Colors.outline,
    },
    detailsBox: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 12,
        padding: 14,
        gap: 10,
    },
    detailItem: {
        gap: 2,
    },
    detailLabel: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
    detailValue: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    amberBanner: {
        backgroundColor: "#fffbeb",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#fef3c7",
        paddingHorizontal: 12,
        paddingVertical: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    amberTextCol: {
        flex: 1,
        gap: 2,
    },
    amberTitle: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: "#d97706",
    },
    amberSubtitle: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.onSurfaceVariant,
    },
    progressSection: {
        gap: 6,
    },
    progressHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    progressLabel: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
    progressPercent: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: Colors.primary,
    },
    progressTrack: {
        height: 4,
        borderRadius: 999,
        backgroundColor: Colors.surfaceLow,
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        borderRadius: 999,
        backgroundColor: Colors.primary,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    metaText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.surfaceLow,
    },
    manageLink: {
        alignSelf: "flex-start",
        paddingVertical: 2,
    },
    manageLinkText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.75,
    },
});