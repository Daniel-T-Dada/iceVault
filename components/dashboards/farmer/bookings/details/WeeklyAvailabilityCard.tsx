


import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";
import { DailyCrateAvailability } from "../types";


interface WeeklyAvailabilityCardProps {
    availability: DailyCrateAvailability[];
    totalCrates: number;
}

const WeeklyAvailabilityCard = ({
    availability,
    totalCrates,
}: WeeklyAvailabilityCardProps) => {
    const safeTotal = Math.max(totalCrates, 1);

    return (
        <View style={styles.card}>
            <View style={styles.headerBlock}>
                <Text style={styles.eyebrow}>DATE-SPECIFIC CAPACITY</Text>
                <Text style={styles.title}>Availability this week</Text>
            </View>

            <View style={styles.rowsList}>
                {availability.map((item) => {
                    const fillPercent = Math.min(
                        Math.max((item.availableCrates / safeTotal) * 100, 8),
                        100,
                    );

                    return (
                        <View key={item.dateLabel} style={styles.row}>
                            <Text style={styles.dateLabel}>{item.dateLabel}</Text>

                            <View style={styles.barTrack}>
                                <View
                                    style={[styles.barFill, { width: `${fillPercent}%` }]}
                                />
                            </View>

                            <Text style={styles.cratesText}>
                                {item.availableCrates} crates
                            </Text>
                        </View>
                    );
                })}
            </View>
        </View>
    );
};

export default WeeklyAvailabilityCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 16,
    },
    headerBlock: {
        gap: 3,
    },
    eyebrow: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.7,
    },
    title: {
        fontSize: 18,
        lineHeight: 24,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    rowsList: {
        gap: 14,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    dateLabel: {
        width: 52,
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "500",
        color: Colors.outline,
    },
    barTrack: {
        flex: 1,
        height: 6,
        borderRadius: 999,
        backgroundColor: Colors.surfaceLow,
        overflow: "hidden",
    },
    barFill: {
        height: "100%",
        borderRadius: 999,
        backgroundColor: Colors.primary,
    },
    cratesText: {
        width: 68,
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.primary,
        textAlign: "right",
    },
});