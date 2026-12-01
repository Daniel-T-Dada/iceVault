



import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { ColdRoomFacility } from "../types";


interface ColdRoomHeroCardProps {
    room: ColdRoomFacility;
}

const ColdRoomHeroCard = ({ room }: ColdRoomHeroCardProps) => {
    return (
        <View style={styles.card}>
            <Image
                source={room.image}
                contentFit="cover"
                style={StyleSheet.absoluteFill}
            />

            <View style={styles.scrim} />

            <View style={styles.contentOverlay}>
                {room.verified ? (
                    <View style={styles.verifiedBadge}>
                        <Ionicons name="checkmark" size={12} color={Colors.onPrimary} />
                        <Text style={styles.verifiedText}>Verified facility</Text>
                    </View>
                ) : null}

                <Text style={styles.title}>{room.name}</Text>

                <View style={styles.metaRow}>
                    <Ionicons
                        name="location-outline"
                        size={14}
                        color="rgba(255, 255, 255, 0.92)"
                    />
                    <Text style={styles.metaText} numberOfLines={1}>
                        {room.location} · {room.distanceKm} km away
                    </Text>
                </View>

                <View style={styles.metaRow}>
                    <Ionicons name="star" size={14} color="#f59e0b" />
                    <Text style={styles.metaText}>
                        {room.rating.toFixed(1)} · {room.reviewCount} farmer reviews
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default ColdRoomHeroCard;

const styles = StyleSheet.create({
    card: {
        height: 220,
        borderRadius: 18,
        overflow: "hidden",
        backgroundColor: Colors.surfaceLow,
        justifyContent: "flex-end",
    },
    scrim: {
        ...StyleSheet.absoluteFill,
        backgroundColor: "rgba(15, 23, 42, 0.42)",
    },
    contentOverlay: {
        padding: 16,
        gap: 6,
    },
    verifiedBadge: {
        alignSelf: "flex-start",
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: Colors.primary,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        marginBottom: 2,
    },
    verifiedText: {
        fontSize: 11,
        fontWeight: "700",
        color: Colors.onPrimary,
    },
    title: {
        fontSize: 21,
        lineHeight: 27,
        fontWeight: "700",
        color: Colors.onPrimary,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },
    metaText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "500",
        color: "rgba(255, 255, 255, 0.92)",
    },
});