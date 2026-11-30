



import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";
import BookingStatusBadge from "../bookings/BookingStatusBadge";
import { BookingStatus } from "../bookings/types";

interface BookingCustomerCardProps {
    farmerName: string;
    phoneNumber: string;
    status: BookingStatus;
    helperText?: string;
}

const BookingCustomerCard = ({
    farmerName,
    phoneNumber,
    status,
    helperText = "Confirm produce and quantity at weigh-in.",
}: BookingCustomerCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.headerBlock}>
                <Text style={styles.farmerName}>{farmerName}</Text>
                <Text style={styles.phoneNumber}>{phoneNumber}</Text>
            </View>

            <View style={styles.badgeWrap}>
                <BookingStatusBadge status={status} />
            </View>

            <Text style={styles.helperText}>{helperText}</Text>
        </View>
    );
};

export default BookingCustomerCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 12,
    },
    headerBlock: {
        gap: 4,
    },
    farmerName: {
        fontSize: 17,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    phoneNumber: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
    },
    badgeWrap: {
        alignSelf: "flex-start",
    },
    helperText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.outline,
        marginTop: 2,
    },
});