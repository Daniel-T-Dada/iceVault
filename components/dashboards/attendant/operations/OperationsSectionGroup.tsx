


import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";
import type { BookingRecord } from "../bookings/types";
import OperationsBookingCard from "./OperationsBookingCard";

interface OperationsSectionGroupProps {
    title: string;
    subtitle: string;
    bookings: BookingRecord[];
    onPressBooking: (booking: BookingRecord) => void;
}

const OperationsSectionGroup = ({
    title,
    subtitle,
    bookings,
    onPressBooking,
}: OperationsSectionGroupProps) => {
    const formattedCount = String(bookings.length).padStart(2, "0");

    return (
        <View style={styles.section}>
            <View style={styles.headerBlock}>
                <View style={styles.titleRow}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.countText}>{formattedCount}</Text>
                </View>
                <Text style={styles.subtitle}>{subtitle}</Text>
            </View>

            {bookings.length > 0 ? (
                <View style={styles.cardsList}>
                    {bookings.map((booking) => (
                        <OperationsBookingCard
                            key={booking.id}
                            booking={booking}
                            onPress={onPressBooking}
                        />
                    ))}
                </View>
            ) : (
                <View style={styles.emptyBox}>
                    <Text style={styles.emptyText}>No bookings in this stage</Text>
                </View>
            )}
        </View>
    );
};

export default OperationsSectionGroup;

const styles = StyleSheet.create({
    section: {
        gap: 12,
    },
    headerBlock: {
        gap: 4,
    },
    titleRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    title: {
        fontSize: 17,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    countText: {
        fontSize: 14,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.primary,
    },
    subtitle: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    cardsList: {
        gap: 12,
    },
    emptyBox: {
        backgroundColor: Colors.surface,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingVertical: 16,
        paddingHorizontal: 14,
        alignItems: "center",
    },
    emptyText: {
        fontSize: 12,
        color: Colors.outline,
    },
});