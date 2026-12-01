


import { Colors } from "@/constants/theme";
import { Pressable, StyleSheet, Text } from "react-native";
import type { ColdRoomFacility } from "./types";

interface ColdRoomCompactCardProps {
    room: ColdRoomFacility;
    onPress: (room: ColdRoomFacility) => void;
}

const ColdRoomCompactCard = ({ room, onPress }: ColdRoomCompactCardProps) => {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${room.name}, ${room.availableCrates} crates available, ₦${room.pricePerCratePerDay} per day`}
            onPress={() => onPress(room)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
            <Text style={styles.name} numberOfLines={1}>
                {room.name}
            </Text>

            <Text style={styles.availability}>
                {room.availableCrates} crates available
            </Text>

            <Text style={styles.rate}>₦{room.pricePerCratePerDay}/day</Text>
        </Pressable>
    );
};

export default ColdRoomCompactCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 16,
        paddingVertical: 14,
        gap: 3,
    },
    name: {
        fontSize: 15,
        lineHeight: 20,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    availability: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    rate: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.primary,
        marginTop: 1,
    },
    pressed: {
        opacity: 0.85,
    },
});