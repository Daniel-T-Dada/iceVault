


import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";
import BookingStatusBadge from "../bookings/BookingStatusBadge";

interface CheckedInCustomerCardProps {
    farmerName: string;
    phoneNumber: string;
}

const CheckedInCustomerCard = ({
    farmerName,
    phoneNumber,
}: CheckedInCustomerCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.infoBlock}>
                <Text style={styles.farmerName} numberOfLines={1}>
                    {farmerName}
                </Text>
                <Text style={styles.phoneNumber}>{phoneNumber}</Text>
            </View>

            <BookingStatusBadge status="in_storage" />
        </View>
    );
};

export default CheckedInCustomerCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 18,
        paddingVertical: 16,
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 12,
    },
    infoBlock: {
        flex: 1,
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
});