


import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

interface BookingNotesCardProps {
    notes?: string;
}

const BookingNotesCard = ({ notes }: BookingNotesCardProps) => {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>Booking notes</Text>
            <Text style={styles.body}>
                {notes?.trim() || "No special handling notes added for this booking."}
            </Text>
        </View>
    );
};

export default BookingNotesCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 10,
    },
    title: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    body: {
        fontSize: 13,
        lineHeight: 20,
        fontWeight: "400",
        color: Colors.outline,
    },
});