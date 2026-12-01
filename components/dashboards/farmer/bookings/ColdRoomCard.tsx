


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { ColdRoomFacility } from "./types";

interface ColdRoomCardProps {
    room: ColdRoomFacility;
    onPressDetails: (room: ColdRoomFacility) => void;
}

const ColdRoomCard = ({ room, onPressDetails }: ColdRoomCardProps) => {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={`View details for ${room.name}`}
            onPress={() => onPressDetails(room)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
            {/* Cover Photo + Overlay Pills */}
            <View style={styles.imageContainer}>
                <Image
                    source={room.image}
                    contentFit="cover"
                    style={styles.coverImage}
                />

                {room.verified ? (
                    <View style={styles.verifiedPill}>
                        <Text style={styles.verifiedText}>Verified</Text>
                    </View>
                ) : null}

                <View style={styles.distancePill}>
                    <Text style={styles.distanceText}>{room.distanceKm} km away</Text>
                </View>
            </View>

            {/* Details Body */}
            <View style={styles.body}>
                <View style={styles.titleRow}>
                    <Text style={styles.name} numberOfLines={1}>
                        {room.name}
                    </Text>

                    <View style={styles.ratingRow}>
                        <Ionicons name="star" size={14} color="#f59e0b" />
                        <Text style={styles.ratingText}>{room.rating.toFixed(1)}</Text>
                    </View>
                </View>

                <View style={styles.locationRow}>
                    <Ionicons
                        name="location-outline"
                        size={14}
                        color={Colors.outline}
                    />
                    <Text style={styles.locationText} numberOfLines={1}>
                        {room.location}
                    </Text>
                </View>

                {/* Produce Chips */}
                <View style={styles.chipsRow}>
                    {room.produceTypes.map((produce) => (
                        <View key={produce} style={styles.chip}>
                            <Text style={styles.chipText}>{produce}</Text>
                        </View>
                    ))}
                </View>

                {/* Availability & Occupancy */}
                <View style={styles.capacityBlock}>
                    <View style={styles.capacityHeader}>
                        <Text style={styles.availableText}>
                            {room.availableCrates} crates available for your dates
                        </Text>
                        <Text style={styles.occupancyText}>
                            {room.occupancyPercent}% occupied
                        </Text>
                    </View>

                    <View style={styles.progressTrack}>
                        <View
                            style={[
                                styles.progressFill,
                                { width: `${Math.min(room.occupancyPercent, 100)}%` },
                            ]}
                        />
                    </View>
                </View>

                <View style={styles.divider} />

                {/* Price & Action */}
                <View style={styles.footerRow}>
                    <Text style={styles.priceText}>
                        <Text style={styles.priceHighlight}>
                            ₦{room.pricePerCratePerDay}
                        </Text>{" "}
                        / crate / day
                    </Text>

                    <View style={styles.detailsLink}>
                        <Ionicons name="arrow-forward" size={14} color={Colors.primary} />
                        <Text style={styles.detailsLinkText}>View details</Text>
                    </View>
                </View>
            </View>
        </Pressable>
    );
};

export default ColdRoomCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        overflow: "hidden",
    },
    imageContainer: {
        height: 156,
        position: "relative",
        backgroundColor: Colors.surfaceLow,
    },
    coverImage: {
        width: "100%",
        height: "100%",
    },
    verifiedPill: {
        position: "absolute",
        top: 12,
        left: 12,
        backgroundColor: "#dcfce7",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },
    verifiedText: {
        fontSize: 11,
        fontWeight: "700",
        color: Colors.primary,
    },
    distancePill: {
        position: "absolute",
        bottom: 10,
        left: 12,
        backgroundColor: "rgba(255, 255, 255, 0.94)",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },
    distanceText: {
        fontSize: 11,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    body: {
        padding: 16,
        gap: 10,
    },
    titleRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    name: {
        flex: 1,
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    ratingRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    ratingText: {
        fontSize: 13,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    locationRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        marginTop: -4,
    },
    locationText: {
        flex: 1,
        fontSize: 12,
        lineHeight: 16,
        color: Colors.outline,
    },
    chipsRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 6,
    },
    chip: {
        backgroundColor: Colors.surfaceLow,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    chipText: {
        fontSize: 11,
        fontWeight: "500",
        color: Colors.onSurfaceVariant,
    },
    capacityBlock: {
        gap: 6,
        marginTop: 2,
    },
    capacityHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    availableText: {
        fontSize: 12,
        fontWeight: "600",
        color: Colors.primary,
    },
    occupancyText: {
        fontSize: 11,
        fontWeight: "400",
        color: Colors.outline,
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
    divider: {
        height: 1,
        backgroundColor: Colors.surfaceLow,
        marginTop: 2,
    },
    footerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    priceText: {
        fontSize: 12,
        color: Colors.outline,
    },
    priceHighlight: {
        fontSize: 16,
        fontWeight: "700",
        color: Colors.primary,
    },
    detailsLink: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    detailsLinkText: {
        fontSize: 13,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.88,
    },
});